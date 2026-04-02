import { getAiRuntimeConfig } from '../config'
import type { AiExecutionInput, AiExecutionResult } from '../types'

export async function executeOllamaGeneration(input: AiExecutionInput): Promise<AiExecutionResult> {
	const config = getAiRuntimeConfig()

	const response = await fetch(`${config.localBaseUrl}/api/chat`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			model: config.localTextModel,
			messages: [
				{
					role: 'system',
					content: input.system,
				},
				{
					role: 'user',
					content: input.prompt,
					images: (input.attachments ?? []).map((attachment) =>
						Buffer.from(attachment.data).toString('base64')
					),
				},
			],
			stream: false,
			options: {
				num_predict: 2048,
			},
		}),
	})

	if (!response.ok) {
		throw new Error(`Ollama request failed with status ${response.status}`)
	}

	const payload = (await response.json()) as {
		created_at?: string
		done_reason?: string
		eval_count?: number
		eval_duration?: number
		load_duration?: number
		message?: {
			content?: string
			images?: string[]
		}
		total_duration?: number
	}

	const files = (payload.message?.images ?? []).map((base64, index) => ({
		data: Uint8Array.from(Buffer.from(base64, 'base64')),
		mimeType: 'image/png',
		sortOrder: index,
	}))

	return {
		providerRoute: 'ollama-local',
		model: config.localTextModel,
		text: payload.message?.content ?? null,
		files,
		requestMetadata: {
			baseUrl: config.localBaseUrl,
			jobId: input.jobId,
			metadata: input.metadata ?? {},
			model: config.localTextModel,
			route: 'ollama-local',
		},
		responseMetadata: {
			createdAt: payload.created_at ?? null,
			doneReason: payload.done_reason ?? null,
			evalCount: payload.eval_count ?? null,
			evalDuration: payload.eval_duration ?? null,
			loadDuration: payload.load_duration ?? null,
			messageContent: payload.message?.content ?? null,
			totalDuration: payload.total_duration ?? null,
		},
		warnings: [
			'Local model quality and feature support may vary by hardware and the selected Ollama model.',
		],
	}
}
