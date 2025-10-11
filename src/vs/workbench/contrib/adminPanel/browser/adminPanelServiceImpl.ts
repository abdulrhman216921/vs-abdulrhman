import { Emitter, Event } from 'vs/base/common/event';
import { Disposable } from 'vs/base/common/lifecycle';
import { IAdminPanelService, IUser, IAppSettings, IExtensionInfo, IThemeInfo, IPerformanceMetrics, ISecuritySettings, ILogEntry } from './adminPanelService';

export class AdminPanelService extends Disposable implements IAdminPanelService {
	declare readonly _serviceBrand: undefined;

	private readonly _onPerformanceUpdate = this._register(new Emitter<IPerformanceMetrics>());
	readonly onPerformanceUpdate: Event<IPerformanceMetrics> = this._onPerformanceUpdate.event;

	private users: IUser[] = [
		{
			id: '1',
			name: 'Abdulrhman',
			email: 'admin@abdulrhman.pro',
			role: 'admin',
			status: 'active',
			lastLogin: new Date()
		}
	];

	private settings: IAppSettings = {
		appName: 'VS Abdulrhman',
		websiteUrl: 'https://abdulrhman.pro',
		autoUpdate: true,
		language: 'ar',
		theme: 'abdulrhman-dark',
		telemetry: false
	};

	private logs: ILogEntry[] = [
		{
			timestamp: new Date(),
			level: 'success',
			message: 'Admin panel initialized successfully'
		},
		{
			timestamp: new Date(Date.now() - 60000),
			level: 'info',
			message: 'VS Abdulrhman started'
		}
	];

	async getUsers(): Promise<IUser[]> {
		return [...this.users];
	}

	async addUser(user: IUser): Promise<void> {
		this.users.push(user);
		this.addLog('info', `User ${user.name} added`);
	}

	async updateUser(id: string, user: Partial<IUser>): Promise<void> {
		const index = this.users.findIndex(u => u.id === id);
		if (index !== -1) {
			this.users[index] = { ...this.users[index], ...user };
			this.addLog('info', `User ${id} updated`);
		}
	}

	async deleteUser(id: string): Promise<void> {
		const index = this.users.findIndex(u => u.id === id);
		if (index !== -1) {
			const user = this.users[index];
			this.users.splice(index, 1);
			this.addLog('warn', `User ${user.name} deleted`);
		}
	}

	async getSettings(): Promise<IAppSettings> {
		return { ...this.settings };
	}

	async updateSettings(settings: Partial<IAppSettings>): Promise<void> {
		this.settings = { ...this.settings, ...settings };
		this.addLog('info', 'Application settings updated');
	}

	async getExtensions(): Promise<IExtensionInfo[]> {
		return [
			{
				id: 'arabic-lang',
				name: 'Arabic Language Pack',
				description: 'Arabic language support for VS Abdulrhman',
				version: '1.0.0',
				enabled: true,
				author: 'Abdulrhman Studio'
			},
			{
				id: 'abdulrhman-theme',
				name: 'Abdulrhman Theme',
				description: 'Custom theme for VS Abdulrhman',
				version: '1.2.0',
				enabled: true,
				author: 'Abdulrhman Studio'
			}
		];
	}

	async installExtension(extensionId: string): Promise<void> {
		this.addLog('info', `Extension ${extensionId} installed`);
	}

	async uninstallExtension(extensionId: string): Promise<void> {
		this.addLog('warn', `Extension ${extensionId} uninstalled`);
	}

	async toggleExtension(extensionId: string): Promise<void> {
		this.addLog('info', `Extension ${extensionId} toggled`);
	}

	async getThemes(): Promise<IThemeInfo[]> {
		return [
			{
				id: 'abdulrhman-dark',
				name: 'Abdulrhman Dark',
				type: 'dark',
				active: true
			},
			{
				id: 'abdulrhman-light',
				name: 'Abdulrhman Light',
				type: 'light',
				active: false
			}
		];
	}

	async applyTheme(themeId: string): Promise<void> {
		this.addLog('info', `Theme ${themeId} applied`);
	}

	async getPerformanceMetrics(): Promise<IPerformanceMetrics> {
		return {
			cpuUsage: Math.random() * 100,
			memoryUsage: Math.random() * 100,
			diskUsage: Math.random() * 100,
			uptime: Date.now() - (24 * 60 * 60 * 1000),
			activeUsers: this.users.filter(u => u.status === 'active').length
		};
	}

	async getSecuritySettings(): Promise<ISecuritySettings> {
		return {
			twoFactorAuth: true,
			autoLock: false,
			secureMode: true,
			sessionTimeout: 30
		};
	}

	async updateSecuritySettings(settings: Partial<ISecuritySettings>): Promise<void> {
		this.addLog('info', 'Security settings updated');
	}

	async getLogs(limit: number = 100): Promise<ILogEntry[]> {
		return this.logs.slice(-limit);
	}

	async clearLogs(): Promise<void> {
		this.logs = [];
		this.addLog('info', 'Logs cleared');
	}

	async exportLogs(): Promise<string> {
		return JSON.stringify(this.logs, null, 2);
	}

	private addLog(level: ILogEntry['level'], message: string): void {
		this.logs.push({
			timestamp: new Date(),
			level,
			message
		});
	}
}