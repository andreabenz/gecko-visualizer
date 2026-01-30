import 'dotenv/config';
import minimist from 'minimist';

const argv = minimist(process.argv.slice(2));

// Standardwerte oder aus .env lesen
export const currency = argv.currency || process.env.CURRENCY || 'usd';
export const apiKey = argv.apiKey || process.env.CG_API_KEY || '';
