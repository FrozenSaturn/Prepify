import { createGeminiClient } from "@/lib/gemini";
import { NextResponse } from "next/server";
import {
  SYSTEM_PROMPT,
  generateQuestionsPrompt,
} from "@/lib/prompts/generate-questions";
import { logger } from "@/lib/logger";

export const maxDuration = 60;

export async function POST(req: Request, res: Response) {
  logger.info("generate-interview-questions request received");
  const body = await req.json();

  const gemini = createGeminiClient();

  try {
    const response = await gemini.generateJSON({
      systemPrompt: SYSTEM_PROMPT,
      userPrompt: generateQuestionsPrompt(body),
      maxRetries: 5,
    });

    logger.info("Interview questions generated successfully");

    return NextResponse.json(
      {
        response: JSON.stringify(response),
      },
      { status: 200 },
    );
  } catch (error) {
    logger.error("Error generating interview questions");

    return NextResponse.json(
      { error: "internal server error" },
      { status: 500 },
    );
  }
}
