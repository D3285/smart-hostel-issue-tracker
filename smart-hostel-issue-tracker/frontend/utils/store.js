import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,

  setUser: (user, token) => set({ user, token }),
  clearAuth: () => set({ user: null, token: null }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));

export const useIssueStore = create((set) => ({
  issues: [],
  selectedIssue: null,
  filter: { status: '', category: '', priority: '' },

  setIssues: (issues) => set({ issues }),
  setSelectedIssue: (issue) => set({ selectedIssue: issue }),
  setFilter: (filter) => set({ filter }),
  addIssue: (issue) => set((state) => ({ issues: [issue, ...state.issues] })),
}));

export const useAnnouncementStore = create((set) => ({
  announcements: [],
  
  setAnnouncements: (announcements) => set({ announcements }),
}));
