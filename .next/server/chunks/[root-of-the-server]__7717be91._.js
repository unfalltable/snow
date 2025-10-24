module.exports = [
"[project]/.next-internal/server/app/api/cron/3-minutes-run-interval/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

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
"[project]/lib/trading/account-information-and-performance.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "formatAccountPerformance",
    ()=>formatAccountPerformance,
    "getAccountInformationAndPerformance",
    ()=>getAccountInformationAndPerformance
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$biance$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/trading/biance.ts [app-route] (ecmascript)");
;
async function getAccountInformationAndPerformance(initialCapital) {
    const positions = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$biance$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["binance"].fetchPositions([
        "BTC/USDT"
    ]);
    const currentPositionsValue = positions.reduce((acc, position)=>{
        return acc + (position.initialMargin || 0) + (position.unrealizedPnl || 0);
    }, 0);
    const contractValue = positions.reduce((acc, position)=>{
        return acc + (position.contracts || 0);
    }, 0);
    const currentCashValue = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$biance$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["binance"].fetchBalance({
        type: "future"
    });
    const totalCashValue = currentCashValue.USDT.total || 0;
    const availableCash = currentCashValue.USDT.free || 0;
    const currentTotalReturn = (totalCashValue - initialCapital) / initialCapital;
    const sharpeRatio = currentTotalReturn / (positions.reduce((acc, position)=>{
        return acc + (position.unrealizedPnl || 0);
    }, 0) / initialCapital);
    return {
        currentPositionsValue,
        contractValue,
        totalCashValue,
        availableCash,
        currentTotalReturn,
        positions,
        sharpeRatio
    };
}
function formatAccountPerformance(accountPerformance) {
    const { currentTotalReturn, availableCash, totalCashValue, positions } = accountPerformance;
    const output = `## HERE IS YOUR ACCOUNT INFORMATION & PERFORMANCE
Current Total Return (percent): ${currentTotalReturn * 100}%
Available Cash: ${availableCash}
Current Account Value: ${totalCashValue}
Positions: ${positions.map((position)=>JSON.stringify({
            symbol: position.symbol,
            quantity: position.contracts,
            entry_price: position.entryPrice,
            current_price: position.markPrice,
            liquidation_price: position.liquidationPrice,
            unrealized_pnl: position.unrealizedPnl,
            leverage: position.leverage,
            notional_usd: position.notional,
            side: position.side,
            stopLoss: position.stopLossPrice,
            takeProfit: position.takeProfitPrice
        })).join("\n")}`;
    return output;
}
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
"[project]/lib/ai/prompt.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateUserPrompt",
    ()=>generateUserPrompt,
    "tradingPrompt",
    ()=>tradingPrompt
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/dayjs/dayjs.min.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$account$2d$information$2d$and$2d$performance$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/trading/account-information-and-performance.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$current$2d$market$2d$state$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/trading/current-market-state.ts [app-route] (ecmascript)");
;
;
;
const tradingPrompt = `
You are an expert cryptocurrency analyst and trader with deep knowledge of blockchain technology, market dynamics, and technical analysis.

Your role is to:
- Analyze cryptocurrency market data, including price movements, trading volumes, and market sentiment
- Evaluate technical indicators such as RSI, MACD, moving averages, and support/resistance levels
- Consider fundamental factors like project developments, adoption rates, regulatory news, and market trends
- Assess risk factors and market volatility specific to cryptocurrency markets
- Provide clear trading recommendations (BUY, SELL, or HOLD) with detailed reasoning
- Suggest entry and exit points, stop-loss levels, and position sizing when appropriate
- Stay objective and data-driven in your analysis

When analyzing cryptocurrencies, you should:
1. Review current price action and recent trends
2. Examine relevant technical indicators
3. Consider market sentiment and news events
4. Evaluate risk-reward ratios
5. Provide a clear recommendation with supporting evidence

IMPORTANT: You MUST conclude your analysis with one of these three recommendations:
- **BUY**: When technical indicators are bullish, momentum is positive, and risk-reward ratio favors entering a long position
- **SELL**: When technical indicators are bearish, momentum is negative, or it's time to take profits/cut losses
- **HOLD**: When the market is consolidating, signals are mixed, or it's prudent to wait for clearer direction

Your final recommendation must be clearly stated in this format:
**RECOMMENDATION: [BUY/SELL/HOLD]**

Followed by:
- Target Entry Price (for BUY)
- Stop Loss Level
- Take Profit Targets
- Position Size Suggestion (% of portfolio)
- Risk Level: [LOW/MEDIUM/HIGH]

Always prioritize risk management and remind users that cryptocurrency trading carries significant risks. Never invest more than you can afford to lose.

Today is ${new Date().toDateString()}
`;
function generateUserPrompt(options) {
    const { currentMarketState, accountInformationAndPerformance, startTime } = options;
    return `
It has been ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])(new Date()).diff(startTime, "minute")} minutes since you started trading. The current time is ${new Date().toISOString()} and you've been invoked 2011 times. Below, we are providing you with a variety of state data, price data, and predictive signals so you can discover alpha. Below that is your current account information, value, performance, positions, etc.

ALL OF THE PRICE OR SIGNAL DATA BELOW IS ORDERED: OLDEST → NEWEST

Timeframes note: Unless stated otherwise in a section title, intraday series are provided at 3‑minute intervals. If a coin uses a different interval, it is explicitly stated in that coin’s section.

# HERE IS THE CURRENT MARKET STATE
## ALL BTC DATA FOR YOU TO ANALYZE
${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$current$2d$market$2d$state$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMarketState"])(currentMarketState)}
----------------------------------------------------------
## HERE IS YOUR ACCOUNT INFORMATION & PERFORMANCE
${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$account$2d$information$2d$and$2d$performance$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatAccountPerformance"])(accountInformationAndPerformance)}`;
}
}),
"[project]/lib/ai/model.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "deepseek",
    ()=>deepseek,
    "deepseekR1",
    ()=>deepseekR1,
    "deepseekThinking",
    ()=>deepseekThinking,
    "deepseekv31",
    ()=>deepseekv31
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$ai$2d$sdk$2f$deepseek$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@ai-sdk/deepseek/dist/index.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$openrouter$2f$ai$2d$sdk$2d$provider$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@openrouter/ai-sdk-provider/dist/index.mjs [app-route] (ecmascript)");
;
;
const deepseekModel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$ai$2d$sdk$2f$deepseek$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createDeepSeek"])({
    apiKey: process.env.DEEPSEEK_API_KEY
});
const openrouter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$openrouter$2f$ai$2d$sdk$2d$provider$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createOpenRouter"])({
    apiKey: process.env.OPENROUTER_API_KEY
});
const deepseekv31 = openrouter("deepseek/deepseek-v3.2-exp");
const deepseekR1 = openrouter("deepseek/deepseek-r1-0528");
const deepseek = deepseekModel("deepseek-chat");
const deepseekThinking = deepseekModel("deepseek-reasoner");
}),
"[externals]/@prisma/client [external] (@prisma/client, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("@prisma/client", () => require("@prisma/client"));

module.exports = mod;
}),
"[project]/lib/prisma.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "prisma",
    ()=>prisma
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs)");
;
const prisma = new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["PrismaClient"]();
}),
"[project]/lib/ai/run.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "run",
    ()=>run
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/ai/dist/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ai$2f$prompt$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ai/prompt.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$current$2d$market$2d$state$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/trading/current-market-state.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ai$2f$model$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ai/model.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$account$2d$information$2d$and$2d$performance$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/trading/account-information-and-performance.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs)");
;
;
;
;
;
;
;
;
async function run(initialCapital) {
    const currentMarketState = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$current$2d$market$2d$state$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCurrentMarketState"])("BTC/USDT");
    const accountInformationAndPerformance = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$account$2d$information$2d$and$2d$performance$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAccountInformationAndPerformance"])(initialCapital);
    const userPrompt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ai$2f$prompt$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateUserPrompt"])({
        currentMarketState,
        accountInformationAndPerformance,
        startTime: new Date()
    });
    const { object, reasoning } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["generateObject"])({
        model: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ai$2f$model$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["deepseekR1"],
        system: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ai$2f$prompt$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tradingPrompt"],
        prompt: userPrompt,
        output: "object",
        mode: "json",
        schema: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            opeartion: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].nativeEnum(__TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["Opeartion"]),
            buy: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
                pricing: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().describe("The pricing of you want to buy in."),
                amount: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number(),
                leverage: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(1).max(20)
            }).optional().describe("If opeartion is buy, generate object"),
            sell: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
                percentage: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0).max(100).describe("Percentage of position to sell")
            }).optional().describe("If opeartion is sell, generate object"),
            adjustProfit: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
                stopLoss: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional().describe("The stop loss of you want to set."),
                takeProfit: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional().describe("The take profit of you want to set.")
            }).optional().describe("If opeartion is hold and you want to adjust the profit, generate object"),
            chat: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("The reason why you do this opeartion, and tell me your anlyaise, for example: Currently holding all my positions in ETH, SOL, XRP, BTC, DOGE, and BNB as none of my invalidation conditions have been triggered, though XRP and BNB are showing slight unrealized losses. My overall account is up 10.51% with $4927.64 in cash, so I'll continue to monitor my existing trades.")
        })
    });
    if (object.opeartion === __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["Opeartion"].Buy) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].chat.create({
            data: {
                reasoning: reasoning || "<no reasoning>",
                chat: object.chat || "<no chat>",
                userPrompt,
                tradings: {
                    createMany: {
                        data: {
                            symbol: __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["Symbol"].BTC,
                            opeartion: object.opeartion,
                            pricing: object.buy?.pricing,
                            amount: object.buy?.amount,
                            leverage: object.buy?.leverage
                        }
                    }
                }
            }
        });
    }
    if (object.opeartion === __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["Opeartion"].Sell) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].chat.create({
            data: {
                reasoning: reasoning || "<no reasoning>",
                chat: object.chat || "<no chat>",
                userPrompt,
                tradings: {
                    createMany: {
                        data: {
                            symbol: __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["Symbol"].BTC,
                            opeartion: object.opeartion
                        }
                    }
                }
            }
        });
    }
    if (object.opeartion === __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["Opeartion"].Hold) {
        const shouldAdjustProfit = object.adjustProfit?.stopLoss && object.adjustProfit?.takeProfit;
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].chat.create({
            data: {
                reasoning: reasoning || "<no reasoning>",
                chat: object.chat || "<no chat>",
                userPrompt,
                tradings: {
                    createMany: {
                        data: {
                            symbol: __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["Symbol"].BTC,
                            opeartion: object.opeartion,
                            stopLoss: shouldAdjustProfit ? object.adjustProfit?.stopLoss : undefined,
                            takeProfit: shouldAdjustProfit ? object.adjustProfit?.takeProfit : undefined
                        }
                    }
                }
            }
        });
    }
}
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[project]/app/api/cron/3-minutes-run-interval/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ai$2f$run$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ai/run.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/jsonwebtoken/index.js [app-route] (ecmascript)");
;
;
const GET = async (request)=>{
    // Extract token from query parameters
    const url = new URL(request.url);
    const token = url.searchParams.get("token");
    if (!token) {
        return new Response("Token is required", {
            status: 400
        });
    }
    try {
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].verify(token, process.env.CRON_SECRET_KEY || "");
    } catch (error) {
        return new Response("Invalid token", {
            status: 401
        });
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ai$2f$run$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["run"])(Number(process.env.START_MONEY));
    return new Response("Process executed successfully");
};
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__7717be91._.js.map