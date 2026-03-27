import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type OSPhase = 'install' | 'login' | 'desktop' | 'lock' | 'shutdown'

export interface OSUser {
  id: string
  username: string
  password: string
  displayName: string
  avatar?: string
}

export interface OSSettings {
  language: string
  region: string
  keyboardLayout: string
  timezone: string
  computerName: string
}

export const DEFAULT_USERS: OSUser[] = []

interface OSState {
  // Installation
  isInstalled: boolean

  // Phase
  phase: OSPhase
  bootProgress: number
  isBooting: boolean

  // User
  currentUser: OSUser | null
  users: OSUser[]
  loginError: string | null
  rememberUser: boolean
  savedUsername: string | null

  // Settings
  settings: OSSettings

  // Lock screen
  lockMessage: string | null

  // Actions
  resetInstallation: () => void
  completeInstallation: (user: OSUser, settings: OSSettings) => void
  startBoot: () => void
  completeBoot: () => void
  login: (username: string, password: string) => boolean
  logout: () => void
  lock: (message?: string) => void
  unlock: () => void
  shutdown: () => void
  setRememberUser: (remember: boolean) => void
  setLockMessage: (message: string | null) => void
  updateUserAvatar: (avatar: string) => void
  updateUserInfo: (displayName: string) => void
  changePassword: (currentPassword: string, newPassword: string) => { success: boolean; error?: string }
  updateSettings: (settings: Partial<OSSettings>) => void
}

export const useOSStore = create<OSState>()(
  persist(
    (set, get) => ({
      isInstalled: false,
      phase: 'install',
      bootProgress: 100,
      isBooting: false,
      currentUser: null,
      users: DEFAULT_USERS,
      loginError: null,
      rememberUser: false,
      savedUsername: null,
      settings: {
        language: 'en-US',
        region: 'US',
        keyboardLayout: 'us',
        timezone: 'America/New_York',
        computerName: 'NovaOS-PC',
      },
      lockMessage: null,

      resetInstallation: () => {
        set({
          isInstalled: false,
          phase: 'install',
          currentUser: null,
          users: [],
          loginError: null,
          rememberUser: false,
          savedUsername: null,
          settings: {
            language: 'en-US',
            region: 'US',
            keyboardLayout: 'us',
            timezone: 'America/New_York',
            computerName: 'LoyalOS-PC',
          },
        })
      },

      completeInstallation: (user, settings) => {
        set({
          isInstalled: true,
          users: [user],
          currentUser: user,
          settings: settings,
          phase: 'desktop',
          loginError: null,
        })
      },

      startBoot: () => {
        const { savedUsername, rememberUser, users, currentUser, isInstalled } = get()

        if (!isInstalled) {
          set({ phase: 'install' })
          return
        }

        if (currentUser) {
          set({ phase: 'desktop' })
        } else if (rememberUser && savedUsername) {
          const user = users.find(u => u.username === savedUsername)
          set({
            phase: 'desktop',
            currentUser: user || null,
          })
        } else {
          set({ phase: 'login' })
        }
      },

      completeBoot: () => {
        const { savedUsername, rememberUser, users, currentUser, isInstalled } = get()

        if (!isInstalled) {
          set({ phase: 'install' })
          return
        }

        // If we have a persisted currentUser (with avatar), use it
        if (currentUser) {
          set({
            isBooting: false,
            phase: 'desktop',
          })
          return
        }

        // Otherwise, check for rememberUser with savedUsername
        set({
          isBooting: false,
          phase: rememberUser && savedUsername ? 'desktop' : 'login',
          currentUser: rememberUser && savedUsername
            ? users.find(u => u.username === savedUsername) || null
            : null,
        })
      },

      login: (username, password) => {
        const { users, rememberUser } = get()
        const user = users.find(
          u => u.username.toLowerCase() === username.toLowerCase()
        )

        if (!user) {
          set({ loginError: 'User not found' })
          return false
        }

        // If user has no password set, allow login with any/empty password
        // If user has password, verify it matches
        if (user.password !== '' && user.password !== password) {
          set({ loginError: 'Incorrect password' })
          return false
        }

        set({
          currentUser: user,
          phase: 'desktop',
          loginError: null,
          savedUsername: rememberUser ? user.username : null,
        })
        return true
      },

      logout: () => {
        set({
          currentUser: null,
          phase: 'login',
          loginError: null,
          savedUsername: null,
          rememberUser: false,
        })
      },

      lock: (message) => {
        set({
          phase: 'lock',
          lockMessage: message || null,
          loginError: null,
        })
      },

      unlock: () => {
        set({ phase: 'desktop', lockMessage: null })
      },

      shutdown: () => {
        set({
          phase: 'shutdown',
          currentUser: null,
          bootProgress: 0,
          loginError: null,
          savedUsername: null,
          rememberUser: false,
        })

        // Restart after shutdown animation
        setTimeout(() => {
          const { isInstalled } = get()
          set({ phase: isInstalled ? 'login' : 'install' })
        }, 2000)
      },

      setRememberUser: (remember) => {
        set({ rememberUser: remember })
      },

      setLockMessage: (message) => {
        set({ lockMessage: message })
      },

      updateUserAvatar: (avatar: string) => {
        const { currentUser, users } = get()
        if (!currentUser) return

        const updatedUser = { ...currentUser, avatar }
        const updatedUsers = users.map(u => u.id === currentUser.id ? updatedUser : u)

        set({
          currentUser: updatedUser,
          users: updatedUsers
        })
      },

      updateUserInfo: (displayName: string) => {
        const { currentUser, users } = get()
        if (!currentUser) return

        const updatedUser = { ...currentUser, displayName }
        const updatedUsers = users.map(u => u.id === currentUser.id ? updatedUser : u)

        set({
          currentUser: updatedUser,
          users: updatedUsers
        })
      },

      changePassword: (currentPassword: string, newPassword: string) => {
        const { currentUser, users } = get()
        if (!currentUser) {
          return { success: false, error: 'No user logged in' }
        }

        // If new password is empty, remove the password (allow blank)
        if (newPassword === '') {
          // Verify current password first (if user has one)
          if (currentUser.password !== '' && currentUser.password !== currentPassword) {
            return { success: false, error: 'Current password is incorrect' }
          }

          // Remove password
          const updatedUser = { ...currentUser, password: '' }
          const updatedUsers = users.map(u => u.id === currentUser.id ? updatedUser : u)

          set({
            currentUser: updatedUser,
            users: updatedUsers
          })

          return { success: true }
        }

        // Verify current password
        if (currentUser.password !== currentPassword) {
          return { success: false, error: 'Current password is incorrect' }
        }

        // Validate new password
        if (newPassword.length < 4) {
          return { success: false, error: 'New password must be at least 4 characters' }
        }

        // Update password
        const updatedUser = { ...currentUser, password: newPassword }
        const updatedUsers = users.map(u => u.id === currentUser.id ? updatedUser : u)

        set({
          currentUser: updatedUser,
          users: updatedUsers
        })

        return { success: true }
      },

      updateSettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, ...newSettings }
        }))
      },
    }),
    {
      name: 'loyal-os-storage',
      partialize: (state) => ({
        isInstalled: state.isInstalled,
        rememberUser: state.rememberUser,
        savedUsername: state.savedUsername,
        users: state.users,
        currentUser: state.currentUser,
        settings: state.settings,
      }),
    }
  )
)
