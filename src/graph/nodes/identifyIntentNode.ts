import { type GraphState } from "../graph.ts";
import { OpenRouterService } from "../../openrouter/openrouterService.ts";
import { config } from "../../openrouter/config.ts";

const routerService = new OpenRouterService(config);

export async function identifyIntent(state: GraphState): Promise<GraphState> {
    const input = state.messages.at(-1)?.text ?? "";

    const response = await routerService.generate(input);
    let command: GraphState['command'];
    try {
        command = response.content.toLowerCase().trim() as GraphState['command']
    }
    catch  {
        command = 'unknown'
    }   

    return {
        ...state,
        command,
        output: input
    }

}