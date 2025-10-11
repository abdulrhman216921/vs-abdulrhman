export const ADMIN_PANEL_ID = 'workbench.contrib.adminPanel';
export const ADMIN_PANEL_TITLE = 'VS Abdulrhman Admin Panel';

export const enum AdminPanelCommands {
	OPEN_ADMIN_PANEL = 'workbench.action.openAdminPanel',
	REFRESH_USERS = 'adminPanel.refreshUsers',
	ADD_USER = 'adminPanel.addUser',
	DELETE_USER = 'adminPanel.deleteUser',
	UPDATE_SETTINGS = 'adminPanel.updateSettings',
	INSTALL_EXTENSION = 'adminPanel.installExtension',
	APPLY_THEME = 'adminPanel.applyTheme',
	CLEAR_LOGS = 'adminPanel.clearLogs'
}

export const enum AdminPanelContextKeys {
	ADMIN_PANEL_ACTIVE = 'adminPanelActive',
	USER_IS_ADMIN = 'userIsAdmin'
}