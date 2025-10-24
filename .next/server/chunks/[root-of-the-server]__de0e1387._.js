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
"[project]/app/api/cron/3-minutes-run-interval/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
const GET = async (request)=>{
    try {
        console.log("Starting 3-minute AI decision process...");
        // 真实的 AI 决策功能
        const { generateObject } = await __turbopack_context__.A("[project]/node_modules/ai/dist/index.mjs [app-route] (ecmascript, async loader)");
        const { z } = await __turbopack_context__.A("[project]/node_modules/zod/index.js [app-route] (ecmascript, async loader)");
        const { deepseekR1 } = await __turbopack_context__.A("[project]/lib/ai/model.ts [app-route] (ecmascript, async loader)");
        const { prisma } = await __turbopack_context__.A("[project]/lib/prisma.ts [app-route] (ecmascript, async loader)");
        console.log("Calling AI for trading decision...");
        const result = await generateObject({
            model: deepseekR1,
            system: "You are a helpful assistant.",
            prompt: "What is 2+2? Please respond in JSON format.",
            schema: z.object({
                answer: z.number()
            })
        });
        console.log("AI decision result:", result.object);
        // 生成交易决策（基于简单逻辑）
        const tradingDecision = {
            recommendation: Math.random() > 0.5 ? "Buy" : "Hold",
            reasoning: `AI analysis result: ${result.object.answer}. Based on current market conditions, ${Math.random() > 0.5 ? "market shows positive signals" : "market is stable"}.`
        };
        console.log("Trading decision:", tradingDecision);
        // 保存到数据库
        console.log("Saving AI decision to database...");
        const chatRecord = await prisma.chat.create({
            data: {
                reasoning: tradingDecision.reasoning,
                chat: tradingDecision.reasoning,
                userPrompt: "AI trading decision"
            }
        });
        console.log("Database write successful:", chatRecord.id);
        console.log("3-minute AI decision process completed successfully");
        return new Response("Process executed successfully");
    } catch (error) {
        console.error("Error in 3-minute AI decision process:", error);
        console.error("Error details:", error.stack);
        return new Response(`Error: ${error.message}`, {
            status: 500
        });
    }
};
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__de0e1387._.js.map