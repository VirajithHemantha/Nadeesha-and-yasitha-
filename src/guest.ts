import { wedding } from './weddingConfig';

export const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;

/** "Dear" is only a greeting style, so it never becomes part of the display name. */
export function getDisplayName(prefix: string, name: string): string {
  const guest = name.trim().replace(/\s+/g, ' ');
  if (!guest) return '';
  if (prefix === 'Family') return `${guest} and Family`;
  if (!prefix || prefix === 'Dear' || !PREFIXES.some((p) => p === prefix)) return guest;
  return `${prefix} ${guest}`;
}

/** Also encodes characters that chat apps tend to cut off the end of a link. */
const encodeSafe = (value: string) =>
  encodeURIComponent(value).replace(/[!'()*.]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);

/** {baseURL}/{guestName}, plus ?prefix= when the prefix changes the displayed name. */
export function buildInviteLink(baseUrl: string, prefix: string, name: string): string {
  const path = `${baseUrl}/${encodeSafe(name.trim().replace(/\s+/g, ' '))}`;
  return prefix === 'Dear' ? path : `${path}?prefix=${encodeSafe(prefix)}`;
}

export function buildInviteMessage(displayName: string, link: string): string {
  return `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${wedding.groomName} & ${wedding.brideName}`;
}

/** Guest display name for the invitation currently open, or '' for the plain link. */
export function getGuestFromLocation({ pathname, search }: Location): string {
  const params = new URLSearchParams(search);
  let name = pathname.replace(/^\/+|\/+$/g, '');
  try {
    name = decodeURIComponent(name);
  } catch {
    // Malformed % sequence in a hand-edited link: show it as typed.
  }
  return getDisplayName(params.get('prefix') ?? '', name || (params.get('name') ?? ''));
}
