import asciichart from 'asciichart';
import Table from 'cli-table3';
import chalk from 'chalk';

export function displayRiskReturnTable(data) {
    const table = new Table({
        head: [
            chalk.cyan('Coin'),
            chalk.cyan('Tagesrendite (Ø)'),
            chalk.cyan('Volatilität (Risiko)')
        ].map(h => chalk.bold(h))
    });

    data.forEach(item => {
        const avgReturn = (item.avgReturn * 100).toFixed(4) + '%';
        const volatility = (item.volatility * 100).toFixed(2) + '%';
        
        table.push([
            chalk.bold(item.name),
            item.avgReturn >= 0 ? chalk.green(avgReturn) : chalk.red(avgReturn),
            chalk.yellow(volatility)
        ]);
    });

    console.log(chalk.yellow('\nTop 10 Coins: Rendite vs. Risiko (30 Tage):'));
    console.log(table.toString());
}

export function displayCorrelationMatrix(coins, matrix) {
    const head = ['', ...coins.map(c => chalk.cyan(c.symbol.toUpperCase()))];
    const table = new Table({
        head: head.map(h => chalk.bold(h))
    });

    matrix.forEach((row, i) => {
        const tableRow = [chalk.cyan(coins[i].symbol.toUpperCase())];
        row.forEach((val, j) => {
            let coloredVal;
            if (val > 0.7) coloredVal = chalk.green(val.toFixed(2));
            else if (val < 0.3) coloredVal = chalk.blue(val.toFixed(2));
            else coloredVal = chalk.yellow(val.toFixed(2));
            
            if (i === j) coloredVal = chalk.gray('1.00');
            tableRow.push(coloredVal);
        });
        table.push(tableRow);
    });

    console.log(chalk.yellow('\nKorrelationsmatrix (30 Tage):'));
    console.log(table.toString());
}

export function displayPriceTable(data, currency) {
    const table = new Table({
        head: [chalk.cyan('Coin'), chalk.cyan(`Price (${currency.toUpperCase()})`)].map(h => chalk.bold(h)),
        colWidths: [15, 20]
    });

    Object.entries(data).forEach(([coin, prices]) => {
        table.push([coin.charAt(0).toUpperCase() + coin.slice(1), prices[currency].toLocaleString()]);
    });

    console.log(table.toString());
}

export function displayMarketsTable(markets, currency) {
    const table = new Table({
        head: [
            chalk.cyan('Rank'),
            chalk.cyan('Coin'),
            chalk.cyan(`Price (${currency.toUpperCase()})`),
            chalk.cyan('24h %'),
            chalk.cyan('Market Cap')
        ].map(h => chalk.bold(h))
    });

    markets.forEach(m => {
        const change = m.price_change_percentage_24h || 0;
        const coloredChange = change >= 0 ? chalk.green(`${change.toFixed(2)}%`) : chalk.red(`${change.toFixed(2)}%`);
        table.push([
            m.market_cap_rank,
            chalk.bold(m.name),
            m.current_price.toLocaleString(),
            coloredChange,
            m.market_cap.toLocaleString()
        ]);
    });

    console.log(table.toString());
}

export function displayLineChart(coinId, prices, currency) {
    if (!prices || prices.length === 0) {
        console.log(chalk.red('No price data available for the chart.'));
        return;
    }
    console.log(chalk.yellow(`\nPrice History for ${chalk.bold(coinId.toUpperCase())} (${currency.toUpperCase()})`));
    
    // CoinGecko returns [timestamp, price]. We need only prices.
    let priceValues = prices.map(p => p[1]);
    
    // We limit the data points to improve visualization in small terminals
    // but we ensure we have enough points for a smooth chart
    const maxPoints = 80;
    if (priceValues.length > maxPoints) {
        const step = priceValues.length / maxPoints;
        const sampled = [];
        for (let i = 0; i < maxPoints; i++) {
            sampled.push(priceValues[Math.floor(i * step)]);
        }
        priceValues = sampled;
    }

    const config = { 
        height: 12,
        padding: '', 
        format: (x) => {
            let label = x.toFixed(2);
            // If it's a large number, we use locale string for readability but avoid problematic chars if possible
            if (x >= 100) {
                label = Math.round(x).toLocaleString();
            }
            return label.padStart(10) + ' '; // One space after label for the tick
        }
    };

    try {
        console.log(asciichart.plot(priceValues, config));
    } catch (err) {
        console.log(chalk.red('Error rendering chart:'), err.message);
    }
    
    console.log(chalk.gray(`\nSource: CoinGecko | Data points: ${prices.length}`));
}

export function displayTrending(trending) {
    const table = new Table({
        head: [chalk.cyan('Rank'), chalk.cyan('Coin'), chalk.cyan('Symbol')].map(h => chalk.bold(h))
    });

    trending.coins.forEach((c, index) => {
        table.push([index + 1, c.item.name, c.item.symbol]);
    });

    console.log(chalk.yellow('\nTrending Coins on CoinGecko:'));
    console.log(table.toString());
}

export function displaySearchResults(coins) {
    const table = new Table({
        head: [chalk.cyan('Name'), chalk.cyan('Symbol'), chalk.cyan('CoinGecko ID')].map(h => chalk.bold(h))
    });

    coins.forEach(c => {
        table.push([c.name, c.symbol.toUpperCase(), chalk.bold(c.id)]);
    });

    console.log(chalk.yellow('\nSearch Results:'));
    console.log(table.toString());
}
