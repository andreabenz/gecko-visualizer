function displayChart(prices, currency) {
    const coins = Object.keys(prices);
    const values = coins.map(c => prices[c][currency] || 0);
    const maxVal = Math.max(...values, 1);
    console.log(`\nPreise in ${currency.toUpperCase()}:`);
    coins.forEach((coin, i) => {
        const price = values[i];
        const barLength = Math.round((price / maxVal) * 40);
        const bar = '#'.repeat(barLength);
        console.log(`${coin.padEnd(10)} | ${bar} ${price}`);
    });
}

module.exports = { displayChart };