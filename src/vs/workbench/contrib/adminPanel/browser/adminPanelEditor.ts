import { EditorPane } from 'vs/workbench/browser/parts/editor/editorPane';
import { ITelemetryService } from 'vs/platform/telemetry/common/telemetry';
import { IThemeService } from 'vs/platform/theme/common/themeService';
import { IStorageService } from 'vs/platform/storage/common/storage';
import { AdminPanelInput } from './adminPanelInput';
import { CancellationToken } from 'vs/base/common/cancellation';
import { IEditorOpenContext } from 'vs/workbench/common/editor';
import { Dimension } from 'vs/base/browser/dom';

export class AdminPanelEditor extends EditorPane {
	static readonly ID = 'workbench.editor.adminPanel';

	private container!: HTMLElement;

	constructor(
		@ITelemetryService telemetryService: ITelemetryService,
		@IThemeService themeService: IThemeService,
		@IStorageService storageService: IStorageService
	) {
		super(AdminPanelEditor.ID, telemetryService, themeService, storageService);
	}

	protected createEditor(parent: HTMLElement): void {
		this.container = parent;
		this.renderAdminPanel();
	}

	async setInput(input: AdminPanelInput, options: IEditorOpenContext, context: CancellationToken): Promise<void> {
		await super.setInput(input, options, context);
		this.renderAdminPanel();
	}

	layout(dimension: Dimension): void {
		// Handle layout changes
	}

	private renderAdminPanel(): void {
		if (!this.container) return;

		this.container.innerHTML = `
			<div class="admin-panel">
				<header class="admin-header">
					<h1>VS Abdulrhman Admin Panel</h1>
					<div class="admin-logo">
						<span>🛠️</span>
					</div>
				</header>
				
				<div class="admin-content">
					<div class="admin-sidebar">
						<nav class="admin-nav">
							<button class="nav-item active" data-section="dashboard">Dashboard</button>
							<button class="nav-item" data-section="users">Users</button>
							<button class="nav-item" data-section="settings">Settings</button>
							<button class="nav-item" data-section="ai">AI Assistant</button>
							<button class="nav-item" data-section="extensions">Extensions</button>
							<button class="nav-item" data-section="themes">Themes</button>
							<button class="nav-item" data-section="performance">Performance</button>
							<button class="nav-item" data-section="security">Security</button>
							<button class="nav-item" data-section="logs">Logs</button>
						</nav>
					</div>
					
					<div class="admin-main">
						<div id="dashboard" class="admin-section active">
							<h2>Dashboard</h2>
							<div class="stats-grid">
								<div class="stat-card">
									<h3>Active Users</h3>
									<div class="stat-value">1,234</div>
								</div>
								<div class="stat-card">
									<h3>Extensions</h3>
									<div class="stat-value">56</div>
								</div>
								<div class="stat-card">
									<h3>Performance</h3>
									<div class="stat-value">98%</div>
								</div>
								<div class="stat-card">
									<h3>Uptime</h3>
									<div class="stat-value">99.9%</div>
								</div>
							</div>
						</div>
						
						<div id="users" class="admin-section">
							<h2>User Management</h2>
							<div class="user-controls">
								<button class="btn-primary">Add User</button>
								<button class="btn-secondary">Export Users</button>
							</div>
							<div class="user-table">
								<table>
									<thead>
										<tr>
											<th>Name</th>
											<th>Email</th>
											<th>Role</th>
											<th>Status</th>
											<th>Actions</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<td>Abdulrhman</td>
											<td>admin@abdulrhman.pro</td>
											<td>Admin</td>
											<td>Active</td>
											<td>
												<button class="btn-edit">Edit</button>
												<button class="btn-delete">Delete</button>
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>
						
						<div id="settings" class="admin-section">
							<h2>Application Settings</h2>
							<div class="settings-form">
								<div class="form-group">
									<label>Application Name</label>
									<input type="text" value="VS Abdulrhman" />
								</div>
								<div class="form-group">
									<label>Website URL</label>
									<input type="text" value="https://abdulrhman.pro" />
								</div>
								<div class="form-group">
									<label>Auto Update</label>
									<input type="checkbox" checked />
								</div>
								<div class="form-group">
									<label>AI Assistant</label>
									<button class="btn-secondary" onclick="this.openAIAssistant()">Open AI Assistant</button>
								</div>
								<div class="form-group">
									<label>Theme Customizer</label>
									<button class="btn-secondary" onclick="this.openThemeCustomizer()">Customize Themes</button>
								</div>
								<button class="btn-primary">Save Settings</button>
							</div>
						</div>
						
						<div id="extensions" class="admin-section">
							<h2>Extension Management</h2>
							<div class="extension-controls">
								<button class="btn-primary">Install Extension</button>
								<button class="btn-secondary">Refresh</button>
							</div>
							<div class="extension-list">
								<div class="extension-item">
									<div class="extension-info">
										<h4>Arabic Language Pack</h4>
										<p>Arabic language support for VS Abdulrhman</p>
									</div>
									<div class="extension-actions">
										<button class="btn-toggle">Disable</button>
										<button class="btn-delete">Remove</button>
									</div>
								</div>
							</div>
						</div>
						
						<div id="themes" class="admin-section">
							<h2>Theme Management</h2>
							<div class="theme-grid">
								<div class="theme-card active">
									<div class="theme-preview"></div>
									<h4>Abdulrhman Dark</h4>
									<button class="btn-primary">Active</button>
								</div>
								<div class="theme-card">
									<div class="theme-preview light"></div>
									<h4>Abdulrhman Light</h4>
									<button class="btn-secondary">Apply</button>
								</div>
							</div>
						</div>
						
						<div id="performance" class="admin-section">
							<h2>Performance Monitor</h2>
							<div class="performance-metrics">
								<div class="metric">
									<label>CPU Usage</label>
									<div class="progress-bar">
										<div class="progress" style="width: 45%"></div>
									</div>
									<span>45%</span>
								</div>
								<div class="metric">
									<label>Memory Usage</label>
									<div class="progress-bar">
										<div class="progress" style="width: 62%"></div>
									</div>
									<span>62%</span>
								</div>
								<div class="metric">
									<label>Disk Usage</label>
									<div class="progress-bar">
										<div class="progress" style="width: 78%"></div>
									</div>
									<span>78%</span>
								</div>
							</div>
						</div>
						
						<div id="security" class="admin-section">
							<h2>Security Settings</h2>
							<div class="security-options">
								<div class="security-item">
									<h4>Two-Factor Authentication</h4>
									<input type="checkbox" checked />
								</div>
								<div class="security-item">
									<h4>Auto Lock</h4>
									<input type="checkbox" />
								</div>
								<div class="security-item">
									<h4>Secure Mode</h4>
									<input type="checkbox" checked />
								</div>
							</div>
						</div>
						
						<div id="logs" class="admin-section">
							<h2>System Logs</h2>
							<div class="log-controls">
								<button class="btn-primary">Refresh</button>
								<button class="btn-secondary">Clear Logs</button>
								<button class="btn-secondary">Export</button>
							</div>
							<div class="log-viewer">
								<div class="log-entry">
									<span class="log-time">2024-01-15 10:30:25</span>
									<span class="log-level info">INFO</span>
									<span class="log-message">VS Abdulrhman started successfully</span>
								</div>
								<div class="log-entry">
									<span class="log-time">2024-01-15 10:30:20</span>
									<span class="log-level success">SUCCESS</span>
									<span class="log-message">Admin panel initialized</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		`;

		this.addEventListeners();
		this.applyStyles();
	}

	private addEventListeners(): void {
		const navItems = this.container.querySelectorAll('.nav-item');
		const sections = this.container.querySelectorAll('.admin-section');

		navItems.forEach(item => {
			item.addEventListener('click', (e) => {
				const target = e.target as HTMLElement;
				const sectionId = target.getAttribute('data-section');

				navItems.forEach(nav => nav.classList.remove('active'));
				sections.forEach(section => section.classList.remove('active'));

				target.classList.add('active');
				const targetSection = this.container.querySelector(`#${sectionId}`);
				if (targetSection) {
					targetSection.classList.add('active');
				}
			});
		});
	}

	private applyStyles(): void {
		const style = document.createElement('style');
		style.textContent = `
			.admin-panel {
				height: 100%;
				display: flex;
				flex-direction: column;
				background: var(--vscode-editor-background);
				color: var(--vscode-editor-foreground);
			}

			.admin-header {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 20px;
				background: var(--vscode-titleBar-activeBackground);
				border-bottom: 1px solid var(--vscode-panel-border);
			}

			.admin-header h1 {
				margin: 0;
				color: var(--vscode-titleBar-activeForeground);
				font-size: 24px;
			}

			.admin-logo span {
				font-size: 32px;
			}

			.admin-content {
				display: flex;
				flex: 1;
				overflow: hidden;
			}

			.admin-sidebar {
				width: 250px;
				background: var(--vscode-sideBar-background);
				border-right: 1px solid var(--vscode-panel-border);
			}

			.admin-nav {
				padding: 20px 0;
			}

			.nav-item {
				display: block;
				width: 100%;
				padding: 12px 20px;
				border: none;
				background: none;
				color: var(--vscode-sideBar-foreground);
				text-align: left;
				cursor: pointer;
				transition: background 0.2s;
			}

			.nav-item:hover {
				background: var(--vscode-list-hoverBackground);
			}

			.nav-item.active {
				background: var(--vscode-list-activeSelectionBackground);
				color: var(--vscode-list-activeSelectionForeground);
			}

			.admin-main {
				flex: 1;
				padding: 20px;
				overflow-y: auto;
			}

			.admin-section {
				display: none;
			}

			.admin-section.active {
				display: block;
			}

			.admin-section h2 {
				margin: 0 0 20px 0;
				color: var(--vscode-editor-foreground);
			}

			.stats-grid {
				display: grid;
				grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
				gap: 20px;
				margin-bottom: 30px;
			}

			.stat-card {
				padding: 20px;
				background: var(--vscode-input-background);
				border: 1px solid var(--vscode-input-border);
				border-radius: 8px;
			}

			.stat-card h3 {
				margin: 0 0 10px 0;
				font-size: 14px;
				color: var(--vscode-descriptionForeground);
			}

			.stat-value {
				font-size: 32px;
				font-weight: bold;
				color: var(--vscode-editor-foreground);
			}

			.btn-primary, .btn-secondary, .btn-edit, .btn-delete, .btn-toggle {
				padding: 8px 16px;
				border: 1px solid var(--vscode-button-border);
				border-radius: 4px;
				cursor: pointer;
				margin-right: 10px;
			}

			.btn-primary {
				background: var(--vscode-button-background);
				color: var(--vscode-button-foreground);
			}

			.btn-secondary {
				background: var(--vscode-button-secondaryBackground);
				color: var(--vscode-button-secondaryForeground);
			}

			.user-table, .extension-list, .theme-grid, .performance-metrics, .security-options, .log-viewer {
				margin-top: 20px;
			}

			table {
				width: 100%;
				border-collapse: collapse;
			}

			th, td {
				padding: 12px;
				text-align: left;
				border-bottom: 1px solid var(--vscode-panel-border);
			}

			th {
				background: var(--vscode-input-background);
				font-weight: bold;
			}

			.form-group {
				margin-bottom: 15px;
			}

			.form-group label {
				display: block;
				margin-bottom: 5px;
				color: var(--vscode-input-foreground);
			}

			.form-group input {
				width: 100%;
				padding: 8px;
				background: var(--vscode-input-background);
				border: 1px solid var(--vscode-input-border);
				color: var(--vscode-input-foreground);
				border-radius: 4px;
			}

			.theme-grid {
				display: grid;
				grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
				gap: 20px;
			}

			.theme-card {
				padding: 15px;
				border: 1px solid var(--vscode-input-border);
				border-radius: 8px;
				text-align: center;
			}

			.theme-preview {
				height: 100px;
				background: linear-gradient(45deg, #1e1e1e, #2d2d30);
				border-radius: 4px;
				margin-bottom: 10px;
			}

			.theme-preview.light {
				background: linear-gradient(45deg, #ffffff, #f3f3f3);
			}

			.progress-bar {
				width: 100%;
				height: 8px;
				background: var(--vscode-input-background);
				border-radius: 4px;
				overflow: hidden;
				margin: 5px 0;
			}

			.progress {
				height: 100%;
				background: var(--vscode-progressBar-background);
				transition: width 0.3s;
			}

			.metric {
				display: flex;
				align-items: center;
				margin-bottom: 15px;
			}

			.metric label {
				width: 120px;
				margin-right: 15px;
			}

			.metric span {
				margin-left: 15px;
				font-weight: bold;
			}

			.log-viewer {
				background: var(--vscode-input-background);
				border: 1px solid var(--vscode-input-border);
				border-radius: 4px;
				padding: 15px;
				height: 300px;
				overflow-y: auto;
				font-family: monospace;
			}

			.log-entry {
				margin-bottom: 5px;
				display: flex;
				gap: 10px;
			}

			.log-time {
				color: var(--vscode-descriptionForeground);
			}

			.log-level {
				font-weight: bold;
				min-width: 60px;
			}

			.log-level.info {
				color: #007acc;
			}

			.log-level.success {
				color: #00aa00;
			}

			.security-item {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 15px;
				border: 1px solid var(--vscode-input-border);
				border-radius: 4px;
				margin-bottom: 10px;
			}
		`;

		if (!document.head.querySelector('#admin-panel-styles')) {
			style.id = 'admin-panel-styles';
			document.head.appendChild(style);
		}
	}
}