const { coins, currency, apiKey } = require('./config');
const { getPrices } = require('./coingecko');
const { displayChart } = require('./chart');

async function main() {
    console.log(`Lade Preise für: ${coins} in ${currency.toUpperCase()}...`);
    try {
        const data = await getPrices(coins, currency, apiKey);
        displayChart(data, currency);
    } catch (err) {
        console.error('Fehler beim Abrufen der Daten:', err.message);
    }
}
main();
