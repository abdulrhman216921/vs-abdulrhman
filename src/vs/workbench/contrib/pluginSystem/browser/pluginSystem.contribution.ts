import { registerSingleton } from 'vs/platform/instantiation/common/extensions';
import { IPluginService } from './pluginService';
import { PluginService } from './pluginServiceImpl';

registerSingleton(IPluginService, PluginService, true);