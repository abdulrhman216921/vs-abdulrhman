import { Action2 } from 'vs/platform/actions/common/actions';
import { ServicesAccessor } from 'vs/platform/instantiation/common/instantiation';
import { IEditorService } from 'vs/workbench/services/editor/common/editorService';
import { ThemeCustomizerInput } from './themeInput';

export class OpenThemeCustomizerAction extends Action2 {
	static readonly ID = 'workbench.action.openThemeCustomizer';

	constructor() {
		super({
			id: OpenThemeCustomizerAction.ID,
			title: { value: 'VS Abdulrhman Theme Customizer', original: 'VS Abdulrhman Theme Customizer' },
			category: 'Themes',
			f1: true
		});
	}

	async run(accessor: ServicesAccessor): Promise<void> {
		const editorService = accessor.get(IEditorService);
		await editorService.openEditor(new ThemeCustomizerInput());
	}
}