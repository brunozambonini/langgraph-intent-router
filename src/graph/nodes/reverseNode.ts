import { type GraphState } from "../graph.ts";

export function reverseNode(state: GraphState): GraphState {
    const responseText = state.output.split('').reverse().join('')

    return {
        ...state,
        output: responseText,
    }

}