import { gateway, generateText } from 'ai'
import { getAiRuntimeConfig } from '../config'
import type { AiExecutionInput, AiExecutionResult } from '../types'

export async function executeGatewayGeneration(
	input: AiExecutionInput
): Promise<AiExecutionResult> {
	const config = getAiRuntimeConfig()

	if (!config.gatewayApiKey) {
		throw new Error('AI_GATEWAY_API_KEY is required for hosted AI execution.')
	}

	const result = await generateText({
		model: gateway(config.primaryGatewayModel),
		system: input.system,
		messages: [
			{
				role: 'user',
				content: [
					{ type: 'text', text: input.prompt },
					...(input.attachments ?? []).map((attachment) => ({
						type: 'image' as const,
						image: attachment.data,
						mediaType: attachment.mimeType,
					})),
				],
			},
		],
		providerOptions: {
			gateway: {
				...(config.fallbackGatewayModel ? { models: [config.fallbackGatewayModel] } : {}),
				tags: ['playmaker', 'coaching'],
				user: input.userId,
			},
		},
	})

	const files = (result.files ?? []).map((file, index) => ({
		data: file.uint8Array,
		mimeType: file.mediaType,
		sortOrder: index,
	}))

	return {
		providerRoute: 'gateway-gemini',
		model: config.primaryGatewayModel,
		text: result.text || null,
		files,
		requestMetadata: {
			fallbackModel: config.fallbackGatewayModel ?? null,
			jobId: input.jobId,
			metadata: input.metadata ?? {},
			model: config.primaryGatewayModel,
			route: 'gateway-gemini',
		},
		responseMetadata: {
			finishReason: result.finishReason,
			providerMetadata: result.providerMetadata,
			text: result.text,
			usage: result.usage,
		},
	}
}
