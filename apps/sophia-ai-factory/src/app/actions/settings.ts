'use server';

import { cookies } from 'next/headers';
import { createAuthClient, createServerClient } from '@/lib/db/client';
import { revalidatePath } from 'next/cache';
import { encrypt } from '@/utils/encryption';
import { UserProfileFormValues, userProfileFormSchema } from '@/lib/schemas/settings';
import { UserSettings, EncryptedApiKeys } from '@/types/user';

/**
 * Helper: get authenticated user from JWT cookie (matches middleware auth pattern)
 */
async function getAuthenticatedUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token')?.value;
  if (!token) return null;

  const client = createAuthClient(token);
  const { data: { user }, error } = await client.auth.getUser();
  if (error || !user) return null;
  return user;
}

/**
 * Fetch the current user's profile, including settings and masked API keys
 */
export async function getUserProfile(): Promise<UserProfileFormValues> {
  const user = await getAuthenticatedUser();

  if (!user) {
    throw new Error('Unauthorized');
  }

  const db = createServerClient();
  const { data, error: profileError } = await db
    .from('user_profiles')
    .select('*')
    .eq('user_id', user.id)
    .single();

  if (profileError || !data) {
    // If profile doesn't exist yet (race condition with trigger), return default
    return {
      fullName: user.full_name || '',
      email: user.email || '',
      settings: {
        theme: 'system',
        notifications: {
          email: { marketing: false, security: true, updates: true },
          telegram: { enabled: false },
        },
      },
      apiKeys: { openai: '', anthropic: '', elevenlabs: '' },
    };
  }

  const profile = data as Record<string, unknown>;

  // Decrypt keys only to check existence/mask them (NEVER send full keys to client)
  const apiKeys = (profile.api_keys as unknown as EncryptedApiKeys) || {};
  const maskedKeys = {
    openai: apiKeys.openai ? '********' : '',
    anthropic: apiKeys.anthropic ? '********' : '',
    elevenlabs: apiKeys.elevenlabs ? '********' : '',
    heygen: apiKeys.heygen ? '********' : '',
    muapi: apiKeys.muapi ? '********' : '',
  };

  const currentSettings = (profile.settings as unknown as UserSettings) || {};

  // Ensure theme is one of the valid values
  const theme = (currentSettings.theme === 'light' || currentSettings.theme === 'dark' || currentSettings.theme === 'system')
    ? currentSettings.theme
    : 'system';

  return {
    fullName: user.full_name || '',
    email: user.email || '',
    settings: {
      theme: theme,
      notifications: {
        email: {
          marketing: currentSettings.notifications?.email?.marketing ?? false,
          security: currentSettings.notifications?.email?.security ?? true,
          updates: currentSettings.notifications?.email?.updates ?? true,
        },
        telegram: {
          enabled: currentSettings.notifications?.telegram?.enabled ?? false,
        },
      },
    },
    apiKeys: maskedKeys,
  };
}

/**
 * Update user profile settings and API keys
 */
export async function updateUserProfile(data: UserProfileFormValues) {
  const result = userProfileFormSchema.safeParse(data);

  if (!result.success) {
    return { error: 'Invalid form data', details: result.error.flatten() };
  }

  const { settings, apiKeys, fullName } = result.data;

  const user = await getAuthenticatedUser();

  if (!user) {
    return { error: 'Unauthorized' };
  }

  const db = createServerClient();

  try {
    // 1. Update Full Name in users table AND sync with Supabase Auth
    if (fullName && fullName !== user.full_name) {
      await db.from('users').update({ full_name: fullName }).eq('id', user.id);

      // Sync identity with Supabase Auth to avoid mismatch when using auth.getUser()
      const cookieStore = await cookies();
      const token = cookieStore.get('auth-token')?.value;
      if (token) {
        const authClient = createAuthClient(token);
        await authClient.auth.updateUser({ data: { full_name: fullName } });
      }
    }

    // 2. Handle API Keys Encryption
    // Only update keys that are not masked ('********') or empty.
    // Empty string = user explicitly cleared the key.

    // First fetch existing keys to merge
    const { data: currentData } = await db
      .from('user_profiles')
      .select('api_keys')
      .eq('user_id', user.id)
      .single();

    const currentProfile = currentData as { api_keys: unknown } | null;
    const currentKeys = (currentProfile?.api_keys as EncryptedApiKeys) || {};
    const newEncryptedKeys: EncryptedApiKeys = { ...currentKeys };

    // Process each key type
    if (apiKeys.openai && apiKeys.openai !== '********') {
      newEncryptedKeys.openai = encrypt(apiKeys.openai);
    } else if (apiKeys.openai === '') {
      delete newEncryptedKeys.openai;
    }

    if (apiKeys.anthropic && apiKeys.anthropic !== '********') {
      newEncryptedKeys.anthropic = encrypt(apiKeys.anthropic);
    } else if (apiKeys.anthropic === '') {
      delete newEncryptedKeys.anthropic;
    }

    if (apiKeys.elevenlabs && apiKeys.elevenlabs !== '********') {
      newEncryptedKeys.elevenlabs = encrypt(apiKeys.elevenlabs);
    } else if (apiKeys.elevenlabs === '') {
       delete newEncryptedKeys.elevenlabs;
    }

    if (apiKeys.heygen && apiKeys.heygen !== '********') {
      newEncryptedKeys.heygen = encrypt(apiKeys.heygen);
    } else if (apiKeys.heygen === '') {
       delete newEncryptedKeys.heygen;
    }

    if (apiKeys.muapi && apiKeys.muapi !== '********') {
      newEncryptedKeys.muapi = encrypt(apiKeys.muapi);
    } else if (apiKeys.muapi === '') {
       delete newEncryptedKeys.muapi;
    }

    // 3. Update Profile Table
    const { error: updateError } = await db
      .from('user_profiles')
      .update({
        settings: settings,
        api_keys: newEncryptedKeys,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', user.id);

    if (updateError) throw updateError;

    revalidatePath('/dashboard/settings');
    return { success: true };

  } catch (error) {
    console.error('Error updating profile:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return { error: `Failed to update profile: ${message}` };
  }
}
