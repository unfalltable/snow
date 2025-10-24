module.exports = [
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
    apiKey: "vQLmnOjajhwN2o6Scd42wrRD0ABIY58Up8Sahm8187NUpq0jvpxqawZYYEj7cJuR",
    secret: "2fS458cnF7Thq7mW62q3QY6muI3Iz0r7EZQWrNW4TXHBKhsVemO1trcghzVW7OSD",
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
];

//# sourceMappingURL=%5Broot-of-the-server%5D__7a25c4f3._.js.map