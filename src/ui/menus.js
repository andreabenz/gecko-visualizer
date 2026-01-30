import inquirer from 'inquirer';

export async function mainMenu() {
    const { action } = await inquirer.prompt([
        {
            type: 'rawlist',
            name: 'action',
            message: 'What would you like to do?',
            choices: [
                { name: 'View Market Overview', value: 'markets' },
                { name: 'Check Specific Coin Price', value: 'price' },
                { name: 'View Price History (Chart)', value: 'history' },
                { name: 'Search for Coin ID', value: 'search' },
                { name: 'View Trending Coins', value: 'trending' },
                { name: 'Advanced Analytics (Risk/Return/Correlation)', value: 'analytics' },
                { name: 'Exit', value: 'exit' }
            ]
        }
    ]);
    return action;
}

export async function promptSearchQuery() {
    const { query } = await inquirer.prompt([
        {
            type: 'input',
            name: 'query',
            message: 'Enter search term (name or symbol):',
            validate: (input) => input.trim() !== '' ? true : 'Search term cannot be empty'
        }
    ]);
    return query.trim();
}

export async function promptCoinId() {
    const { choice } = await inquirer.prompt([
        {
            type: 'rawlist',
            name: 'choice',
            message: 'Select a Coin or enter manually:',
            choices: [
                { name: 'Bitcoin', value: 'bitcoin' },
                { name: 'Ethereum', value: 'ethereum' },
                { name: 'Solana', value: 'solana' },
                { name: 'Cardano', value: 'cardano' },
                { name: 'Dogecoin', value: 'dogecoin' },
                { name: 'Ripple (XRP)', value: 'ripple' },
                { name: 'Polkadot', value: 'polkadot' },
                new inquirer.Separator(),
                { name: 'Custom (Enter ID manually)', value: 'custom' }
            ],
            default: 'bitcoin'
        }
    ]);

    if (choice === 'custom') {
        const { coinId } = await inquirer.prompt([
            {
                type: 'input',
                name: 'coinId',
                message: 'Enter CoinGecko ID (see coingecko.com/en/coins):',
                validate: (input) => input.trim() !== '' ? true : 'ID cannot be empty'
            }
        ]);
        return coinId.toLowerCase().trim();
    }

    return choice;
}

export async function promptDays() {
    const { days } = await inquirer.prompt([
        {
            type: 'rawlist',
            name: 'days',
            message: 'Select timeframe for chart:',
            choices: [
                { name: '24 Hours', value: '1' },
                { name: '7 Days', value: '7' },
                { name: '30 Days', value: '30' },
                { name: '90 Days', value: '90' }
            ],
            default: '7'
        }
    ]);
    return days;
}
