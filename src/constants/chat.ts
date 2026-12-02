export const CHAT_SOCKET_RECONNECT_MS = 3000

export const CHAT_ATTACHMENT_MAX_FILES = 5

export const CHAT_ATTACHMENT_MAX_BYTES = 10 * 1024 * 1024

export const CHAT_ATTACHMENT_ACCEPT = 'image/*,application/pdf'

// A reply that never arrives is shown as an error after this long
export const CHAT_REPLY_TIMEOUT_MS = 60000

// How often a reply that has not started streaming is looked up on the server
export const CHAT_REPLY_POLL_MS = 2000

// Suggested prompts are shown only while a conversation is short
export const CHAT_SUGGESTIONS_MAX_MESSAGES = 6

// A conversation is loaded in pages of this size (the server's maximum is 50), up to this many pages
export const CHAT_HISTORY_PAGE_SIZE = 50

export const CHAT_HISTORY_MAX_PAGES = 10
