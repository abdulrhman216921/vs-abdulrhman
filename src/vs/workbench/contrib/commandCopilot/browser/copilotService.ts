import { createDecorator } from 'vs/platform/instantiation/common/instantiation';
import { Event } from 'vs/base/common/event';

export interface ICopilotService {
	readonly _serviceBrand: undefined;
	
	generateCode(prompt: string, context: ICodeContext): Promise<string>;
	analyzeProject(projectPath: string): Promise<IProjectAnalysis>;
	fixCode(code: string, error: string): Promise<string>;
	suggestCommand(input: string): Promise<ICommandSuggestion[]>;
	
	getMemory(): IMemoryStore;
	addToMemory(key: string, value: any): void;
	
	onSuggestionReady: Event<ICommandSuggestion>;
}

export interface ICodeContext {
	currentFile: string;
	language: string;
	projectFiles: string[];
	openFiles: string[];
	cursorPosition: { line: number; column: number };
	selectedText?: string;
}

export interface IProjectAnalysis {
	structure: IFileNode[];
	dependencies: string[];
	languages: string[];
	frameworks: string[];
	suggestions: string[];
}

export interface IFileNode {
	name: string;
	path: string;
	type: 'file' | 'directory';
	children?: IFileNode[];
}

export interface ICommandSuggestion {
	command: string;
	description: string;
	code?: string;
	confidence: number;
}

export interface IMemoryStore {
	conversations: IConversation[];
	codeSnippets: ICodeSnippet[];
	projectContext: Map<string, any>;
}

export interface IConversation {
	id: string;
	timestamp: Date;
	prompt: string;
	response: string;
	context: ICodeContext;
}

export interface ICodeSnippet {
	id: string;
	code: string;
	language: string;
	description: string;
	tags: string[];
}

export const ICopilotService = createDecorator<ICopilotService>('copilotService');