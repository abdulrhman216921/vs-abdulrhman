import { Action2 } from 'vs/platform/actions/common/actions';
import { ServicesAccessor } from 'vs/platform/instantiation/common/instantiation';
import { IEditorService } from 'vs/workbench/services/editor/common/editorService';
import { AIAssistantInput } from './aiInput';

export class OpenAIAssistantAction extends Action2 {
	static readonly ID = 'workbench.action.openAIAssistant';

	constructor() {
		super({
			id: OpenAIAssistantAction.ID,
			title: { value: 'VS Abdulrhman AI Assistant', original: 'VS Abdulrhman AI Assistant' },
			category: 'AI',
			f1: true
		});
	}

	async run(accessor: ServicesAccessor): Promise<void> {
		const editorService = accessor.get(IEditorService);
		await editorService.openEditor(new AIAssistantInput());
	}
}