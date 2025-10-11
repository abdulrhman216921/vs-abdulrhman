import { EditorInput } from 'vs/workbench/common/editor/editorInput';
import { URI } from 'vs/base/common/uri';

export class AdminPanelInput extends EditorInput {
	static readonly ID = 'workbench.input.adminPanel';

	override get typeId(): string {
		return AdminPanelInput.ID;
	}

	override getName(): string {
		return 'VS Abdulrhman Admin Panel';
	}

	override getResource(): URI {
		return URI.from({ scheme: 'adminpanel', path: '/admin' });
	}

	override matches(other: EditorInput): boolean {
		return other instanceof AdminPanelInput;
	}
}