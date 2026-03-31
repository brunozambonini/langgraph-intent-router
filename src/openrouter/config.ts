console.assert(
    process.env.OPENROUTER_API_KEY,
    'OPENROUTER_API_KEY is not set in env variables'
)

export type ModelConfig = {
    apiKey: string;
    httpReferer: string;
    xTitle: string;
    port: number;
    models: string[];
    temperature: number;
    maxTokens: number;
    systemPrompt: string;

    provider: {
        sort: {
            by: string,
            partition: string,
        }
    }
}

export const config: ModelConfig = {
    apiKey: process.env.OPENROUTER_API_KEY!,
    httpReferer: 'http://pos-ia.com',
    xTitle: 'SmartModelRouterGateway',
    port: 3000,
    models: [
        // top cheapest
        'arcee-ai/trinity-large-preview:free',
        // top highest throughput
        'nvidia/nemotron-3-nano-30b-a3b:free',
    ],
    temperature: 0.2,
    maxTokens: 100,
    systemPrompt: 'You are a helpful assistant that needs to identify the user\'s intent. You must return only the intent, and nothing else. ' +
        'You can return the following intents: "uppercase", "lowercase", "reverse", "unknown". ' +
        'The intent "uppercase" means the user wants to convert the message to uppercase. ' +
        'The intent "lowercase" means the user wants to convert the message to lowercase. ' +
        'The intent "reverse" means the user wants to reverse the message. ' +
        'The intent "unknown" means you cannot identify the user\'s intent.',
    provider: {
        sort: {
            by: 'throughput',
            // by: 'latency',
            // by: 'price',
            partition: 'none'
        }
    }
}