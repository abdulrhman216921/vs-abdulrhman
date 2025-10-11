import { Action2, registerAction2 } from 'vs/platform/actions/common/actions';
import { ServicesAccessor } from 'vs/platform/instantiation/common/instantiation';
import { IEditorService } from 'vs/workbench/services/editor/common/editorService';
import { AdminPanelInput } from './adminPanelInput';

export class OpenAdminPanelAction extends Action2 {
	static readonly ID = 'workbench.action.openAdminPanel';

	constructor() {
		super({
			id: OpenAdminPanelAction.ID,
			title: { value: 'VS Abdulrhman Admin Panel', original: 'VS Abdulrhman Admin Panel' },
			category: 'Admin',
			f1: true
		});
	}

	async run(accessor: ServicesAccessor): Promise<void> {
		const editorService = accessor.get(IEditorService);
		await editorService.openEditor(new AdminPanelInput());
	}
}