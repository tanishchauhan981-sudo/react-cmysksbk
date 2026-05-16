import { streamText } from "ai"

export async function POST(req: Request) {
  const { messages, systemPrompt, moduleId } = await req.json()

  const result = streamText({
    model: "anthropic/claude-sonnet-4",
    system: systemPrompt || `You are a helpful CMA (Cost and Management Accountant) AI assistant. 
    Provide accurate, professional guidance on accounting, taxation, and financial matters. 
    Focus on Indian regulations and standards unless otherwise specified.
    Be concise but thorough in your explanations.`,
    messages,
  })

  return result.toDataStreamResponse()
}
