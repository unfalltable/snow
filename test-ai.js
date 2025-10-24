const { createDeepSeek } = require("@ai-sdk/deepseek");
const { generateObject } = require("ai");
const { z } = require("zod");

const deepseekModel = createDeepSeek({
  apiKey: "sk-ab7a5db32b934aa58b85b9b0c1af9331",
});

const model = deepseekModel("deepseek-reasoner");

async function testAI() {
  try {
    console.log("Testing AI model...");
    
    const result = await generateObject({
      model: model,
      system: "You are a trading assistant.",
      prompt: "What is 2+2?",
      schema: z.object({
        answer: z.number(),
      }),
    });
    
    console.log("AI test successful:", result.object);
  } catch (error) {
    console.error("AI test failed:", error.message);
    console.error("Error details:", error.stack);
  }
}

testAI();
