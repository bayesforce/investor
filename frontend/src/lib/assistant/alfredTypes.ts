export const thinkingEfforts = [
  { value: 'low', label: 'Low', description: 'A lighter reasoning effort.' },
  { value: 'medium', label: 'Medium', description: 'A balanced reasoning effort.' },
  { value: 'high', label: 'High', description: 'A more thorough reasoning effort.' }
] as const;

export type ThinkingEffort = (typeof thinkingEfforts)[number]['value'];
export type AlfredMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  status: 'pending' | 'sent' | 'failed';
};
export type AlfredChat = {
  id: string;
  title: string;
  updatedAt: number;
  draft: string;
  effort: ThinkingEffort;
  messages: AlfredMessage[];
  error: string;
};

export type AlfredRequest = {
  messages: Pick<AlfredMessage, 'role' | 'content'>[];
  effort: ThinkingEffort;
  personalization: { researchContext: string; customInstructions: string };
  skills: { name: string; instructions: string }[];
};
