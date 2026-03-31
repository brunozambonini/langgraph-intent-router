import {
    END,
    MessagesZodMeta,
    START,
    StateGraph,
} from '@langchain/langgraph'
import { withLangGraph } from '@langchain/langgraph/zod'
import { BaseMessage } from 'langchain'
import { z } from 'zod/v3'
import { identifyIntent } from './nodes/identifyIntentNode.ts'
import { chatResponseNode } from './nodes/chatResponseNode.ts'
import { upperCaseNode } from './nodes/upperCaseNode.ts'
import { lowerCaseNode } from './nodes/lowerCaseNode.ts'
import { fallbackNode } from './nodes/fallbackNode.ts'
import { reverseNode } from './nodes/reverseNode.ts'



const GraphState = z.object({
    messages: withLangGraph(
        z.custom<BaseMessage[]>(),
        MessagesZodMeta
    ),
    output: z.string(),
    // Define the possible commands as an enum
    command: z.enum(['uppercase', 'lowercase', 'reverse', 'unknown'])
})

export type GraphState = z.infer<typeof GraphState>

export function buildGraph() {
    const workflow = new StateGraph({
        stateSchema: GraphState
    })

    // Node to identify user intent
    .addNode("identifyIntent", identifyIntent)

    // Nodes to handle different intents
    .addNode('uppercase', upperCaseNode)
    .addNode('lowercase', lowerCaseNode)
    .addNode('reverse', reverseNode)
    .addNode('fallback', fallbackNode)

    // Node to generate chat response
    .addNode("chatResponse", chatResponseNode)

    // Defining edges between nodes
    .addEdge(START, "identifyIntent")
    .addConditionalEdges(
        "identifyIntent",
        (state: GraphState) => {
            switch(state.command) {
                case 'uppercase':
                    return 'uppercase';
                case 'lowercase':
                    return 'lowercase';
                case 'reverse':
                    return 'reverse';
                default:
                    return 'fallback'
            }
        },
        {
            'uppercase': 'uppercase',
            'lowercase': 'lowercase',
            'reverse': 'reverse',
            'fallback': 'fallback',
        }
    )
    .addEdge("uppercase", "chatResponse")
    .addEdge("reverse", "chatResponse")
    .addEdge("lowercase", "chatResponse")
    .addEdge("fallback", "chatResponse")
    .addEdge("chatResponse", END)

    return workflow.compile()
}