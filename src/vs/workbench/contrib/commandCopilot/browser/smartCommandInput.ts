import { EditorInput } from 'vs/workbench/common/editor/editorInput';
import { URI } from 'vs/base/common/uri';

export class SmartCommandInput extends EditorInput {
	static readonly ID = 'workbench.input.smartCommand';

	override get typeId(): string {
		return SmartCommandInput.ID;
	}

	override getName(): string {
		return 'Command Copilot';
	}

	override getResource(): URI {
		return URI.from({ scheme: 'copilot', path: '/command' });
	}

	override matches(other: EditorInput): boolean {
		return other instanceof SmartCommandInput;
	}
}