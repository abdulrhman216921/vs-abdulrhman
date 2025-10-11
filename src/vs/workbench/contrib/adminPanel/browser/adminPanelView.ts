import { ViewPane } from 'vs/workbench/browser/parts/views/viewPane';
import { localize } from 'vs/nls';

export class AdminPanelView extends ViewPane {
	constructor(options, contextMenuService, configurationService) {
		super(
			{
				id: 'abdulrhman.adminPanel',
				name: localize('adminPanel', 'Admin Panel'),
				title: 'Abdulrhman Studio - Admin Dashboard',
				order: 100,
			},
			options,
			contextMenuService,
			configurationService
		);
	}

	renderBody(container: HTMLElement): void {
		container.innerHTML = `
      <div style="padding:20px; font-family:sans-serif;">
        <h1>Abdulrhman Studio - Control Center</h1>
        <p>لوحة الأدمن هنا 🔥</p>
        <button id="reloadBtn">🔄 تحديث البيانات</button>
        <hr/>
        <div id="content">
          <p>القسم هذا بيعرض معلومات المستخدمين والإضافات لاحقًا.</p>
        </div>
      </div>
    `;
	}
}
