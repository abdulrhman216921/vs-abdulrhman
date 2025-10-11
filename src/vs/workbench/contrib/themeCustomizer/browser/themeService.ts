import { createDecorator } from 'vs/platform/instantiation/common/instantiation';
import { Event } from 'vs/base/common/event';

export interface IThemeCustomizerService {
	readonly _serviceBrand: undefined;
	
	getCustomThemes(): Promise<ICustomTheme[]>;
	createTheme(theme: ICustomTheme): Promise<void>;
	updateTheme(id: string, theme: Partial<ICustomTheme>): Promise<void>;
	deleteTheme(id: string): Promise<void>;
	applyTheme(id: string): Promise<void>;
	exportTheme(id: string): Promise<string>;
	importTheme(themeData: string): Promise<void>;
	
	onThemeChanged: Event<string>;
}

export interface ICustomTheme {
	id: string;
	name: string;
	displayName: string;
	type: 'dark' | 'light' | 'high-contrast';
	colors: IThemeColors;
	tokenColors: ITokenColor[];
	uiColors: IUIColors;
	author: string;
	version: string;
}

export interface IThemeColors {
	foreground: string;
	background: string;
	accent: string;
	secondary: string;
	success: string;
	warning: string;
	error: string;
}

export interface ITokenColor {
	scope: string[];
	settings: {
		foreground?: string;
		background?: string;
		fontStyle?: string;
	};
}

export interface IUIColors {
	sidebar: string;
	activityBar: string;
	statusBar: string;
	titleBar: string;
	editor: string;
	panel: string;
	terminal: string;
}

export const IThemeCustomizerService = createDecorator<IThemeCustomizerService>('themeCustomizerService');