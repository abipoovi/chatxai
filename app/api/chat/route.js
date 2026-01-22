import { Ollama } from 'ollama';

export async function POST(req) {
  try {
    const { messages } = await req.json();

    if (!process.env.OLLAMA_API_KEY) {
      return new Response('OLLAMA_API_KEY not found in environment variables', { status: 500 });
    }

    const ollama = new Ollama({
      host: "https://ollama.com",
      headers: {
        Authorization: "Bearer " + process.env.OLLAMA_API_KEY,
      },
    });

    const response = await ollama.chat({
      model: "gpt-oss:120b",
      messages: messages,
      stream: true,
    });

    const stream = new ReadableStream({
      async start(controller) {
        for await (const part of response) {
          if (part.message && part.message.content) {
            controller.enqueue(new TextEncoder().encode(part.message.content));
          }
        }
        controller.close();
      },
    });

    return new Response(stream, {
        headers: { 'Content-Type': 'text/plain' }
    });
  } catch (error) {
    console.error("Ollama API Error:", error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
