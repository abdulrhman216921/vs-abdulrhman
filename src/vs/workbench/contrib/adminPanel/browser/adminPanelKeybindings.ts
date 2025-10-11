import { KeybindingsRegistry } from 'vs/platform/keybinding/common/keybindingsRegistry';
import { KeyMod, KeyCode } from 'vs/base/common/keyCodes';
import { AdminPanelCommands } from '../common/adminPanel';

// Register keybinding for opening admin panel
KeybindingsRegistry.registerKeybindingRule({
	id: AdminPanelCommands.OPEN_ADMIN_PANEL,
	weight: 200,
	when: undefined,
	primary: KeyMod.CtrlCmd | KeyMod.Shift | KeyCode.KeyA
});