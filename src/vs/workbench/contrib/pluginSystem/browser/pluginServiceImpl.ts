import { Emitter, Event } from 'vs/base/common/event';
import { Disposable } from 'vs/base/common/lifecycle';
import { IPluginService, IPlugin, IPluginAPI } from './pluginService';

export class PluginService extends Disposable implements IPluginService {
	declare readonly _serviceBrand: undefined;

	private readonly _onPluginLoaded = this._register(new Emitter<IPlugin>());
	readonly onPluginLoaded: Event<IPlugin> = this._onPluginLoaded.event;

	private readonly _onPluginUnloaded = this._register(new Emitter<string>());
	readonly onPluginUnloaded: Event<string> = this._onPluginUnloaded.event;

	private plugins: Map<string, IPlugin> = new Map();

	async loadPlugin(pluginPath: string): Promise<IPlugin> {
		const plugin: IPlugin = {
			id: 'sample-plugin',
			name: 'Sample Plugin',
			version: '1.0.0',
			author: 'Abdulrhman Studio',
			description: 'Sample plugin for VS Abdulrhman',
			main: pluginPath,
			api: this.createPluginAPI(),
			commands: [],
			activated: true
		};

		this.plugins.set(plugin.id, plugin);
		this._onPluginLoaded.fire(plugin);
		return plugin;
	}

	async unloadPlugin(pluginId: string): Promise<void> {
		this.plugins.delete(pluginId);
		this._onPluginUnloaded.fire(pluginId);
	}

	getLoadedPlugins(): IPlugin[] {
		return Array.from(this.plugins.values());
	}

	async executePluginCommand(pluginId: string, command: string, args?: any): Promise<any> {
		const plugin = this.plugins.get(pluginId);
		if (!plugin) throw new Error(`Plugin ${pluginId} not found`);
		
		const cmd = plugin.commands.find(c => c.id === command);
		if (!cmd) throw new Error(`Command ${command} not found`);
		
		return cmd.handler(args);
	}

	private createPluginAPI(): IPluginAPI {
		return {
			editor: {
				getActiveEditor: () => ({}),
				insertText: (text: string) => console.log('Insert:', text),
				getSelectedText: () => '',
				replaceSelection: (text: string) => console.log('Replace:', text)
			},
			workspace: {
				getFiles: () => [],
				readFile: async (path: string) => '',
				writeFile: async (path: string, content: string) => {}
			},
			ai: {
				generateCode: async (prompt: string) => `// Generated: ${prompt}`,
				analyzeCode: async (code: string) => ({ issues: [] })
			},
			ui: {
				showNotification: (message: string) => console.log(message),
				showInputBox: async (prompt: string) => '',
				createPanel: (title: string, content: string) => {}
			}
		};
	}
}