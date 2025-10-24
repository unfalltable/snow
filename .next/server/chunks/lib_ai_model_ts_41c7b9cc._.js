module.exports = [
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
    apiKey: process.env.DEEPSEEK_API_KEY,
    baseURL: "https://api.deepseek.com"
});
const openrouter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$openrouter$2f$ai$2d$sdk$2d$provider$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createOpenRouter"])({
    apiKey: process.env.OPENROUTER_API_KEY
});
const deepseekv31 = openrouter("deepseek/deepseek-v3.2-exp");
const deepseekR1 = deepseekModel("deepseek-chat");
const deepseek = deepseekModel("deepseek-chat");
const deepseekThinking = deepseekModel("deepseek-reasoner");
}),
];

//# sourceMappingURL=lib_ai_model_ts_41c7b9cc._.js.map