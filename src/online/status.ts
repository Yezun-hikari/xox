import type { AuthUser } from '@yezun/konto';

// Texts for the account status. Playing needs no usable account (guests play too): missing steps are only a hint.

/** Header entry: the username, or what a click leads to. */
export const headerLabel = (u: AuthUser | null): string => (!u || u.isGuest ? 'Anmelden' : u.username ?? 'Konto');

export function statusText(u: AuthUser | null): string {
  if (!u) return 'Gast (noch nicht online gespielt)';
  if (u.isGuest) return 'Gast';
  return u.username ? `Angemeldet als ${u.username}` : 'Angemeldet, noch ohne Benutzernamen';
}

/** Note next to the link to the account page (signed-in accounts). */
export function accountNote(u: AuthUser): string {
  if (u.status === 'unverified') return 'Bitte bestätige zuerst deine E-Mail-Adresse auf der Konto-Seite. Spielen kannst du trotzdem.';
  if (u.needsUsername) return 'Bitte wähle noch einen Benutzernamen auf der Konto-Seite. Spielen kannst du trotzdem.';
  return 'Passwort ändern, Wiederherstellungs-E-Mail, Abmelden und Konto löschen: auf der Konto-Seite von yezun.de.';
}
