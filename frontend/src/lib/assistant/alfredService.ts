import type { AlfredRequest } from './alfredTypes';

export async function requestAlfredReply(_request: AlfredRequest): Promise<string> {
  // Replace this boundary with the authenticated chat API when it is available.
  // Until then, keep messages unsent rather than inventing an assistant response.
  throw new Error('Alfred is not connected yet. Your message has not been sent.');
}
