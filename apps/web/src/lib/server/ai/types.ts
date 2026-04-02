export type AiProviderRoute = 'ollama-local' | 'gateway-gemini'

export type AiCapability = {
	label: string
	route: AiProviderRoute
	description: string
	supportsImageInput: boolean
	supportsStructuredOutput: boolean
	supportsImageGeneration: boolean
	notes?: string
}

export type AiAttachment = {
	data: Uint8Array
	mimeType: string
}

export type AiExecutionInput = {
	jobId: string
	userId: string
	system: string
	prompt: string
	attachments?: AiAttachment[]
	metadata?: Record<string, unknown>
}

export type AiExecutionFile = {
	data: Uint8Array
	mimeType: string
	sortOrder: number
}

export type AiExecutionResult = {
	providerRoute: AiProviderRoute
	model: string
	text: string | null
	files: AiExecutionFile[]
	requestMetadata: Record<string, unknown>
	responseMetadata: Record<string, unknown>
	warnings?: string[]
}
