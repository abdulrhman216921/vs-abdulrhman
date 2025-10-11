import { createDecorator } from 'vs/platform/instantiation/common/instantiation';
import { Event } from 'vs/base/common/event';

export interface IAdminPanelService {
	readonly _serviceBrand: undefined;

	// User Management
	getUsers(): Promise<IUser[]>;
	addUser(user: IUser): Promise<void>;
	updateUser(id: string, user: Partial<IUser>): Promise<void>;
	deleteUser(id: string): Promise<void>;

	// Settings Management
	getSettings(): Promise<IAppSettings>;
	updateSettings(settings: Partial<IAppSettings>): Promise<void>;

	// Extension Management
	getExtensions(): Promise<IExtensionInfo[]>;
	installExtension(extensionId: string): Promise<void>;
	uninstallExtension(extensionId: string): Promise<void>;
	toggleExtension(extensionId: string): Promise<void>;

	// Theme Management
	getThemes(): Promise<IThemeInfo[]>;
	applyTheme(themeId: string): Promise<void>;

	// Performance Monitoring
	getPerformanceMetrics(): Promise<IPerformanceMetrics>;
	onPerformanceUpdate: Event<IPerformanceMetrics>;

	// Security
	getSecuritySettings(): Promise<ISecuritySettings>;
	updateSecuritySettings(settings: Partial<ISecuritySettings>): Promise<void>;

	// Logging
	getLogs(limit?: number): Promise<ILogEntry[]>;
	clearLogs(): Promise<void>;
	exportLogs(): Promise<string>;
}

export interface IUser {
	id: string;
	name: string;
	email: string;
	role: 'admin' | 'user' | 'viewer';
	status: 'active' | 'inactive';
	lastLogin?: Date;
}

export interface IAppSettings {
	appName: string;
	websiteUrl: string;
	autoUpdate: boolean;
	language: string;
	theme: string;
	telemetry: boolean;
}

export interface IExtensionInfo {
	id: string;
	name: string;
	description: string;
	version: string;
	enabled: boolean;
	author: string;
}

export interface IThemeInfo {
	id: string;
	name: string;
	type: 'dark' | 'light' | 'high-contrast';
	active: boolean;
}

export interface IPerformanceMetrics {
	cpuUsage: number;
	memoryUsage: number;
	diskUsage: number;
	uptime: number;
	activeUsers: number;
}

export interface ISecuritySettings {
	twoFactorAuth: boolean;
	autoLock: boolean;
	secureMode: boolean;
	sessionTimeout: number;
}

export interface ILogEntry {
	timestamp: Date;
	level: 'info' | 'warn' | 'error' | 'success';
	message: string;
	source?: string;
}

export const IAdminPanelService = createDecorator<IAdminPanelService>('adminPanelService');