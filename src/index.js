import { currency, apiKey } from './config.js';
import * as api from './coingecko.js';
import * as visualizer from './ui/visualizer.js';
import * as menus from './ui/menus.js';
import * as analytics from './utils/analytics.js';
import chalk from 'chalk';

async function performSearch(apiKey) {
    const query = await menus.promptSearchQuery();
    console.log(chalk.blue(`Searching for "${query}"...`));
    const searchData = await api.searchCoin(query, apiKey);
    
    if (!searchData.coins || searchData.coins.length === 0) {
        console.log(chalk.red('No coins found matching your search.'));
        return;
    }
    
    visualizer.displaySearchResults(searchData.coins.slice(0, 15));
}

async function main() {
    console.log(chalk.bold.green('\nWelcome to CoinGecko Visualizer CLI!\n'));
    
    let exit = false;
    while (!exit) {
        try {
            const action = await menus.mainMenu();
            
            switch (action) {
                case 'markets': {
                    console.log(chalk.blue('Fetching market data...'));
                    const markets = await api.getMarkets(currency, apiKey);
                    visualizer.displayMarketsTable(markets, currency);
                    break;
                }
                case 'price': {
                    const id = await menus.promptCoinId();
                    if (!id) break;
                    console.log(chalk.blue(`Fetching price for ${id}...`));
                    const price = await api.getPrices(id, currency, apiKey);
                    visualizer.displayPriceTable(price, currency);
                    break;
                }
                case 'history': {
                    const id = await menus.promptCoinId();
                    if (!id) break;
                    const days = await menus.promptDays();
                    console.log(chalk.blue(`Fetching history for ${id} for last ${days} days...`));
                    const history = await api.getMarketChart(id, currency, days, apiKey);
                    visualizer.displayLineChart(id, history.prices, currency);
                    break;
                }
                case 'search': {
                    await performSearch(apiKey);
                    break;
                }
                case 'trending': {
                    console.log(chalk.blue('Fetching trending coins...'));
                    const trending = await api.getTrending(apiKey);
                    visualizer.displayTrending(trending);
                    break;
                }
                case 'analytics': {
                    console.log(chalk.blue('Fetching Top 10 coins and their historical data (30 days)...'));
                    const topCoins = await api.getMarkets(currency, apiKey);
                    const analyticsData = [];
                    const allReturns = [];

                    for (const coin of topCoins) {
                        process.stdout.write(chalk.gray(`Analyzing ${coin.name}... `));
                        try {
                            const history = await api.getMarketChart(coin.id, currency, 30, apiKey);
                            const returns = analytics.calculateDailyReturns(history.prices);
                            const vol = analytics.calculateVolatility(returns);
                            const avgReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
                            
                            analyticsData.push({
                                name: coin.name,
                                symbol: coin.symbol,
                                avgReturn,
                                volatility: vol,
                                returns
                            });
                            allReturns.push(returns);
                            console.log(chalk.green('OK'));
                        } catch (e) {
                            console.log(chalk.red('Failed'));
                        }
                    }

                    if (analyticsData.length > 0) {
                        visualizer.displayRiskReturnTable(analyticsData);
                        
                        // Korrelationsmatrix berechnen
                        const matrix = [];
                        for (let i = 0; i < analyticsData.length; i++) {
                            const row = [];
                            for (let j = 0; j < analyticsData.length; j++) {
                                const corr = analytics.calculateCorrelation(analyticsData[i].returns, analyticsData[j].returns);
                                row.push(corr);
                            }
                            matrix.push(row);
                        }
                        visualizer.displayCorrelationMatrix(analyticsData, matrix);
                    }
                    break;
                }
                case 'exit':
                    exit = true;
                    console.log(chalk.yellow('Goodbye!'));
                    break;
            }
        } catch (err) {
            console.error(chalk.red('\nError:'), err.message);
            if (err.response && err.response.status === 429) {
                console.error(chalk.yellow('Rate limit exceeded. Please wait a moment or use an API key.'));
            }
        }
        
        if (!exit) {
            console.log('\n');
        }
    }
}

main();
