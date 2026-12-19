import { requestAlfredReply } from './alfredService';
import type { AlfredChat, AlfredMessage, ThinkingEffort } from './alfredTypes';
import { AlfredSettings } from './settings/alfredSettings.svelte.ts';

export class Alfred {
  isOpen = $state(false);
  view = $state<'chat' | 'history' | 'settings'>('chat');
  chats = $state<AlfredChat[]>([]);
  activeChatId = $state<string | null>(null);
  defaultEffort = $state<ThinkingEffort>('medium');
  enterToSend = $state(true);
  readonly settings = new AlfredSettings();
  private newDraft = $state('');
  private newEffort = $state<ThinkingEffort | null>(null);

  get activeChat() { return this.chats.find((chat) => chat.id === this.activeChatId); }
  get draft() { return this.activeChat?.draft ?? this.newDraft; }
  get effort() { return this.activeChat?.effort ?? this.newEffort ?? this.defaultEffort; }
  get isSending() { return this.activeChat?.messages.some((message) => message.status === 'pending') ?? false; }

  setDraft(value: string) {
    if (this.activeChat) this.activeChat.draft = value;
    else this.newDraft = value;
  }

  setEffort(effort: ThinkingEffort) {
    if (this.activeChat) this.activeChat.effort = effort;
    else this.newEffort = effort;
  }

  newChat() {
    this.activeChatId = null;
    this.view = 'chat';
    this.newDraft = '';
    this.newEffort = null;
  }

  selectChat(id: string) {
    if (!this.chats.some((chat) => chat.id === id)) return;
    this.activeChatId = id;
    this.view = 'chat';
  }

  renameChat(title: string) {
    if (this.activeChat && title.trim()) this.activeChat.title = title.trim().slice(0, 100);
  }

  deleteChat(id: string) {
    this.chats = this.chats.filter((chat) => chat.id !== id);
    if (this.activeChatId === id) this.activeChatId = [...this.chats].sort((a, b) => b.updatedAt - a.updatedAt)[0]?.id ?? null;
  }

  clearHistory() {
    this.chats = [];
    this.activeChatId = null;
  }

  async send() {
    const content = this.draft.trim();
    if (!content || content.length > 12000 || this.isSending) return;
    let chat = this.activeChat;
    if (!chat) {
      const id = crypto.randomUUID();
      this.chats.unshift({ id, title: content.replace(/\s+/g, ' ').slice(0, 64), updatedAt: Date.now(), draft: '', effort: this.effort, messages: [], error: '' });
      this.activeChatId = id;
      this.newDraft = '';
      this.newEffort = null;
      chat = this.activeChat!;
    }
    chat.draft = '';
    const id = crypto.randomUUID();
    chat.messages.push({ id, role: 'user', content, status: 'pending' });
    this.view = 'chat';
    await this.deliver(chat, chat.messages.find((message) => message.id === id)!);
  }

  async retry(id: string) {
    const chat = this.activeChat;
    const message = chat?.messages.find((item) => item.id === id);
    if (!chat || !message || message.status !== 'failed' || this.isSending) return;
    await this.deliver(chat, message);
  }

  private async deliver(chat: AlfredChat, message: AlfredMessage) {
    message.status = 'pending';
    chat.error = '';
    chat.updatedAt = Date.now();
    try {
      const reply = await requestAlfredReply({
        messages: chat.messages.filter((item) => item.status !== 'failed').map(({ role, content }) => ({ role, content })),
        effort: chat.effort,
        personalization: { researchContext: this.settings.researchContext, customInstructions: this.settings.customInstructions },
        skills: this.settings.extensions.filter((item) => item.kind === 'skills' && item.enabled).map(({ name, content }) => ({ name, instructions: content }))
      });
      message.status = 'sent';
      chat.messages.push({ id: crypto.randomUUID(), role: 'assistant', content: reply, status: 'sent' });
    } catch (error) {
      message.status = 'failed';
      chat.error = error instanceof Error ? error.message : 'Alfred could not send your message. Please try again.';
    }
  }
}
