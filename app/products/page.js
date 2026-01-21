import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  try {
    const { products } = await req.json();
    console.log("Products received:", products); // ✅ Debug

    if (!products || !products.length) {
      return NextResponse.json({ analysis: "No products found." });
    }

    const prompt = `
You are an AI assistant helping a store admin.

Analyze the stock data and respond in this exact format:

STOCK_STATUS: OK or NEED_ACTION

LOW_STOCK_PRODUCTS:
- product name (current quantity)

RECOMMENDATIONS:
- clear actions the admin should take

Products data:
${JSON.stringify(products, null, 2)}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const analysis = completion.choices[0]?.message?.content || "No analysis returned.";

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("AI Error:", error);
    return NextResponse.json({ analysis: "Error generating AI analysis." });
  }
}
