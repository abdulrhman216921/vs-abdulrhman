import { EditorInput } from 'vs/workbench/common/editor/editorInput';
import { URI } from 'vs/base/common/uri';

export class AIAssistantInput extends EditorInput {
	static readonly ID = 'workbench.input.aiAssistant';

	override get typeId(): string {
		return AIAssistantInput.ID;
	}

	override getName(): string {
		return 'VS Abdulrhman AI Assistant';
	}

	override getResource(): URI {
		return URI.from({ scheme: 'ai', path: '/assistant' });
	}

	override matches(other: EditorInput): boolean {
		return other instanceof AIAssistantInput;
	}
}