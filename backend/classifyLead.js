import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function classifyLead(message) {

  const completion = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      {
        role: "system",
        content: `
Classifique esta mensagem em uma destas categorias:

support
sales
premium

Responda apenas com uma palavra.
        `
      },
      {
        role: "user",
        content: message
      }
    ]
  });

  return completion.choices[0].message.content.trim().toLowerCase();
}