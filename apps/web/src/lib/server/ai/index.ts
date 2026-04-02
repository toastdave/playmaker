import { getAiRoute } from './config'
import { executeGatewayGeneration } from './providers/gateway'
import { executeOllamaGeneration } from './providers/ollama'
import type { AiExecutionInput, AiExecutionResult, AiProviderRoute } from './types'

export async function executeAiForRoute(
	route: AiProviderRoute,
	input: AiExecutionInput
): Promise<AiExecutionResult> {
	switch (route) {
		case 'ollama-local':
			return executeOllamaGeneration(input)
		case 'gateway-gemini':
			return executeGatewayGeneration(input)
	}
}

export async function executeAi(input: AiExecutionInput): Promise<AiExecutionResult> {
	return executeAiForRoute(getAiRoute(), input)
}
