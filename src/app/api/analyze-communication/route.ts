import { createGeminiClient } from "@/lib/gemini";
import { NextResponse } from "next/server";
import { logger } from "@/lib/logger";
import {
  SYSTEM_PROMPT,
  getCommunicationAnalysisPrompt,
} from "@/lib/prompts/communication-analysis";

export async function POST(req: Request) {
  logger.info("analyze-communication request received");

  try {
    const body = await req.json();
    const { transcript } = body;

    if (!transcript) {
      return NextResponse.json(
        { error: "Transcript is required" },
        { status: 400 },
      );
    }

    const gemini = createGeminiClient();

    const analysis = await gemini.generateJSON({
      systemPrompt: SYSTEM_PROMPT,
      userPrompt: getCommunicationAnalysisPrompt(transcript),
      maxRetries: 5,
    });

    logger.info("Communication analysis completed successfully");

    return NextResponse.json(
      { analysis },
      { status: 200 },
    );
  } catch (error) {
    logger.error("Error analyzing communication skills");

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
