import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from '../utils/axios';

const getUserId = (user) => user?._id || user?.id || null;

/**
 * Shared TanStack Query hook for notifications.
 * Deduplicates requests across Navbar, Dashboards, and BottomNavs using a single cache key.
 */
export const useNotificationCounts = (user) => {
  const userId = getUserId(user);

  const { data: notifications = [], refetch } = useQuery({
    queryKey: ['notifications', userId],
    queryFn: async () => {
      const res = await axios.get('/notifications');
      return Array.isArray(res.data) ? res.data : [];
    },
    enabled: Boolean(userId),
    staleTime: 30 * 1000,
    refetchInterval: 60 * 1000,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: false
  });

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  return {
    notifications,
    unreadCount,
    hasUnread: unreadCount > 0,
    refetchNotifications: refetch
  };
};

/**
 * Shared TanStack Query hook for active deals indicator in BottomNavs.
 */
export const useUserDealsCount = (user, enabled = true) => {
  const userId = getUserId(user);

  const { data: deals = [] } = useQuery({
    queryKey: ['deals', 'user', userId],
    queryFn: async () => {
      const res = await axios.get('/deals/user');
      return Array.isArray(res.data) ? res.data : [];
    },
    enabled: Boolean(userId && enabled),
    staleTime: 30 * 1000,
    refetchInterval: 60 * 1000,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: false
  });

  const hasActiveDeals = useMemo(
    () => deals.some((d) => d.status === 'in_progress'),
    [deals]
  );

  return { deals, hasActiveDeals };
};

/**
 * Shared TanStack Query hook for accepted/confirmed applications count in CreatorBottomNav.
 */
export const useCreatorApplicationsCount = (user, enabled = true) => {
  const userId = getUserId(user);

  const { data: applications = [] } = useQuery({
    queryKey: ['applications', 'creator', userId],
    queryFn: async () => {
      const res = await axios.get('/applications/creator');
      return Array.isArray(res.data) ? res.data : [];
    },
    enabled: Boolean(userId && enabled),
    staleTime: 30 * 1000,
    refetchInterval: 60 * 1000,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: false
  });

  const applicationsCount = useMemo(
    () => applications.filter((a) => a.status === 'accepted' || a.status === 'confirmed_by_creator').length,
    [applications]
  );

  return { applications, applicationsCount };
};
