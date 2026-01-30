require('dotenv').config();  // lädt .env (dotenv.config() liest KEY=VALUE-Paare ein)
const argv = require('minimist')(process.argv.slice(2));

// Standardwerte oder aus .env lesen
const coins = argv.coins || process.env.COINS || 'bitcoin,ethereum';
const currency = argv.currency || process.env.CURRENCY || 'usd';
const apiKey = argv.apiKey || process.env.CG_API_KEY || '';

module.exports = { coins, currency, apiKey };
