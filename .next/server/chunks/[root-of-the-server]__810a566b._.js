module.exports = [
"[project]/.next-internal/server/app/api/cron/20-seconds-metrics-interval/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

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
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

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
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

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
"[project]/app/api/cron/20-seconds-metrics-interval/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/jsonwebtoken/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$account$2d$information$2d$and$2d$performance$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/trading/account-information-and-performance.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs)");
;
;
;
;
// maximum number of metrics to keep
const MAX_METRICS_COUNT = 100;
/**
 * uniformly sample the array, keeping the first and last elements unchanged
 * @param data - the original data array
 * @param maxSize - the maximum number of metrics to keep
 * @returns the sampled data array
 */ function uniformSampleWithBoundaries(data, maxSize) {
    if (data.length <= maxSize) {
        return data;
    }
    const result = [];
    const step = (data.length - 1) / (maxSize - 1);
    for(let i = 0; i < maxSize; i++){
        const index = Math.round(i * step);
        result.push(data[index]);
    }
    return result;
}
const GET = async (request)=>{
    const url = new URL(request.url);
    const token = url.searchParams.get("token");
    if (!token) {
        return new Response("Token is required", {
            status: 400
        });
    }
    try {
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].verify(token, process.env.CRON_SECRET_KEY || "");
    } catch  {
        return new Response("Invalid token", {
            status: 401
        });
    }
    const accountInformationAndPerformance = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$trading$2f$account$2d$information$2d$and$2d$performance$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAccountInformationAndPerformance"])(Number(process.env.START_MONEY));
    let existMetrics = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].metrics.findFirst({
        where: {
            model: __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["ModelType"].Deepseek
        }
    });
    if (!existMetrics) {
        existMetrics = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].metrics.create({
            data: {
                name: "20-seconds-metrics",
                metrics: [],
                model: __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["ModelType"].Deepseek
            }
        });
    }
    // add new metrics
    const newMetrics = [
        ...existMetrics?.metrics || [],
        {
            accountInformationAndPerformance,
            createdAt: new Date().toISOString()
        }
    ];
    // if the metrics count exceeds the maximum limit, uniformly sample the metrics
    let finalMetrics = newMetrics;
    if (newMetrics.length > MAX_METRICS_COUNT) {
        finalMetrics = uniformSampleWithBoundaries(newMetrics, MAX_METRICS_COUNT);
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].metrics.update({
        where: {
            id: existMetrics?.id
        },
        data: {
            metrics: finalMetrics
        }
    });
    return new Response(`Process executed successfully. Metrics count: ${finalMetrics.length}`);
};
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__810a566b._.js.map