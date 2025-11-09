import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // for Vite/React, otherwise use a backend proxy
});

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make.
Format the recipe in markdown with sections for title, ingredients, and instructions.
`;

export async function getRecipeFromChatGPT(ingredientsArr) {
  const ingredientsString = ingredientsArr.join(", ");
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: `I have ${ingredientsString}. Suggest a recipe!` }
  ];

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // cheaper, fast, and powerful
      messages,
      max_tokens: 500,
    });

    return response.choices[0].message.content;
  } catch (err) {
    console.error("OpenAI API Error:", err);
    throw err;
  }
}
