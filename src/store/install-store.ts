import { create } from 'zustand'

export type InstallStep = 'welcome' | 'preferences' | 'disk' | 'installing' | 'complete'

export interface DiskInfo {
  id: string
  name: string
  type: 'HDD' | 'SSD' | 'Removable'
  size: string
  available: boolean
}

interface InstallState {
  currentStep: InstallStep
  language: string
  currency: string
  keyboard: string
  selectedDisk: string | null
  disks: DiskInfo[]
  installProgress: number
  installPhase: string
  
  setStep: (step: InstallStep) => void
  nextStep: () => void
  prevStep: () => void
  setLanguage: (lang: string) => void
  setCurrency: (currency: string) => void
  setKeyboard: (keyboard: string) => void
  setSelectedDisk: (diskId: string) => void
  startInstall: () => void
  setInstallProgress: (progress: number, phase?: string) => void
  reset: () => void
}

const STEP_ORDER: InstallStep[] = ['welcome', 'preferences', 'disk', 'installing', 'complete']

const DEFAULT_DISKS: DiskInfo[] = [
  { id: 'disk-1', name: 'Local Disk (C:)', type: 'SSD', size: '256 GB', available: true },
  { id: 'disk-2', name: 'Local Disk (D:)', type: 'HDD', size: '1 TB', available: true },
  { id: 'disk-3', name: 'USB Drive', type: 'Removable', size: '32 GB', available: true },
]

const initialState = {
  currentStep: 'welcome' as InstallStep,
  language: 'en-GB',
  currency: 'USD',
  keyboard: 'en-US',
  selectedDisk: null,
  disks: DEFAULT_DISKS,
  installProgress: 0,
  installPhase: '',
}

export const useInstallStore = create<InstallState>((set, get) => ({
  ...initialState,

  setStep: (step) => set({ currentStep: step }),

  nextStep: () => {
    const { currentStep } = get()
    const currentIndex = STEP_ORDER.indexOf(currentStep)
    if (currentIndex < STEP_ORDER.length - 1) {
      set({ currentStep: STEP_ORDER[currentIndex + 1] })
    }
  },

  prevStep: () => {
    const { currentStep } = get()
    const currentIndex = STEP_ORDER.indexOf(currentStep)
    if (currentIndex > 0) {
      set({ currentStep: STEP_ORDER[currentIndex - 1] })
    }
  },

  setLanguage: (lang) => set({ language: lang }),
  setCurrency: (currency) => set({ currency: currency }),
  setKeyboard: (keyboard) => set({ keyboard: keyboard }),
  setSelectedDisk: (diskId) => set({ selectedDisk: diskId }),

  startInstall: () => set({
    installProgress: 0,
    installPhase: 'Preparing installation...',
  }),

  setInstallProgress: (progress, phase) => set({
    installProgress: progress,
    installPhase: phase || get().installPhase,
  }),

  reset: () => set(initialState),
}))
