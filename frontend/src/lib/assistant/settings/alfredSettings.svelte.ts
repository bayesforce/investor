import type { IconName } from '@bayesforce/ui';

export type SettingsSection = 'personalization' | 'conversation' | 'usage' | 'mcp' | 'skills' | 'plugins';

export const settingsSections = [
  { value: 'personalization', label: 'Personalization', icon: 'User' },
  { value: 'conversation', label: 'Conversation', icon: 'Sliders' },
  { value: 'usage', label: 'Usage', icon: 'BarChart' },
  { value: 'mcp', label: 'MCP servers', icon: 'Server' },
  { value: 'skills', label: 'Skills', icon: 'BookOpen' },
  { value: 'plugins', label: 'Plugins', icon: 'Grid' }
] satisfies { value: SettingsSection; label: string; icon: IconName }[];

export type ExtensionKind = 'mcp' | 'skills' | 'plugins';
export type AlfredExtension = {
  id: string;
  kind: ExtensionKind;
  name: string;
  description: string;
  content: string;
  enabled: boolean;
};

export class AlfredSettings {
  section = $state<SettingsSection>('personalization');
  researchContext = $state('');
  customInstructions = $state('');
  researchDraft = $state('');
  instructionsDraft = $state('');
  compactMessages = $state(false);
  extensions = $state<AlfredExtension[]>([]);

  get personalizationChanged() {
    return this.researchContext !== this.researchDraft || this.customInstructions !== this.instructionsDraft;
  }

  savePersonalization() {
    this.researchContext = this.researchDraft.trim();
    this.customInstructions = this.instructionsDraft.trim();
    this.resetPersonalization();
  }

  resetPersonalization() {
    this.researchDraft = this.researchContext;
    this.instructionsDraft = this.customInstructions;
  }

  saveExtension(extension: Omit<AlfredExtension, 'id'>, id?: string) {
    const existing = this.extensions.find((item) => item.id === id && item.kind === extension.kind);
    if (existing) Object.assign(existing, extension);
    else this.extensions.push({ ...extension, id: crypto.randomUUID() });
  }

  removeExtension(id: string) { this.extensions = this.extensions.filter((item) => item.id !== id); }
}
