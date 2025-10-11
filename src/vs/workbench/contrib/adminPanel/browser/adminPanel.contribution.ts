import { Registry } from 'vs/platform/registry/common/platform';
import { IWorkbenchContributionsRegistry, Extensions as WorkbenchExtensions } from 'vs/workbench/common/contributions';
import { LifecyclePhase } from 'vs/workbench/services/lifecycle/common/lifecycle';
import { AdminPanelContribution } from './adminPanelContribution';
import { registerAction2 } from 'vs/platform/actions/common/actions';
import { OpenAdminPanelAction } from './adminPanelActions';
import { EditorExtensions } from 'vs/workbench/common/editor';
import { AdminPanelInput } from './adminPanelInput';
import { AdminPanelEditor } from './adminPanelEditor';
import { SyncDescriptor } from 'vs/platform/instantiation/common/descriptors';
import { registerSingleton } from 'vs/platform/instantiation/common/extensions';
import { IAdminPanelService } from './adminPanelService';
import { AdminPanelService } from './adminPanelServiceImpl';
import './adminPanelMenus';
import './adminPanelKeybindings';

// Register the admin panel service
registerSingleton(IAdminPanelService, AdminPanelService, true);

// Register the admin panel contribution
Registry.as<IWorkbenchContributionsRegistry>(WorkbenchExtensions.Workbench)
	.registerWorkbenchContribution(AdminPanelContribution, LifecyclePhase.Restored);

// Register admin panel actions
registerAction2(OpenAdminPanelAction);

// Register admin panel editor
Registry.as(EditorExtensions.EditorPane).registerEditorPane(
	AdminPanelEditor.ID,
	AdminPanelEditor,
	[new SyncDescriptor(AdminPanelInput)]
);