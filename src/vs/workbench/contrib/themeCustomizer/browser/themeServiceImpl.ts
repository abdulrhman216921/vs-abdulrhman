import { Emitter, Event } from 'vs/base/common/event';
import { Disposable } from 'vs/base/common/lifecycle';
import { IThemeCustomizerService, ICustomTheme } from './themeService';

export class ThemeCustomizerService extends Disposable implements IThemeCustomizerService {
	declare readonly _serviceBrand: undefined;

	private readonly _onThemeChanged = this._register(new Emitter<string>());
	readonly onThemeChanged: Event<string> = this._onThemeChanged.event;

	private themes: ICustomTheme[] = [
		{
			id: 'abdulrhman-dark',
			name: 'Abdulrhman Dark',
			displayName: 'VS Abdulrhman Dark Theme',
			type: 'dark',
			colors: {
				foreground: '#ffffff',
				background: '#1e1e1e',
				accent: '#007acc',
				secondary: '#2d2d30',
				success: '#4caf50',
				warning: '#ff9800',
				error: '#f44336'
			},
			tokenColors: [],
			uiColors: {
				sidebar: '#252526',
				activityBar: '#2c2c2c',
				statusBar: '#007acc',
				titleBar: '#3c3c3c',
				editor: '#1e1e1e',
				panel: '#252526',
				terminal: '#1e1e1e'
			},
			author: 'Abdulrhman Studio',
			version: '1.0.0'
		}
	];

	async getCustomThemes(): Promise<ICustomTheme[]> {
		return [...this.themes];
	}

	async createTheme(theme: ICustomTheme): Promise<void> {
		this.themes.push(theme);
	}

	async updateTheme(id: string, theme: Partial<ICustomTheme>): Promise<void> {
		const index = this.themes.findIndex(t => t.id === id);
		if (index !== -1) {
			this.themes[index] = { ...this.themes[index], ...theme };
		}
	}

	async deleteTheme(id: string): Promise<void> {
		const index = this.themes.findIndex(t => t.id === id);
		if (index !== -1) {
			this.themes.splice(index, 1);
		}
	}

	async applyTheme(id: string): Promise<void> {
		this._onThemeChanged.fire(id);
	}

	async exportTheme(id: string): Promise<string> {
		const theme = this.themes.find(t => t.id === id);
		return theme ? JSON.stringify(theme, null, 2) : '';
	}

	async importTheme(themeData: string): Promise<void> {
		const theme = JSON.parse(themeData) as ICustomTheme;
		this.themes.push(theme);
	}
}