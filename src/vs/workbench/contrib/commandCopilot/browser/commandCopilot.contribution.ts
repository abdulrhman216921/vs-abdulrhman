import { Registry } from 'vs/platform/registry/common/platform';
import { registerSingleton } from 'vs/platform/instantiation/common/extensions';
import { ICopilotService } from './copilotService';
import { CopilotService } from './copilotServiceImpl';
import { registerAction2 } from 'vs/platform/actions/common/actions';
import { OpenCommandCopilotAction } from './copilotActions';
import { EditorExtensions } from 'vs/workbench/common/editor';
import { SmartCommandInput } from './smartCommandInput';
import { SmartCommandPalette } from './smartCommandPalette';
import { SyncDescriptor } from 'vs/platform/instantiation/common/descriptors';

registerSingleton(ICopilotService, CopilotService, true);
registerAction2(OpenCommandCopilotAction);

Registry.as(EditorExtensions.EditorPane).registerEditorPane(
	SmartCommandPalette.ID,
	SmartCommandPalette,
	[new SyncDescriptor(SmartCommandInput)]
);