/**
 * Quasar Currency Module
 * Biblioteca de cotação e manipulação de moedas para a linguagem Quasar
 */

const https = require('https');
const { QuasarCallable } = require('../../runtime/runtime');

// === CLASSE CURRENCY MANAGER ===
class QuasarCurrencyManager {
    constructor() {
        this.rates = new Map();
        this.lastUpdate = null;
        this.baseCurrency = 'USD';
        this.cache = new Map();
        this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
    }
    
    setBaseCurrency(currency) {
        this.baseCurrency = currency.toUpperCase();
        return this;
    }
    
    // Simulação de dados de câmbio (em produção, usaria APIs reais)
    loadMockRates() {
        this.rates.set('USD-BRL', 5.25);
        this.rates.set('USD-EUR', 0.85);
        this.rates.set('USD-GBP', 0.73);
        this.rates.set('USD-JPY', 149.50);
        this.rates.set('USD-CAD', 1.35);
        this.rates.set('USD-AUD', 1.52);
        this.rates.set('USD-CHF', 0.91);
        this.rates.set('USD-CNY', 7.18);
        this.rates.set('BTC-USD', 42500.00);
        this.rates.set('ETH-USD', 2650.00);
        this.rates.set('BRL-USD', 0.19);
        this.rates.set('EUR-USD', 1.18);
        this.lastUpdate = new Date();
    }
    
    getRateKey(from, to) {
        return `${from.toUpperCase()}-${to.toUpperCase()}`;
    }
    
    getRate(from, to) {
        const key = this.getRateKey(from, to);
        const reverseKey = this.getRateKey(to, from);
        
        if (this.rates.has(key)) {
            return this.rates.get(key);
        } else if (this.rates.has(reverseKey)) {
            return 1 / this.rates.get(reverseKey);
        }
        
        return null;
    }
    
    convert(amount, from, to) {
        if (from.toUpperCase() === to.toUpperCase()) return amount;
        
        const rate = this.getRate(from, to);
        if (rate === null) {
            throw new Error(`Exchange rate not found for ${from} to ${to}`);
        }
        
        return amount * rate;
    }
    
    getAvailableCurrencies() {
        const currencies = new Set();
        this.rates.forEach((rate, key) => {
            const [from, to] = key.split('-');
            currencies.add(from);
            currencies.add(to);
        });
        return Array.from(currencies).sort();
    }
    
    getHistoricalTrend(currency, days = 30) {
        // Simulação de dados históricos
        const trend = [];
        const baseRate = this.getRate('USD', currency) || 1;
        
        for (let i = days; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            
            // Gerar flutuação realística
            const fluctuation = (Math.random() - 0.5) * 0.1; // ±5%
            const rate = baseRate * (1 + fluctuation);
            
            trend.push({
                date: date.toISOString().split('T')[0],
                rate: rate,
                change: i === days ? 0 : rate - trend[trend.length - 1]?.rate || 0
            });
        }
        
        return trend;
    }
}

// === FUNÇÕES DE MOEDA ===
class CreateCurrencyManagerFunction extends QuasarCallable {
    arity() { return 0; }
    call(interpreter, args) {
        const manager = new QuasarCurrencyManager();
        manager.loadMockRates(); // Carregar dados mock
        return manager;
    }
    toString() { return "<native fn createCurrencyManager>"; }
}

class ConvertCurrencyFunction extends QuasarCallable {
    arity() { return 4; }
    call(interpreter, args) {
        const amount = args[0];
        const from = args[1];
        const to = args[2];
        const manager = args[3] || this.getDefaultManager();
        
        if (typeof amount !== 'number') throw new Error("convertCurrency() requires numeric amount");
        if (typeof from !== 'string' || typeof to !== 'string') {
            throw new Error("convertCurrency() requires currency codes as strings");
        }
        
        return manager.convert(amount, from, to);
    }
    
    getDefaultManager() {
        const manager = new QuasarCurrencyManager();
        manager.loadMockRates();
        return manager;
    }
    
    toString() { return "<native fn convertCurrency>"; }
}

class GetExchangeRateFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const from = args[0];
        const to = args[1];
        const manager = args[2] || this.getDefaultManager();
        
        if (typeof from !== 'string' || typeof to !== 'string') {
            throw new Error("getExchangeRate() requires currency codes");
        }
        
        const rate = manager.getRate(from, to);
        if (rate === null) {
            throw new Error(`Exchange rate not available for ${from}/${to}`);
        }
        
        return {
            from: from.toUpperCase(),
            to: to.toUpperCase(),
            rate: rate,
            lastUpdate: manager.lastUpdate,
            inverse: 1 / rate
        };
    }
    
    getDefaultManager() {
        const manager = new QuasarCurrencyManager();
        manager.loadMockRates();
        return manager;
    }
    
    toString() { return "<native fn getExchangeRate>"; }
}

class GetCurrencyListFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const manager = args[0] || this.getDefaultManager();
        return manager.getAvailableCurrencies();
    }
    
    getDefaultManager() {
        const manager = new QuasarCurrencyManager();
        manager.loadMockRates();
        return manager;
    }
    
    toString() { return "<native fn getCurrencyList>"; }
}

class GetCurrencyTrendFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const currency = args[0];
        const days = args[1] || 30;
        const manager = args[2] || this.getDefaultManager();
        
        if (typeof currency !== 'string') {
            throw new Error("getCurrencyTrend() requires currency code");
        }
        
        const trend = manager.getHistoricalTrend(currency, days);
        
        // Análise estatística da tendência
        const rates = trend.map(t => t.rate);
        const changes = trend.slice(1).map(t => t.change);
        
        const avgRate = rates.reduce((acc, rate) => acc + rate, 0) / rates.length;
        const maxRate = Math.max(...rates);
        const minRate = Math.min(...rates);
        const volatility = Math.sqrt(changes.reduce((acc, change) => acc + Math.pow(change, 2), 0) / changes.length);
        
        const trendDirection = rates[rates.length - 1] > rates[0] ? 'Increasing' : 
                              rates[rates.length - 1] < rates[0] ? 'Decreasing' : 'Stable';
        
        return {
            currency: currency.toUpperCase(),
            period: days,
            data: trend,
            statistics: {
                average: avgRate,
                maximum: maxRate,
                minimum: minRate,
                volatility: volatility,
                trend: trendDirection,
                totalChange: rates[rates.length - 1] - rates[0],
                percentageChange: ((rates[rates.length - 1] - rates[0]) / rates[0]) * 100
            }
        };
    }
    
    getDefaultManager() {
        const manager = new QuasarCurrencyManager();
        manager.loadMockRates();
        return manager;
    }
    
    toString() { return "<native fn getCurrencyTrend>"; }
}

// === ANÁLISE FINANCEIRA ===
class CalculateArbitrageFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const currencies = args[0]; // Array of currency codes
        const manager = args[1] || this.getDefaultManager();
        
        if (!Array.isArray(currencies) || currencies.length < 3) {
            throw new Error("calculateArbitrage() requires at least 3 currencies");
        }
        
        const opportunities = [];
        
        // Verificar oportunidades de arbitragem triangular
        for (let i = 0; i < currencies.length; i++) {
            for (let j = 0; j < currencies.length; j++) {
                for (let k = 0; k < currencies.length; k++) {
                    if (i !== j && j !== k && i !== k) {
                        const curr1 = currencies[i];
                        const curr2 = currencies[j];
                        const curr3 = currencies[k];
                        
                        try {
                            const rate12 = manager.getRate(curr1, curr2);
                            const rate23 = manager.getRate(curr2, curr3);
                            const rate31 = manager.getRate(curr3, curr1);
                            
                            if (rate12 && rate23 && rate31) {
                                const impliedRate = rate12 * rate23 * rate31;
                                const profit = ((impliedRate - 1) * 100);
                                
                                if (Math.abs(profit) > 0.1) { // Oportunidade > 0.1%
                                    opportunities.push({
                                        path: [curr1, curr2, curr3, curr1],
                                        rates: [rate12, rate23, rate31],
                                        impliedRate: impliedRate,
                                        profitPercent: profit,
                                        profitable: profit > 0
                                    });
                                }
                            }
                        } catch (error) {
                            // Ignorar pares sem taxa disponível
                        }
                    }
                }
            }
        }
        
        return opportunities.sort((a, b) => Math.abs(b.profitPercent) - Math.abs(a.profitPercent));
    }
    
    getDefaultManager() {
        const manager = new QuasarCurrencyManager();
        manager.loadMockRates();
        return manager;
    }
    
    toString() { return "<native fn calculateArbitrage>"; }
}

class FormatCurrencyFunction extends QuasarCallable {
    arity() { return 3; }
    call(interpreter, args) {
        const amount = args[0];
        const currency = args[1];
        const locale = args[2] || 'en-US';
        
        if (typeof amount !== 'number') throw new Error("formatCurrency() requires numeric amount");
        if (typeof currency !== 'string') throw new Error("formatCurrency() requires currency code");
        
        const currencySymbols = {
            'USD': '$',
            'EUR': '€',
            'GBP': '£',
            'JPY': '¥',
            'BRL': 'R$',
            'CAD': 'C$',
            'AUD': 'A$',
            'CHF': 'CHF',
            'CNY': '¥'
        };
        
        const symbol = currencySymbols[currency.toUpperCase()] || currency.toUpperCase();
        const formatted = amount.toLocaleString(locale, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
        
        return `${symbol} ${formatted}`;
    }
    
    toString() { return "<native fn formatCurrency>"; }
}

class CurrencyConverterFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const amounts = args[0]; // Array of {amount, currency}
        const targetCurrency = args[1];
        const manager = args[2] || this.getDefaultManager();
        
        if (!Array.isArray(amounts)) throw new Error("currencyConverter() requires array of amounts");
        if (typeof targetCurrency !== 'string') throw new Error("Target currency must be string");
        
        const results = amounts.map(item => {
            if (typeof item !== 'object' || typeof item.amount !== 'number' || typeof item.currency !== 'string') {
                throw new Error("Each amount must have 'amount' and 'currency' properties");
            }
            
            const convertedAmount = manager.convert(item.amount, item.currency, targetCurrency);
            return {
                original: {
                    amount: item.amount,
                    currency: item.currency
                },
                converted: {
                    amount: convertedAmount,
                    currency: targetCurrency
                },
                rate: convertedAmount / item.amount
            };
        });
        
        const totalConverted = results.reduce((acc, result) => acc + result.converted.amount, 0);
        
        return {
            conversions: results,
            total: {
                amount: totalConverted,
                currency: targetCurrency
            },
            count: results.length
        };
    }
    
    getDefaultManager() {
        const manager = new QuasarCurrencyManager();
        manager.loadMockRates();
        return manager;
    }
    
    toString() { return "<native fn currencyConverter>"; }
}

// === EXPORTAÇÃO DO MÓDULO ===
module.exports = {
    name: 'currency',
    version: '1.0.0',
    description: 'Complete currency and exchange rate library for Quasar',
    
    functions: {
        // Core functions
        'createCurrencyManager': CreateCurrencyManagerFunction,
        'convertCurrency': ConvertCurrencyFunction,
        'getExchangeRate': GetExchangeRateFunction,
        'getCurrencyList': GetCurrencyListFunction,
        'getCurrencyTrend': GetCurrencyTrendFunction,
        
        // Analysis functions
        'calculateArbitrage': CalculateArbitrageFunction,
        'formatCurrency': FormatCurrencyFunction,
        'currencyConverter': CurrencyConverterFunction
    },
    
    classes: {
        'QuasarCurrencyManager': QuasarCurrencyManager
    },
    
    constants: {
        MAJOR_CURRENCIES: ['USD', 'EUR', 'GBP', 'JPY', 'BRL', 'CAD', 'AUD', 'CHF', 'CNY'],
        CRYPTO_CURRENCIES: ['BTC', 'ETH', 'LTC', 'XRP', 'ADA'],
        DEFAULT_CACHE_TIMEOUT: 300000, // 5 minutes
        MIN_ARBITRAGE_PROFIT: 0.1, // 0.1%
        SUPPORTED_LOCALES: ['en-US', 'pt-BR', 'en-GB', 'de-DE', 'fr-FR', 'ja-JP']
    }
};