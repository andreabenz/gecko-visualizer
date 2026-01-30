/**
 * Berechnet die täglichen Renditen aus einer Liste von Preisen.
 * @param {Array} prices - Array von [timestamp, price]
 * @returns {Array} Array von täglichen Renditen (als Dezimalzahl)
 */
export function calculateDailyReturns(prices) {
    const returns = [];
    for (let i = 1; i < prices.length; i++) {
        const prevPrice = prices[i - 1][1];
        const currPrice = prices[i][1];
        if (prevPrice !== 0) {
            returns.push((currPrice - prevPrice) / prevPrice);
        }
    }
    return returns;
}

/**
 * Berechnet die Volatilität (Standardabweichung) der Renditen.
 * @param {Array} returns - Array von Renditen
 * @returns {number} Standardabweichung
 */
export function calculateVolatility(returns) {
    if (returns.length === 0) return 0;
    const mean = returns.reduce((a, b) => a + b, 0) / returns.length;
    const variance = returns.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / returns.length;
    return Math.sqrt(variance);
}

/**
 * Berechnet die Korrelation zwischen zwei Sets von Renditen.
 * @param {Array} returnsA 
 * @param {Array} returnsB 
 * @returns {number} Korrelationskoeffizient (-1 bis 1)
 */
export function calculateCorrelation(returnsA, returnsB) {
    const minLength = Math.min(returnsA.length, returnsB.length);
    if (minLength === 0) return 0;

    const a = returnsA.slice(0, minLength);
    const b = returnsB.slice(0, minLength);

    const meanA = a.reduce((sum, val) => sum + val, 0) / minLength;
    const meanB = b.reduce((sum, val) => sum + val, 0) / minLength;

    let num = 0;
    let denA = 0;
    let denB = 0;

    for (let i = 0; i < minLength; i++) {
        const diffA = a[i] - meanA;
        const diffB = b[i] - meanB;
        num += diffA * diffB;
        denA += diffA * diffA;
        denB += diffB * diffB;
    }

    const den = Math.sqrt(denA) * Math.sqrt(denB);
    return den === 0 ? 0 : num / den;
}
