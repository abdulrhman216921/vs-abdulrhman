import { registerSingleton } from 'vs/platform/instantiation/common/extensions';
import { IThemeCustomizerService } from './themeService';
import { ThemeCustomizerService } from './themeServiceImpl';
import { registerAction2 } from 'vs/platform/actions/common/actions';
import { OpenThemeCustomizerAction } from './themeActions';

registerSingleton(IThemeCustomizerService, ThemeCustomizerService, true);
registerAction2(OpenThemeCustomizerAction);