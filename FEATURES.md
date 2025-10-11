# VS Abdulrhman - ميزات IDE الاحترافي

## 🎯 الميزات الرئيسية

### 1. لوحة الإدارة الكاملة (Admin Panel)
- **Dashboard**: إحصائيات شاملة للنظام
- **إدارة المستخدمين**: إضافة، تعديل، حذف المستخدمين
- **الإعدادات**: تخصيص اسم التطبيق والموقع
- **إدارة الإضافات**: تثبيت وإزالة الإضافات
- **إدارة الثيمات**: تطبيق وتخصيص الثيمات
- **مراقبة الأداء**: CPU، Memory، Disk Usage
- **الأمان**: مصادقة ثنائية، وضع آمن
- **السجلات**: عرض وتصدير سجلات النظام

**فتح لوحة الإدارة**: `Ctrl+Shift+A` أو من قائمة View

---

### 2. الذكاء الاصطناعي المحلي (Local AI)
#### نماذج محلية مدعومة:
- **Llama 2 7B** (3.8GB) - محادثة عامة
- **Code Llama 7B** (3.8GB) - برمجة وكود
- **Mistral 7B** (4.1GB) - محادثة متقدمة
- **Phi-3 Mini** (2.3GB) - نموذج خفيف

#### الميزات:
- تشغيل النماذج محلياً بدون إنترنت
- توليد الكود والشرح
- مساعد برمجة ذكي

---

### 3. تكامل API مع جميع الشركات
#### الشركات المدعومة:
- **OpenAI**: GPT-4, GPT-3.5-turbo, GPT-4-turbo
- **Anthropic**: Claude-3 Opus, Sonnet, Haiku
- **Google AI**: Gemini Pro, Gemini Pro Vision
- **Cohere**: Command, Command-Light

#### الاستخدام:
```typescript
// إضافة API Key في لوحة الإدارة > AI Assistant
// اختيار المزود والنموذج
// البدء في الاستخدام
```

---

### 4. تكامل AWS الكامل
#### الخدمات المدعومة:
- **AWS Bedrock**: Claude, Titan, Jurassic
- **AWS SageMaker**: نماذج مخصصة

#### الإعداد:
```
1. افتح لوحة الإدارة > AI Assistant > AWS Integration
2. أدخل Access Key ID
3. أدخل Secret Access Key
4. حدد المنطقة (Region)
5. اضغط Connect AWS
```

---

### 5. تخصيص الثيمات (Theme Customizer)
#### الميزات:
- **إنشاء ثيمات مخصصة**: ألوان كاملة قابلة للتخصيص
- **تخصيص الواجهة**: Sidebar, Activity Bar, Status Bar, Title Bar
- **تخصيص المحرر**: ألوان الكود والخلفية
- **تصدير/استيراد**: مشاركة الثيمات مع الآخرين

#### الثيمات الافتراضية:
- **Abdulrhman Dark**: ثيم داكن احترافي
- **Abdulrhman Light**: ثيم فاتح أنيق

**فتح محرر الثيمات**: Command Palette > "Theme Customizer"

---

## 🚀 كيفية البناء

### متطلبات النظام:
- Node.js 18+
- Python 3.x
- Visual Studio Build Tools (Windows)
- 8GB RAM (موصى به)

### خطوات البناء:
```bash
# 1. تثبيت المكتبات
npm install

# 2. بناء التطبيق
npm run gulp vscode-win32-x64

# 3. إنشاء Installer
npm run gulp vscode-win32-x64-user-setup
```

---

## 📦 الملفات المهمة

### لوحة الإدارة:
- `src/vs/workbench/contrib/adminPanel/browser/adminPanelEditor.ts`
- `src/vs/workbench/contrib/adminPanel/browser/adminPanelService.ts`

### الذكاء الاصطناعي:
- `src/vs/workbench/contrib/aiAssistant/browser/aiService.ts`
- `src/vs/workbench/contrib/aiAssistant/browser/aiServiceImpl.ts`

### تخصيص الثيمات:
- `src/vs/workbench/contrib/themeCustomizer/browser/themeService.ts`
- `src/vs/workbench/contrib/themeCustomizer/browser/themeServiceImpl.ts`

### إعدادات البناء:
- `build/win32/code.iss` - Inno Setup configuration

---

## 🎨 التخصيص

### تغيير اسم التطبيق:
1. افتح `build/win32/code.iss`
2. ابحث عن `AppName=VS Abdulrhman`
3. غير الاسم حسب رغبتك

### تغيير الموقع:
1. افتح لوحة الإدارة
2. اذهب إلى Settings
3. غير Website URL

### إضافة نماذج AI جديدة:
1. افتح `src/vs/workbench/contrib/aiAssistant/browser/aiServiceImpl.ts`
2. أضف النموذج في `getLocalModels()` أو `getAPIProviders()`

---

## 🔧 الاختصارات

| الاختصار | الوظيفة |
|---------|---------|
| `Ctrl+Shift+A` | فتح لوحة الإدارة |
| `F1` | Command Palette |
| `Ctrl+P` | Quick Open |
| `Ctrl+Shift+P` | Show All Commands |

---

## 📝 الترخيص

MIT License - يمكنك استخدام وتعديل الكود بحرية

---

## 🌐 الموقع الرسمي

https://abdulrhman.pro

---

## 💡 نصائح للتطوير

1. **استخدم TypeScript**: جميع الملفات بصيغة `.ts`
2. **اتبع بنية VS Code**: استخدم نفس الأنماط الموجودة
3. **اختبر التغييرات**: استخدم `npm run watch` للتطوير
4. **اقرأ الوثائق**: راجع ملفات VS Code الأصلية

---

## 🎯 الخطوات التالية

- [ ] إضافة المزيد من نماذج AI المحلية
- [ ] تحسين واجهة Theme Customizer
- [ ] إضافة دعم لغات إضافية
- [ ] تحسين الأداء والسرعة
- [ ] إضافة ميزات AWS إضافية

---

**تم بناؤه بواسطة Abdulrhman Studio 🚀**
