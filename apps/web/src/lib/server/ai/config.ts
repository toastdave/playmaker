import { dev } from '$app/environment'
import { env } from '$env/dynamic/private'
import type { AiCapability, AiProviderRoute } from './types'

export type GenerationProcessingMode = 'inline' | 'deferred'

function coalesce(...values: Array<string | undefined>) {
	return values.find((value) => value && value.trim().length > 0)?.trim()
}

function parseBoolean(value: string | undefined, fallback: boolean) {
	if (!value) {
		return fallback
	}

	return value === 'true'
}

function parseGenerationProcessingMode(value: string | undefined): GenerationProcessingMode {
	return value === 'deferred' ? 'deferred' : 'inline'
}

export function getAiRuntimeConfig() {
	const executionMode = coalesce(env.AI_EXECUTION_MODE, process.env.AI_EXECUTION_MODE)
	const localRouteEnabled = executionMode ? executionMode === 'local' : dev

	return {
		executionMode: localRouteEnabled ? 'local' : 'production',
		generationProcessingMode: parseGenerationProcessingMode(
			coalesce(env.AI_GENERATION_PROCESSING_MODE, process.env.AI_GENERATION_PROCESSING_MODE)
		),
		gatewayApiKey: coalesce(env.AI_GATEWAY_API_KEY, process.env.AI_GATEWAY_API_KEY),
		jobRunnerToken: coalesce(env.AI_JOB_RUNNER_TOKEN, process.env.AI_JOB_RUNNER_TOKEN),
		localBaseUrl:
			coalesce(env.OLLAMA_BASE_URL, process.env.OLLAMA_BASE_URL) ?? 'http://localhost:1407',
		localTextModel: coalesce(env.AI_LOCAL_TEXT_MODEL, process.env.AI_LOCAL_TEXT_MODEL) ?? 'gemma3',
		localVisionModel:
			coalesce(env.AI_LOCAL_VISION_MODEL, process.env.AI_LOCAL_VISION_MODEL) ?? 'llava:latest',
		localImageModel:
			coalesce(env.AI_LOCAL_IMAGE_MODEL, process.env.AI_LOCAL_IMAGE_MODEL) ?? 'x/flux2-klein:4b',
		localImageRouteEnabled: parseBoolean(
			coalesce(env.AI_LOCAL_IMAGE_ROUTE_ENABLED, process.env.AI_LOCAL_IMAGE_ROUTE_ENABLED),
			true
		),
		localRouteEnabled,
		primaryGatewayModel:
			coalesce(env.AI_PRIMARY_MODEL, process.env.AI_PRIMARY_MODEL) ?? 'google/gemini-2.5-pro',
		fallbackGatewayModel: coalesce(env.AI_FALLBACK_MODEL, process.env.AI_FALLBACK_MODEL),
	}
}

export function getGenerationProcessingMode() {
	return getAiRuntimeConfig().generationProcessingMode
}

export function getGenerationJobRunnerToken() {
	return getAiRuntimeConfig().jobRunnerToken ?? null
}

export function getAiRoute(): AiProviderRoute {
	return getAiRuntimeConfig().localRouteEnabled ? 'ollama-local' : 'gateway-gemini'
}

export function getConfiguredAiModel(route = getAiRoute()) {
	const config = getAiRuntimeConfig()

	return route === 'ollama-local' ? config.localTextModel : config.primaryGatewayModel
}

export function getAiCapabilities(): AiCapability[] {
	return [
		{
			label: 'Ollama local route',
			route: 'ollama-local',
			description:
				'Local text, vision, and early image experimentation for development and workflow iteration.',
			supportsImageInput: true,
			supportsStructuredOutput: true,
			supportsImageGeneration: true,
			notes:
				'Image generation support varies by model and host platform. Text-first flows are the primary local path.',
		},
		{
			label: 'Gemini via AI Gateway',
			route: 'gateway-gemini',
			description:
				'Hosted production route for higher-confidence football generation, vision, and future media workflows.',
			supportsImageInput: true,
			supportsStructuredOutput: true,
			supportsImageGeneration: true,
		},
	]
}
