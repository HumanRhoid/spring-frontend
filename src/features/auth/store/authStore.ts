import { create } from 'zustand'

interface AuthState {
  token: string | null
  memberId: number | null
  setToken: (token: string, memberId: number) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  memberId: null,
  setToken: (token, memberId) => set({ token, memberId }),
  logout: () => set({ token: null, memberId: null }),
}))
