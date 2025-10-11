export class AIIntegration {
	static renderAISection(): string {
		return `
			<div id="ai" class="admin-section">
				<h2>AI Assistant Management</h2>
				<div class="ai-controls">
					<h3>Local Models</h3>
					<div class="model-list">
						<div class="model-item">
							<span>Llama 2 7B (3.8GB)</span>
							<button class="btn-primary">Load</button>
						</div>
						<div class="model-item">
							<span>Code Llama 7B (3.8GB)</span>
							<button class="btn-primary">Load</button>
						</div>
						<div class="model-item">
							<span>Mistral 7B (4.1GB)</span>
							<button class="btn-primary">Load</button>
						</div>
					</div>
					<h3>API Providers</h3>
					<div class="api-providers">
						<div class="provider-item">
							<span>OpenAI (GPT-4, GPT-3.5)</span>
							<input type="password" placeholder="API Key" />
							<button class="btn-secondary">Connect</button>
						</div>
						<div class="provider-item">
							<span>Anthropic (Claude)</span>
							<input type="password" placeholder="API Key" />
							<button class="btn-secondary">Connect</button>
						</div>
						<div class="provider-item">
							<span>Google AI (Gemini)</span>
							<input type="password" placeholder="API Key" />
							<button class="btn-secondary">Connect</button>
						</div>
						<div class="provider-item">
							<span>Cohere</span>
							<input type="password" placeholder="API Key" />
							<button class="btn-secondary">Connect</button>
						</div>
					</div>
					<h3>AWS Integration</h3>
					<div class="aws-config">
						<input type="text" placeholder="Access Key ID" />
						<input type="password" placeholder="Secret Access Key" />
						<input type="text" placeholder="Region" value="us-east-1" />
						<select>
							<option value="bedrock">AWS Bedrock</option>
							<option value="sagemaker">AWS SageMaker</option>
						</select>
						<button class="btn-primary">Connect AWS</button>
					</div>
				</div>
			</div>
		`;
	}

	static getStyles(): string {
		return `
			.ai-controls h3 {
				margin: 20px 0 10px 0;
				color: var(--vscode-editor-foreground);
			}

			.model-list, .api-providers, .aws-config {
				margin-bottom: 20px;
			}

			.model-item, .provider-item {
				display: flex;
				align-items: center;
				gap: 10px;
				padding: 10px;
				background: var(--vscode-input-background);
				border: 1px solid var(--vscode-input-border);
				border-radius: 4px;
				margin-bottom: 10px;
			}

			.model-item span, .provider-item span {
				flex: 1;
			}

			.aws-config {
				display: flex;
				flex-direction: column;
				gap: 10px;
			}

			.aws-config input, .aws-config select {
				padding: 8px;
				background: var(--vscode-input-background);
				border: 1px solid var(--vscode-input-border);
				color: var(--vscode-input-foreground);
				border-radius: 4px;
			}
		`;
	}
}