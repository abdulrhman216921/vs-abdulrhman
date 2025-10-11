import { MenuId, MenuRegistry } from 'vs/platform/actions/common/actions';
import { AdminPanelCommands } from '../common/adminPanel';

// Add admin panel to main menu
MenuRegistry.appendMenuItem(MenuId.MenubarViewMenu, {
	group: '4_panels',
	command: {
		id: AdminPanelCommands.OPEN_ADMIN_PANEL,
		title: 'VS Abdulrhman Admin Panel'
	},
	order: 1
});

// Add admin panel to command palette
MenuRegistry.appendMenuItem(MenuId.CommandPalette, {
	command: {
		id: AdminPanelCommands.OPEN_ADMIN_PANEL,
		title: 'Open VS Abdulrhman Admin Panel',
		category: 'Admin'
	}
});