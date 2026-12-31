// Settings for the "Ask about Tarun" chat assistant. The backend is in chat/worker (see chat/README.md).
// The chat button stays hidden until `endpoint` has a value, so this file is safe to merge before the backend exists.
export const CHAT = {
  /** The deployed worker URL, for example https://tarun-portfolio-chat.<your-subdomain>.workers.dev */
  endpoint: '',
  /** Shown to the visitor. The server applies the real limit (MAX_MESSAGES in chat/worker/wrangler.toml). */
  maxMessages: 10,
  suggestions: [
    'What does Tarun build?',
    'Tell me about AgentPulse',
    'What do the monthly plans cost?',
    'How can I hire him?',
  ],
}
