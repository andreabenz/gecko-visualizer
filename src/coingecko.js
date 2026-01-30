const axios = require('axios');

async function getPrices(coins, currency, apiKey) {
    const ids = coins.split(',').join('%2C');  // z.B. "bitcoin%2Cethereum"
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=${currency}`;
    const headers = apiKey ? {'x-cg-pro-api-key': apiKey} : {};
    const response = await axios.get(url, { headers });
    return response.data;
}

module.exports = { getPrices };
