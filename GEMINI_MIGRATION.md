# Migration from OpenAI to Google Gemini

This document describes the migration from OpenAI to Google Gemini AI that has been completed in this project.

## What Changed

### 1. Dependencies
- **Removed**: `openai` package
- **Added**: `@google/generative-ai` package

### 2. New Gemini Service
A new utility service was created at `src/lib/gemini.ts` that provides:
- `GeminiClient` class with OpenAI-compatible API
- `generateJSON()` method for structured JSON responses
- `generateText()` method for plain text responses
- Built-in retry logic with exponential backoff
- Automatic JSON cleaning and parsing

### 3. Updated Files

#### API Routes:
1. **`src/app/api/generate-interview-questions/route.ts`**
   - Now uses Gemini AI to generate interview questions

2. **`src/app/api/generate-insights/route.ts`**
   - Now uses Gemini AI to generate insights from interview responses

3. **`src/app/api/analyze-communication/route.ts`**
   - Now uses Gemini AI to analyze communication skills

#### Services:
4. **`src/services/analytics.service.ts`**
   - Now uses Gemini AI for interview analytics generation

### 4. Environment Variables
- **Removed**: `OPENAI_API_KEY`
- **Added**: `GEMINI_API_KEY`

### 5. Documentation
- **README.md** updated to reflect Gemini usage with setup instructions

## How to Get Your Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key and add it to your `.env` file as `GEMINI_API_KEY`

## Benefits of Using Gemini

1. **Cost Effective**: Gemini offers generous free quotas
2. **High Performance**: Gemini 1.5 Pro offers excellent quality
3. **Large Context**: Supports up to 1M tokens context window
4. **JSON Mode**: Native support for structured outputs
5. **Fast Response Times**: Optimized for production use

## Model Used

The migration uses **Gemini 1.5 Pro** (`gemini-1.5-pro`) as the default model, which provides:
- Excellent reasoning capabilities
- Strong performance on complex tasks
- Native JSON output support
- Large context window (up to 1M tokens)

## Compatibility Notes

The new `GeminiClient` class provides an OpenAI-compatible interface, making the migration seamless. The prompts and system instructions remain unchanged, ensuring consistent behavior across the application.

## Troubleshooting

If you encounter JSON parsing errors:
- The Gemini client automatically strips markdown code blocks
- Retries are built-in with exponential backoff (default: 5 retries)
- Check that your API key is correctly set in the `.env` file

## Testing

After migration, test the following features:
1. Generate interview questions from job descriptions
2. Analyze interview transcripts for insights
3. Generate communication skill assessments
4. Overall interview analytics generation

All features should work identically to the OpenAI implementation.

