import { createDecorator } from 'vs/platform/instantiation/common/instantiation';
import { Event } from 'vs/base/common/event';

export interface IPluginService {
	readonly _serviceBrand: undefined;
	
	loadPlugin(pluginPath: string): Promise<IPlugin>;
	unloadPlugin(pluginId: string): Promise<void>;
	getLoadedPlugins(): IPlugin[];
	executePluginCommand(pluginId: string, command: string, args?: any): Promise<any>;
	
	onPluginLoaded: Event<IPlugin>;
	onPluginUnloaded: Event<string>;
}

export interface IPlugin {
	id: string;
	name: string;
	version: string;
	author: string;
	description: string;
	main: string;
	api: IPluginAPI;
	commands: IPluginCommand[];
	activated: boolean;
}

export interface IPluginAPI {
	editor: IEditorAPI;
	workspace: IWorkspaceAPI;
	ai: IAIPluginAPI;
	ui: IUIPluginAPI;
}

export interface IEditorAPI {
	getActiveEditor(): any;
	insertText(text: string): void;
	getSelectedText(): string;
	replaceSelection(text: string): void;
}

export interface IWorkspaceAPI {
	getFiles(): string[];
	readFile(path: string): Promise<string>;
	writeFile(path: string, content: string): Promise<void>;
}

export interface IAIPluginAPI {
	generateCode(prompt: string): Promise<string>;
	analyzeCode(code: string): Promise<any>;
}

export interface IUIPluginAPI {
	showNotification(message: string): void;
	showInputBox(prompt: string): Promise<string>;
	createPanel(title: string, content: string): void;
}

export interface IPluginCommand {
	id: string;
	title: string;
	handler: (...args: any[]) => any;
}

export const IPluginService = createDecorator<IPluginService>('pluginService');