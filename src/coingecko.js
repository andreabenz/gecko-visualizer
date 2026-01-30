import axios from 'axios';

const BASE_URL = 'https://api.coingecko.com/api/v3';
const PRO_BASE_URL = 'https://pro-api.coingecko.com/api/v3';

const getBaseUrl = (apiKey) => (apiKey.startsWith('CG-') ? BASE_URL : (apiKey ? PRO_BASE_URL : BASE_URL));
const getHeaders = (apiKey) => {
    if (!apiKey) return {};
    if (apiKey.startsWith('CG-')) {
        return { 'x-cg-demo-api-key': apiKey };
    }
    return { 'x-cg-pro-api-key': apiKey };
};

export async function getPrices(coins, currency = 'usd', apiKey) {
    const vCurrency = currency || 'usd';
    const ids = Array.isArray(coins) ? coins.join(',') : coins;
    const url = `${getBaseUrl(apiKey)}/simple/price?ids=${ids}&vs_currencies=${vCurrency}`;
    const response = await axios.get(url, { headers: getHeaders(apiKey) });
    return response.data;
}

export async function getMarkets(currency = 'usd', apiKey, ids = '') {
    const vCurrency = currency || 'usd';
    let url = `${getBaseUrl(apiKey)}/coins/markets?vs_currency=${vCurrency}&order=market_cap_desc&per_page=10&page=1&sparkline=false`;
    if (ids) {
        url += `&ids=${ids}`;
    }
    const response = await axios.get(url, { headers: getHeaders(apiKey) });
    return response.data;
}

export async function getMarketChart(coinId, currency = 'usd', days, apiKey) {
    const vCurrency = currency || 'usd';
    const url = `${getBaseUrl(apiKey)}/coins/${coinId}/market_chart?vs_currency=${vCurrency}&days=${days}`;
    const response = await axios.get(url, { headers: getHeaders(apiKey) });
    return response.data;
}

export async function getTrending(apiKey) {
    const url = `${getBaseUrl(apiKey)}/search/trending`;
    const response = await axios.get(url, { headers: getHeaders(apiKey) });
    return response.data;
}

export async function searchCoin(query, apiKey) {
    const url = `${getBaseUrl(apiKey)}/search?query=${encodeURIComponent(query)}`;
    const response = await axios.get(url, { headers: getHeaders(apiKey) });
    return response.data;
}
