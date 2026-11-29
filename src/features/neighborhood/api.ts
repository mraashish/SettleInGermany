import type { Session } from '@supabase/supabase-js';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import { supabase } from '@/services/auth';
import type { Audience, Job, PinType, ReportReason } from './rules';

/** True when this build talks to the database (Neighborhood needs it). */
export const NEIGHBORHOOD_LIVE = !!supabase;

/** One pin as the map sees it. The poster is only ever a masked name. */
export interface Pin {
  id: string;
  type: PinType;
  title: string;
  note: string;
  lat: number;
  lng: number;
  city: string;
  audience: Audience;
  job: Job | null;
  posted_by: string | null;
  is_team: boolean;
  is_mine: boolean;
  confirmations: number;
  confirmed_by_me: boolean;
  created_at: string;
  expires_at: string | null;
}

export interface CommunityProfile {
  user_id: string;
  name_mask: string;
  city: string | null;
  nationality: string | null;
  university_id: string | null;
  university_verified_at: string | null;
  posting_suspended_until: string | null;
}

export interface MyPin {
  id: string;
  type: PinType;
  title: string;
  audience: Audience;
  status: 'live' | 'removed_pending_review' | 'removed' | 'restored';
  removal_reason: string | null;
  expires_at: string | null;
  created_at: string;
}

export interface University { id: string; name: string; city: string }

function db() {
  if (!supabase) throw new Error('not_configured');
  return supabase;
}

/** Turns a database error into a message we can show (the functions raise readable English). */
export function errorText(e: unknown): string {
  return e instanceof Error ? e.message : typeof e === 'object' && e && 'message' in e ? String((e as { message: unknown }).message) : String(e);
}

/** The signed-in session, kept up to date. */
export function useSession(): Session | null {
  const [session, setSession] = useState<Session | null>(null);
  useEffect(() => {
    if (!supabase) return;
    void supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  return session;
}

const keys = {
  pins: (city: string | null) => ['neighborhood', 'pins', city] as const,
  profile: (uid: string | undefined) => ['neighborhood', 'profile', uid] as const,
  mine: (uid: string | undefined) => ['neighborhood', 'mine', uid] as const,
};

/** Pins the caller may see in a city (the database applies audience, hides and blocks). */
export function usePins(city: string | null, uid: string | undefined) {
  return useQuery({
    queryKey: [...keys.pins(city), uid],
    enabled: NEIGHBORHOOD_LIVE,
    staleTime: 1000 * 60 * 5,
    queryFn: async (): Promise<Pin[]> => {
      const { data, error } = await db().rpc('neighborhood_pins', city ? { in_city: city } : {});
      if (error) throw error;
      return (data ?? []) as Pin[];
    },
  });
}

export function useCommunityProfile(uid: string | undefined) {
  return useQuery({
    queryKey: keys.profile(uid),
    enabled: NEIGHBORHOOD_LIVE && !!uid,
    queryFn: async (): Promise<CommunityProfile | null> => {
      const { data, error } = await db().from('community_profiles')
        .select('user_id, name_mask, city, nationality, university_id, university_verified_at, posting_suspended_until')
        .maybeSingle();
      if (error) throw error;
      return data as CommunityProfile | null;
    },
  });
}

export function useMyPins(uid: string | undefined) {
  return useQuery({
    queryKey: keys.mine(uid),
    enabled: NEIGHBORHOOD_LIVE && !!uid,
    queryFn: async (): Promise<MyPin[]> => {
      const { data, error } = await db().from('pins')
        .select('id, type, title, audience, status, removal_reason, expires_at, created_at')
        .eq('user_id', uid!)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return (data ?? []) as MyPin[];
    },
  });
}

export function useUniversities() {
  return useQuery({
    queryKey: ['neighborhood', 'universities'],
    enabled: NEIGHBORHOOD_LIVE,
    staleTime: 1000 * 60 * 60 * 24,
    queryFn: async (): Promise<University[]> => {
      const { data, error } = await db().from('universities').select('id, name, city').order('name');
      if (error) throw error;
      return (data ?? []) as University[];
    },
  });
}

/** Refetch everything Neighborhood shows after a change. */
function useInvalidate() {
  const qc = useQueryClient();
  return () => qc.invalidateQueries({ queryKey: ['neighborhood'] });
}

async function rpc<T = unknown>(name: string, args: Record<string, unknown>): Promise<T> {
  const { data, error } = await db().rpc(name, args);
  if (error) throw new Error(error.message);
  return data as T;
}

/** All Neighborhood writes. Each one refreshes the map afterwards. */
export function useNeighborhoodActions() {
  const invalidate = useInvalidate();
  const run = <A, R>(fn: (a: A) => Promise<R>) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks -- called unconditionally below, always in the same order
    useMutation<R, Error, A>({ mutationFn: fn, onSuccess: () => void invalidate() });

  return {
    saveProfile: run((a: { fullName: string; city: string | null; nationality: string | null; shareNationality: boolean }) =>
      rpc<unknown>('save_community_profile', { full_name: a.fullName, city: a.city, nationality: a.nationality, share_nationality: a.shareNationality })),
    createPin: run((a: { type: PinType; title: string; note: string; lat: number; lng: number; city: string; audience: Audience; job: Job | null }) =>
      rpc<string>('create_pin', { type: a.type, title: a.title, note: a.note, lat: a.lat, lng: a.lng, city: a.city, audience: a.audience, job: a.job })),
    report: run((a: { id: string; reason: ReportReason }) => rpc<'hidden' | 'removed' | 'gone'>('report_pin', { pin: a.id, reason: a.reason })),
    hide: run((id: string) => rpc('hide_pin', { pin: id })),
    block: run((id: string) => rpc('block_poster', { pin: id })),
    unblockAll: run((_: void) => rpc('unblock_all', {})),
    confirm: run((id: string) => rpc('confirm_pin', { pin: id })),
    renew: run((id: string) => rpc('renew_pin', { pin: id })),
    remove: run((id: string) => rpc('delete_pin', { pin: id })),
    sendUniversityCode: run(async (email: string) => {
      const { data, error } = await db().functions.invoke('verify-university', { body: { email } });
      if (error) throw new Error((data as { error?: string } | null)?.error ?? error.message);
      return data as { ok: true; university: string };
    }),
    confirmUniversityCode: run((code: string) => rpc<string | null>('confirm_university_code', { code })),
    forgetUniversity: run((_: void) => rpc('forget_university', {})),
  };
}

/** Called from Me › Privacy › Delete my account. Ignores "not signed in". */
export async function deleteMyNeighborhoodData() {
  if (!supabase) return;
  const { data } = await supabase.auth.getSession();
  if (!data.session) return;
  await supabase.rpc('delete_my_neighborhood_data');
}
