import { EditorPane } from 'vs/workbench/browser/parts/editor/editorPane';
import { ITelemetryService } from 'vs/platform/telemetry/common/telemetry';
import { IThemeService } from 'vs/platform/theme/common/themeService';
import { IStorageService } from 'vs/platform/storage/common/storage';
import { CancellationToken } from 'vs/base/common/cancellation';
import { IEditorOpenContext } from 'vs/workbench/common/editor';
import { Dimension } from 'vs/base/browser/dom';
import { SmartCommandInput } from './smartCommandInput';

export class SmartCommandPalette extends EditorPane {
	static readonly ID = 'workbench.editor.smartCommand';

	private container!: HTMLElement;

	constructor(
		@ITelemetryService telemetryService: ITelemetryService,
		@IThemeService themeService: IThemeService,
		@IStorageService storageService: IStorageService
	) {
		super(SmartCommandPalette.ID, telemetryService, themeService, storageService);
	}

	protected createEditor(parent: HTMLElement): void {
		this.container = parent;
		this.render();
	}

	async setInput(input: SmartCommandInput, options: IEditorOpenContext, context: CancellationToken): Promise<void> {
		await super.setInput(input, options, context);
		this.render();
	}

	layout(dimension: Dimension): void {}

	private render(): void {
		if (!this.container) return;

		this.container.innerHTML = `
			<div class="smart-command-palette">
				<div class="command-header">
					<h1>🤖 VS Abdulrhman Command Copilot</h1>
					<p>AI-powered command palette with context awareness</p>
				</div>

				<div class="command-input-section">
					<input type="text" id="commandInput" placeholder="Type what you want to do... (e.g., 'create a React component')" />
					<button class="btn-execute">Execute</button>
				</div>

				<div class="suggestions-panel">
					<h3>Smart Suggestions</h3>
					<div id="suggestions"></div>
				</div>

				<div class="context-panel">
					<h3>Context Awareness</h3>
					<div class="context-info">
						<div class="context-item">
							<span class="label">Current File:</span>
							<span class="value">example.tsx</span>
						</div>
						<div class="context-item">
							<span class="label">Language:</span>
							<span class="value">TypeScript React</span>
						</div>
						<div class="context-item">
							<span class="label">Project Files:</span>
							<span class="value">247 files</span>
						</div>
						<div class="context-item">
							<span class="label">Open Files:</span>
							<span class="value">5 files</span>
						</div>
					</div>
				</div>

				<div class="memory-panel">
					<h3>Memory & History</h3>
					<div class="memory-tabs">
						<button class="tab active" data-tab="conversations">Conversations</button>
						<button class="tab" data-tab="snippets">Code Snippets</button>
						<button class="tab" data-tab="context">Project Context</button>
					</div>
					<div class="memory-content">
						<div id="conversations" class="tab-content active">
							<div class="conversation-item">
								<div class="conv-prompt">Create a login component</div>
								<div class="conv-response">Generated React login component with TypeScript</div>
							</div>
						</div>
						<div id="snippets" class="tab-content">
							<div class="snippet-item">
								<div class="snippet-desc">React Component Template</div>
								<pre class="snippet-code">const Component = () => {}</pre>
							</div>
						</div>
						<div id="context" class="tab-content">
							<div class="context-data">Project analysis cached</div>
						</div>
					</div>
				</div>

				<div class="quick-actions">
					<h3>Quick Actions</h3>
					<div class="action-grid">
						<button class="action-btn">📝 Generate Code</button>
						<button class="action-btn">🔍 Analyze Project</button>
						<button class="action-btn">🐛 Fix Errors</button>
						<button class="action-btn">⚡ Optimize Code</button>
						<button class="action-btn">🧪 Generate Tests</button>
						<button class="action-btn">📚 Add Documentation</button>
					</div>
				</div>
			</div>
		`;

		this.attachEventListeners();
		this.applyStyles();
	}

	private attachEventListeners(): void {
		const input = this.container.querySelector('#commandInput') as HTMLInputElement;
		const executeBtn = this.container.querySelector('.btn-execute') as HTMLButtonElement;
		const tabs = this.container.querySelectorAll('.tab');

		if (input && executeBtn) {
			input.addEventListener('input', (e) => this.handleInput((e.target as HTMLInputElement).value));
			executeBtn.addEventListener('click', () => this.executeCommand(input.value));
		}

		tabs.forEach(tab => {
			tab.addEventListener('click', (e) => {
				const target = e.target as HTMLElement;
				const tabName = target.getAttribute('data-tab');
				this.switchTab(tabName!);
			});
		});
	}

	private handleInput(value: string): void {
		const suggestionsDiv = this.container.querySelector('#suggestions');
		if (!suggestionsDiv) return;

		if (value.length < 3) {
			suggestionsDiv.innerHTML = '<p>Type at least 3 characters...</p>';
			return;
		}

		suggestionsDiv.innerHTML = `
			<div class="suggestion-item">
				<div class="suggestion-title">Generate Component</div>
				<div class="suggestion-desc">Create a new React component based on your input</div>
				<div class="confidence">Confidence: 95%</div>
			</div>
			<div class="suggestion-item">
				<div class="suggestion-title">Add Function</div>
				<div class="suggestion-desc">Generate a TypeScript function</div>
				<div class="confidence">Confidence: 88%</div>
			</div>
		`;
	}

	private executeCommand(command: string): void {
		console.log('Executing command:', command);
	}

	private switchTab(tabName: string): void {
		const tabs = this.container.querySelectorAll('.tab');
		const contents = this.container.querySelectorAll('.tab-content');

		tabs.forEach(t => t.classList.remove('active'));
		contents.forEach(c => c.classList.remove('active'));

		const activeTab = this.container.querySelector(`[data-tab="${tabName}"]`);
		const activeContent = this.container.querySelector(`#${tabName}`);

		if (activeTab) activeTab.classList.add('active');
		if (activeContent) activeContent.classList.add('active');
	}

	private applyStyles(): void {
		const style = document.createElement('style');
		style.textContent = `
			.smart-command-palette {
				padding: 20px;
				height: 100%;
				overflow-y: auto;
				background: var(--vscode-editor-background);
				color: var(--vscode-editor-foreground);
			}

			.command-header {
				text-align: center;
				margin-bottom: 30px;
			}

			.command-header h1 {
				margin: 0 0 10px 0;
				font-size: 28px;
			}

			.command-input-section {
				display: flex;
				gap: 10px;
				margin-bottom: 30px;
			}

			#commandInput {
				flex: 1;
				padding: 12px;
				font-size: 16px;
				background: var(--vscode-input-background);
				border: 2px solid var(--vscode-input-border);
				color: var(--vscode-input-foreground);
				border-radius: 8px;
			}

			.btn-execute {
				padding: 12px 24px;
				background: var(--vscode-button-background);
				color: var(--vscode-button-foreground);
				border: none;
				border-radius: 8px;
				cursor: pointer;
				font-weight: bold;
			}

			.suggestions-panel, .context-panel, .memory-panel, .quick-actions {
				margin-bottom: 30px;
				padding: 20px;
				background: var(--vscode-input-background);
				border: 1px solid var(--vscode-input-border);
				border-radius: 8px;
			}

			.suggestions-panel h3, .context-panel h3, .memory-panel h3, .quick-actions h3 {
				margin: 0 0 15px 0;
			}

			.suggestion-item {
				padding: 15px;
				margin-bottom: 10px;
				background: var(--vscode-editor-background);
				border: 1px solid var(--vscode-panel-border);
				border-radius: 6px;
				cursor: pointer;
			}

			.suggestion-item:hover {
				border-color: var(--vscode-button-background);
			}

			.suggestion-title {
				font-weight: bold;
				margin-bottom: 5px;
			}

			.confidence {
				color: var(--vscode-descriptionForeground);
				font-size: 12px;
				margin-top: 5px;
			}

			.context-info {
				display: grid;
				gap: 10px;
			}

			.context-item {
				display: flex;
				justify-content: space-between;
				padding: 10px;
				background: var(--vscode-editor-background);
				border-radius: 4px;
			}

			.label {
				font-weight: bold;
			}

			.memory-tabs {
				display: flex;
				gap: 10px;
				margin-bottom: 15px;
			}

			.tab {
				padding: 8px 16px;
				background: var(--vscode-editor-background);
				border: 1px solid var(--vscode-panel-border);
				color: var(--vscode-editor-foreground);
				border-radius: 4px;
				cursor: pointer;
			}

			.tab.active {
				background: var(--vscode-button-background);
				color: var(--vscode-button-foreground);
			}

			.tab-content {
				display: none;
			}

			.tab-content.active {
				display: block;
			}

			.conversation-item, .snippet-item {
				padding: 10px;
				margin-bottom: 10px;
				background: var(--vscode-editor-background);
				border-radius: 4px;
			}

			.conv-prompt {
				font-weight: bold;
				margin-bottom: 5px;
			}

			.action-grid {
				display: grid;
				grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
				gap: 10px;
			}

			.action-btn {
				padding: 15px;
				background: var(--vscode-button-background);
				color: var(--vscode-button-foreground);
				border: none;
				border-radius: 6px;
				cursor: pointer;
				font-size: 14px;
			}

			.action-btn:hover {
				opacity: 0.9;
			}
		`;

		if (!document.head.querySelector('#smart-command-styles')) {
			style.id = 'smart-command-styles';
			document.head.appendChild(style);
		}
	}
}