import { registerSingleton } from 'vs/platform/instantiation/common/extensions';
import { IAIService } from './aiService';
import { AIService } from './aiServiceImpl';
import { registerAction2 } from 'vs/platform/actions/common/actions';
import { OpenAIAssistantAction } from './aiActions';

registerSingleton(IAIService, AIService, true);
registerAction2(OpenAIAssistantAction);