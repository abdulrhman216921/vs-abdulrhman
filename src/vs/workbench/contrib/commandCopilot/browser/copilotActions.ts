import { Action2 } from 'vs/platform/actions/common/actions';
import { ServicesAccessor } from 'vs/platform/instantiation/common/instantiation';
import { IEditorService } from 'vs/workbench/services/editor/common/editorService';
import { SmartCommandInput } from './smartCommandInput';

export class OpenCommandCopilotAction extends Action2 {
	static readonly ID = 'workbench.action.openCommandCopilot';

	constructor() {
		super({
			id: OpenCommandCopilotAction.ID,
			title: { value: 'Open Command Copilot', original: 'Open Command Copilot' },
			category: 'AI',
			f1: true
		});
	}

	async run(accessor: ServicesAccessor): Promise<void> {
		const editorService = accessor.get(IEditorService);
		await editorService.openEditor(new SmartCommandInput());
	}
}