import { EditorInput } from 'vs/workbench/common/editor/editorInput';
import { URI } from 'vs/base/common/uri';

export class ThemeCustomizerInput extends EditorInput {
	static readonly ID = 'workbench.input.themeCustomizer';

	override get typeId(): string {
		return ThemeCustomizerInput.ID;
	}

	override getName(): string {
		return 'VS Abdulrhman Theme Customizer';
	}

	override getResource(): URI {
		return URI.from({ scheme: 'theme', path: '/customizer' });
	}

	override matches(other: EditorInput): boolean {
		return other instanceof ThemeCustomizerInput;
	}
}