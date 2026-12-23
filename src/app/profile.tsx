import type { User } from '@supabase/supabase-js';
import { Stack, useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCart } from '@/context/CartContext';
import { supabase } from '../../utils/supabase';

function getInitials(name: string, email: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (email[0] ?? 'U').toUpperCase();
}

export default function ProfileScreen() {
  const router = useRouter();
  const { clearCart } = useCart();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [authRequired, setAuthRequired] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState('');

  const loadProfile = useCallback(
    async (isActive: () => boolean) => {
      setLoading(true);
      setError('');
      setAuthRequired(false);

      if (!supabase) {
        if (isActive()) {
          setUser(null);
          setError('Supabase is not configured. Check your .env file.');
          setLoading(false);
        }
        return;
      }

      try {
        const { data: sessionData, error: sessionError } =
          await supabase.auth.getSession();

        if (!isActive()) return;

        if (sessionError) {
          setUser(null);
          setError(sessionError.message);
          setLoading(false);
          return;
        }

        if (!sessionData.session) {
          setUser(null);
          setLoading(false);
          router.replace('/signup');
          return;
        }

        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (!isActive()) return;

        if (userError || !userData.user) {
          setUser(null);
          setAuthRequired(true);
          setError(userError?.message ?? 'Session is no longer valid.');
          setLoading(false);
          return;
        }

        setUser(userData.user);
        setLoading(false);
      } catch {
        if (isActive()) {
          setUser(null);
          setError('Network error while loading profile.');
          setLoading(false);
        }
      }
    },
    [router]
  );

  useFocusEffect(
    useCallback(() => {
      let active = true;
      void loadProfile(() => active);
      return () => {
        active = false;
      };
    }, [loadProfile])
  );

  const handleSignOut = async () => {
    if (signingOut || !supabase) return;
    setSignOutError('');
    setSigningOut(true);

    try {
      const { error: signOutErr } = await supabase.auth.signOut({
        scope: 'local',
      });

      if (signOutErr) {
        setSignOutError(signOutErr.message);
        return;
      }

      setUser(null);
      clearCart();
      router.replace('/signup');
    } catch {
      setSignOutError('Failed to sign out. Please try again.');
    } finally {
      setSigningOut(false);
    }
  };

  const fullName =
    typeof user?.user_metadata?.full_name === 'string' &&
    user.user_metadata.full_name.trim().length > 0
      ? user.user_metadata.full_name.trim()
      : 'Campus Student';

  const email = user?.email ?? 'No email on file';
  const joinedDate = user?.created_at
    ? new Date(user.created_at).toLocaleDateString()
    : 'Unknown';

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: 'Profile' }} />

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="small" color="#0F766E" />
          <Text style={styles.stateText}>Checking session...</Text>
        </View>
      ) : error ? (
        <View style={styles.centered}>
          <Text style={styles.errorTitle}>Unable to load profile</Text>
          <Text style={styles.errorText}>{error}</Text>

          {authRequired ? (
            <Pressable
              style={styles.primaryButton}
              onPress={() => router.replace('/signup')}
              accessibilityRole="button"
            >
              <Text style={styles.primaryButtonText}>Sign In</Text>
            </Pressable>
          ) : (
            <Pressable
              style={styles.primaryButton}
              onPress={() => void loadProfile(() => true)}
              accessibilityRole="button"
            >
              <Text style={styles.primaryButtonText}>Retry</Text>
            </Pressable>
          )}
        </View>
      ) : user ? (
        <View style={styles.content}>
          <View style={styles.card}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {getInitials(fullName, email)}
              </Text>
            </View>

            <Text style={styles.name}>{fullName}</Text>
            <Text style={styles.email}>{email}</Text>
            <Text style={styles.joined}>Member since {joinedDate}</Text>
          </View>

          {signOutError ? (
            <Text style={styles.errorText} accessibilityRole="alert">
              {signOutError}
            </Text>
          ) : null}

          <Pressable
            style={styles.primaryButton}
            onPress={() => router.replace('/')}
            disabled={signingOut}
            accessibilityRole="button"
          >
            <Text style={styles.primaryButtonText}>Back to Home</Text>
          </Pressable>

          <Pressable
            style={[
              styles.logoutButton,
              signingOut && styles.logoutButtonDisabled,
            ]}
            onPress={handleSignOut}
            disabled={signingOut}
            accessibilityRole="button"
            accessibilityLabel="Sign out"
          >
            {signingOut ? (
              <ActivityIndicator size="small" color="#DC2626" />
            ) : (
              <Text style={styles.logoutButtonText}>Sign Out</Text>
            )}
          </Pressable>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 10,
  },
  stateText: {
    fontSize: 14,
    color: '#64748B',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  errorText: {
    fontSize: 14,
    color: '#DC2626',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
    gap: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#0F766E',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  email: {
    fontSize: 14,
    color: '#475569',
    marginTop: 4,
  },
  joined: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 8,
  },
  primaryButton: {
    backgroundColor: '#0F766E',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  logoutButton: {
    borderWidth: 1,
    borderColor: '#DC2626',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  logoutButtonDisabled: {
    opacity: 0.65,
  },
  logoutButtonText: {
    color: '#DC2626',
    fontSize: 15,
    fontWeight: '700',
  },
});
