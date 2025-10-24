const { createDeepSeek } = require("@ai-sdk/deepseek");
const { generateObject } = require("ai");
const { z } = require("zod");

const deepseekModel = createDeepSeek({
  apiKey: "sk-ab7a5db32b934aa58b85b9b0c1af9331",
  baseURL: "https://api.deepseek.com",
});

const model = deepseekModel("deepseek-chat");

async function testDeepSeek() {
  try {
    console.log("Testing DeepSeek API...");
    
    const result = await generateObject({
      model: model,
      system: "You are a helpful assistant.",
      prompt: "What is 2+2? Please respond in JSON format.",
      schema: z.object({
        answer: z.number(),
      }),
    });
    
    console.log("DeepSeek test successful:", result.object);
  } catch (error) {
    console.error("DeepSeek test failed:", error.message);
    console.error("Error details:", error.stack);
  }
}

testDeepSeek();
