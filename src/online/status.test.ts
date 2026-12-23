import { describe, expect, it } from 'vitest';
import { toAuthUser } from '@yezun/konto';
import { accountNote, headerLabel, statusText } from './status.ts';

const user = (email: string, app_metadata: Record<string, unknown>) =>
  toAuthUser({ id: 'u1', email, app_metadata, user_metadata: {}, aud: 'authenticated', created_at: '' })!;

describe('account status texts', () => {
  it('shows the chosen username of a Google account, never its mail address', () => {
    const u = user('max.mustermann@gmail.com', { provider: 'google', username: 'pixelmax', email_verified: true });
    expect(headerLabel(u)).toBe('pixelmax');
    expect(statusText(u)).toBe('Angemeldet als pixelmax');
    expect(accountNote(u)).toMatch(/^Passwort ändern/);
  });
  it('Google account without username: signed in, with a hint', () => {
    const u = user('max.mustermann@gmail.com', { provider: 'google', email_verified: true });
    expect(headerLabel(u)).toBe('Konto');
    expect(statusText(u)).toBe('Angemeldet, noch ohne Benutzernamen');
    expect(accountNote(u)).toMatch(/Benutzernamen/);
  });
  it('unconfirmed account: hint, playing stays possible', () => {
    const u = user('neu@users.yezun-games.invalid', { username: 'neu', email_verified: false });
    expect(headerLabel(u)).toBe('neu');
    expect(accountNote(u)).toMatch(/^Bitte bestätige zuerst deine E-Mail-Adresse.*Spielen kannst du trotzdem/);
  });
  it('nobody signed in', () => {
    expect(headerLabel(null)).toBe('Anmelden');
    expect(statusText(null)).toMatch(/^Gast/);
  });
});
