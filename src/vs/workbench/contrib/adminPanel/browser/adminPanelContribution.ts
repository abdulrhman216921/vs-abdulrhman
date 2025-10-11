import { Disposable } from 'vs/base/common/lifecycle';
import { IWorkbenchContribution } from 'vs/workbench/common/contributions';
import { ICommandService } from 'vs/platform/commands/common/commands';
import { INotificationService } from 'vs/platform/notification/common/notification';

export class AdminPanelContribution extends Disposable implements IWorkbenchContribution {

	constructor(
		@ICommandService private readonly commandService: ICommandService,
		@INotificationService private readonly notificationService: INotificationService
	) {
		super();
		this.initializeAdminPanel();
	}

	private initializeAdminPanel(): void {
		// Initialize admin panel services
		this.notificationService.info('VS Abdulrhman Admin Panel initialized');
	}
}