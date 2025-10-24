module.exports = [
"[project]/.next-internal/server/app/api/pricing/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[project]/lib/trading/biance.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "binance",
    ()=>binance
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ccxt$2f$js$2f$ccxt$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/ccxt/js/ccxt.js [app-route] (ecmascript) <locals>");
;
const binance = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ccxt$2f$js$2f$ccxt$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].binance({
    apiKey: process.env.BINANCE_API_KEY,
    secret: process.env.BINANCE_API_SECRET,
    options: {
        defaultType: "future"
    }
});
}),
"[project]/lib/trading/current-market-state.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "formatMarketState",
    ()=>formatMarketState,
    "getCurrentMarketState",
    ()=>getCurrentMarketState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$technicalindicators$2f$lib$2f$moving_averages$2f$EMA$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/technicalindicators/lib/moving_averages/EMA.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$technicalindicators$2f$lib$2f$moving_averages$2f$MACD$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/technicalindicators/lib/moving_averages/MACD.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$technicalindicators$2f$lib$2f$oscillators$2f$RSI$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/technicalindicators/lib/oscillators/RSI.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$technicalindicators$2f$lib$2f$directionalmovement$2f$ATR$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/technicalindicators/lib/directionalmovement/ATR.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$biance$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/trading/biance.ts [app-route] (ecmascript)");
;
;
/**
 * Calculate EMA (Exponential Moving Average)
 */ function calculateEMA(values, period) {
    const emaValues = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$technicalindicators$2f$lib$2f$moving_averages$2f$EMA$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["EMA"].calculate({
        values,
        period
    });
    return emaValues;
}
/**
 * Calculate MACD (Moving Average Convergence Divergence)
 */ function calculateMACD(values, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
    const macdValues = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$technicalindicators$2f$lib$2f$moving_averages$2f$MACD$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MACD"].calculate({
        values,
        fastPeriod,
        slowPeriod,
        signalPeriod,
        SimpleMAOscillator: false,
        SimpleMASignal: false
    });
    return macdValues.map((v)=>v.MACD || 0);
}
/**
 * Calculate RSI (Relative Strength Index)
 */ function calculateRSI(values, period) {
    const rsiValues = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$technicalindicators$2f$lib$2f$oscillators$2f$RSI$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["RSI"].calculate({
        values,
        period
    });
    return rsiValues;
}
/**
 * Calculate ATR (Average True Range)
 */ function calculateATR(high, low, close, period) {
    const atrValues = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$technicalindicators$2f$lib$2f$directionalmovement$2f$ATR$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ATR"].calculate({
        high,
        low,
        close,
        period
    });
    return atrValues;
}
async function getCurrentMarketState(symbol) {
    try {
        // Normalize symbol format for Binance
        const normalizedSymbol = symbol.includes("/") ? symbol : `${symbol}/USDT`;
        // Fetch 1-minute OHLCV data (last 100 candles for intraday analysis)
        const ohlcv1m = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$biance$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["binance"].fetchOHLCV(normalizedSymbol, "1m", undefined, 100);
        // Fetch 4-hour OHLCV data (last 100 candles for longer-term context)
        const ohlcv4h = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$biance$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["binance"].fetchOHLCV(normalizedSymbol, "4h", undefined, 100);
        // Extract price data from 1-minute candles
        const closes1m = ohlcv1m.map((candle)=>Number(candle[4])); // Close prices
        // Extract price data from 4-hour candles
        const closes4h = ohlcv4h.map((candle)=>Number(candle[4]));
        const highs4h = ohlcv4h.map((candle)=>Number(candle[2]));
        const lows4h = ohlcv4h.map((candle)=>Number(candle[3]));
        const volumes4h = ohlcv4h.map((candle)=>Number(candle[5]));
        // Calculate intraday indicators (1-minute timeframe)
        const ema20_1m = calculateEMA(closes1m, 20);
        const macd_1m = calculateMACD(closes1m);
        const rsi7_1m = calculateRSI(closes1m, 7);
        const rsi14_1m = calculateRSI(closes1m, 14);
        // Calculate longer-term indicators (4-hour timeframe)
        const ema20_4h = calculateEMA(closes4h, 20);
        const ema50_4h = calculateEMA(closes4h, 50);
        const atr3_4h = calculateATR(highs4h, lows4h, closes4h, 3);
        const atr14_4h = calculateATR(highs4h, lows4h, closes4h, 14);
        const macd_4h = calculateMACD(closes4h);
        const rsi14_4h = calculateRSI(closes4h, 14);
        // Get last 10 values for intraday series
        const last10MidPrices = closes1m.slice(-10);
        const last10EMA20 = ema20_1m.slice(-10).map((v)=>Number(v) || 0);
        const last10MACD = macd_1m.slice(-10).map((v)=>Number(v) || 0);
        const last10RSI7 = rsi7_1m.slice(-10).map((v)=>Number(v) || 0);
        const last10RSI14 = rsi14_1m.slice(-10).map((v)=>Number(v) || 0);
        // Get last 10 MACD and RSI values for 4-hour timeframe
        const last10MACD4h = macd_4h.slice(-10).map((v)=>Number(v) || 0);
        const last10RSI14_4h = rsi14_4h.slice(-10).map((v)=>Number(v) || 0);
        // Current values (latest)
        const current_price = Number(closes1m[closes1m.length - 1]) || 0;
        const current_ema20 = Number(ema20_1m[ema20_1m.length - 1]) || 0;
        const current_macd = Number(macd_1m[macd_1m.length - 1]) || 0;
        const current_rsi = Number(rsi7_1m[rsi7_1m.length - 1]) || 0;
        // Fetch open interest and funding rate for perpetual futures
        const openInterestData = {
            latest: 0,
            average: 0
        };
        let fundingRate = 0;
        try {
            // Try to fetch open interest
            const perpSymbol = normalizedSymbol.replace("/", "");
            const openInterest = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$biance$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["binance"].fetchOpenInterest(perpSymbol);
            if (openInterest && typeof openInterest.openInterestAmount === "number") {
                openInterestData.latest = openInterest.openInterestAmount;
                openInterestData.average = openInterest.openInterestAmount; // Using same value as average
            }
            // Try to fetch funding rate
            const fundingRates = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$biance$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["binance"].fetchFundingRate(normalizedSymbol);
            if (fundingRates && typeof fundingRates.fundingRate === "number") {
                fundingRate = fundingRates.fundingRate;
            }
        } catch (error) {
            console.warn("Could not fetch open interest or funding rate:", error);
        // Continue with default values
        }
        // Calculate average volume for 4-hour timeframe
        const averageVolume4h = volumes4h.reduce((sum, vol)=>sum + vol, 0) / volumes4h.length;
        const currentVolume4h = volumes4h[volumes4h.length - 1];
        return {
            current_price,
            current_ema20,
            current_macd,
            current_rsi,
            open_interest: openInterestData,
            funding_rate: fundingRate,
            intraday: {
                mid_prices: last10MidPrices,
                ema_20: last10EMA20,
                macd: last10MACD,
                rsi_7: last10RSI7,
                rsi_14: last10RSI14
            },
            longer_term: {
                ema_20: Number(ema20_4h[ema20_4h.length - 1]) || 0,
                ema_50: Number(ema50_4h[ema50_4h.length - 1]) || 0,
                atr_3: Number(atr3_4h[atr3_4h.length - 1]) || 0,
                atr_14: Number(atr14_4h[atr14_4h.length - 1]) || 0,
                current_volume: currentVolume4h,
                average_volume: averageVolume4h,
                macd: last10MACD4h,
                rsi_14: last10RSI14_4h
            }
        };
    } catch (error) {
        console.error("Error fetching market state:", error);
        throw error;
    }
}
function formatMarketState(state) {
    return `
Current Market State:
current_price = ${state.current_price}, current_ema20 = ${state.current_ema20.toFixed(3)}, current_macd = ${state.current_macd.toFixed(3)}, current_rsi (7 period) = ${state.current_rsi.toFixed(3)}

In addition, here is the latest BTC open interest and funding rate for perps:

Open Interest: Latest: ${state.open_interest.latest.toFixed(2)} Average: ${state.open_interest.average.toFixed(2)}

Funding Rate: ${state.funding_rate.toExponential(2)}

Intraday series (by minute, oldest → latest):

Mid prices: [${state.intraday.mid_prices.map((v)=>v.toFixed(1)).join(", ")}]

EMA indicators (20‑period): [${state.intraday.ema_20.map((v)=>v.toFixed(3)).join(", ")}]

MACD indicators: [${state.intraday.macd.map((v)=>v.toFixed(3)).join(", ")}]

RSI indicators (7‑Period): [${state.intraday.rsi_7.map((v)=>v.toFixed(3)).join(", ")}]

RSI indicators (14‑Period): [${state.intraday.rsi_14.map((v)=>v.toFixed(3)).join(", ")}]

Longer‑term context (4‑hour timeframe):

20‑Period EMA: ${state.longer_term.ema_20.toFixed(3)} vs. 50‑Period EMA: ${state.longer_term.ema_50.toFixed(3)}

3‑Period ATR: ${state.longer_term.atr_3.toFixed(3)} vs. 14‑Period ATR: ${state.longer_term.atr_14.toFixed(3)}

Current Volume: ${state.longer_term.current_volume.toFixed(3)} vs. Average Volume: ${state.longer_term.average_volume.toFixed(3)}

MACD indicators: [${state.longer_term.macd.map((v)=>v.toFixed(3)).join(", ")}]

RSI indicators (14‑Period): [${state.longer_term.rsi_14.map((v)=>v.toFixed(3)).join(", ")}]
`.trim();
}
}),
"[project]/app/api/pricing/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$current$2d$market$2d$state$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/trading/current-market-state.ts [app-route] (ecmascript)");
;
;
const GET = async ()=>{
    try {
        // 并行获取所有加密货币价格
        const [btcPricing, ethPricing, solPricing, dogePricing, bnbPricing] = await Promise.all([
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$current$2d$market$2d$state$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCurrentMarketState"])("BTC/USDT"),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$current$2d$market$2d$state$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCurrentMarketState"])("ETH/USDT"),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$current$2d$market$2d$state$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCurrentMarketState"])("SOL/USDT"),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$current$2d$market$2d$state$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCurrentMarketState"])("DOGE/USDT"),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$current$2d$market$2d$state$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCurrentMarketState"])("BNB/USDT")
        ]);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            data: {
                pricing: {
                    btc: btcPricing,
                    eth: ethPricing,
                    sol: solPricing,
                    doge: dogePricing,
                    bnb: bnbPricing
                }
            },
            success: true
        });
    } catch (error) {
        console.error("Error fetching pricing:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to fetch pricing data",
            success: false
        }, {
            status: 500
        });
    }
};
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__9eea4e57._.js.map