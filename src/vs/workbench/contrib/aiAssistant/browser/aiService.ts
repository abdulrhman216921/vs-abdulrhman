import { createDecorator } from 'vs/platform/instantiation/common/instantiation';
import { Event } from 'vs/base/common/event';

export interface IAIService {
	readonly _serviceBrand: undefined;
	
	getLocalModels(): Promise<IAIModel[]>;
	loadLocalModel(modelId: string): Promise<void>;
	generateLocal(prompt: string, modelId: string): Promise<string>;
	
	getAPIProviders(): Promise<IAIProvider[]>;
	generateAPI(prompt: string, provider: string, model: string, apiKey: string): Promise<string>;
	
	connectAWS(credentials: IAWSCredentials): Promise<void>;
	generateAWS(prompt: string, service: 'bedrock' | 'sagemaker'): Promise<string>;
	
	onModelLoaded: Event<string>;
	onGenerationComplete: Event<IAIResponse>;
}

export interface IAIModel {
	id: string;
	name: string;
	size: string;
	type: 'chat' | 'code' | 'image';
	loaded: boolean;
	path?: string;
}

export interface IAIProvider {
	id: string;
	name: string;
	models: string[];
	apiUrl: string;
	requiresKey: boolean;
}

export interface IAWSCredentials {
	accessKeyId: string;
	secretAccessKey: string;
	region: string;
}

export interface IAIResponse {
	text: string;
	model: string;
	provider: string;
	tokens: number;
	time: number;
}

export const IAIService = createDecorator<IAIService>('aiService');