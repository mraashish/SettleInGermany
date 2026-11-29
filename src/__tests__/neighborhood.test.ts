import { describe, expect, it } from '@jest/globals';

import { cityCentre, GERMANY } from '@/features/neighborhood/cityCentres';
import {
  applyUrl, availableAudiences, daysLeft, effectiveAudience, hasContactDetails, maskName, minimumWage, validateDraft,
} from '@/features/neighborhood/rules';

describe('Neighborhood: masked names', () => {
  it('shows the first two letters and always five stars', () => {
    expect(maskName('rameshor')).toBe('ra*****');
    expect(maskName('Sita Sharma')).toBe('Si*****');
    expect(maskName('Al')).toBe('Al*****');
    expect(maskName('  ')).toBeNull();
    expect(maskName(null)).toBeNull();
  });
});

describe('Neighborhood: posting rules', () => {
  const base = { type: 'shop' as const, title: 'Himalaya Store', note: 'Nepali spices', audience: 'anyone' as const };

  it('accepts a normal shop pin', () => {
    expect(validateDraft(base)).toEqual([]);
  });

  it('rejects contact details outside job applications', () => {
    expect(hasContactDetails('call 0176 12345678')).toBe(true);
    expect(hasContactDetails('mail ram@example.com')).toBe(true);
    expect(hasContactDetails('see www.example.com')).toBe(true);
    expect(hasContactDetails('Open 9 to 18, closed Sunday')).toBe(false);
    expect(validateDraft({ ...base, note: 'WhatsApp +49 176 1234567' })).toContain('contact');
  });

  it('checks title length', () => {
    expect(validateDraft({ ...base, title: 'ab' })).toContain('title');
  });

  it('uses the minimum wage for the date', () => {
    expect(minimumWage(new Date('2026-11-29'))).toBe(13.9);
    expect(minimumWage(new Date('2027-01-01'))).toBe(14.6);
  });

  it('blocks jobs below the minimum wage, except compulsory internships', () => {
    const job = { kind: 'minijob' as const, pay: 12, hours: 10, apply: 'jobs@example.com', german: 'none' as const, english_ok: true, tags: [] };
    const on = new Date('2027-02-01');
    expect(validateDraft({ ...base, type: 'job', job }, on)).toContain('minimumWage');
    expect(validateDraft({ ...base, type: 'job', job: { ...job, pay: 14.6 } }, on)).toEqual([]);
    expect(validateDraft({ ...base, type: 'job', job: { ...job, kind: 'internship', compulsory_internship: true, pay: 5 } }, on)).toEqual([]);
    expect(validateDraft({ ...base, type: 'job', job: { ...job, pay: 15, hours: 60 } }, on)).toContain('hours');
    expect(validateDraft({ ...base, type: 'job', job: { ...job, pay: 15, apply: ' ' } }, on)).toContain('apply');
  });
});

describe('Neighborhood: audiences', () => {
  const full = { nationality: 'NEPAL', university_id: 'uni-leipzig', city: 'leipzig' };
  it('jobs are always public', () => {
    expect(availableAudiences('job', full)).toEqual(['anyone']);
    expect(effectiveAudience('job', 'nation')).toBe('anyone');
    expect(effectiveAudience('shop', 'nation')).toBe('nation');
  });
  it('offers only audiences the poster belongs to', () => {
    expect(availableAudiences('shop', full)).toEqual(['anyone', 'city', 'nation', 'university']);
    expect(availableAudiences('shop', { nationality: null, university_id: null, city: 'leipzig' })).toEqual(['anyone', 'city']);
    expect(availableAudiences('shop', null)).toEqual(['anyone']);
  });
});

describe('Neighborhood: helpers', () => {
  it('turns "how to apply" into a link', () => {
    expect(applyUrl('https://example.com/job')).toBe('https://example.com/job');
    expect(applyUrl('www.example.com')).toBe('https://www.example.com');
    expect(applyUrl('jobs@example.com')).toBe('mailto:jobs@example.com');
    expect(applyUrl('+49 176 1234 5678')).toBe('tel:+4917612345678');
    expect(applyUrl('ask in the shop')).toBeNull();
  });
  it('opens the map on the user’s city, or on Germany', () => {
    expect(cityCentre('leipzig')).toEqual({ lat: 51.3397, lng: 12.3731, zoom: 12 });
    expect(cityCentre(null)).toBe(GERMANY);
    expect(cityCentre('atlantis')).toBe(GERMANY);
  });
  it('counts days until a pin expires', () => {
    const now = new Date('2027-01-01T00:00:00Z');
    expect(daysLeft('2027-01-31T00:00:00Z', now)).toBe(30);
    expect(daysLeft(null, now)).toBeNull();
  });
});
