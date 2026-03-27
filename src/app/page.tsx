'use client'

import { useSyncExternalStore } from 'react'
import { useOSStore } from '@/store/os-store'
import { OSInstaller } from '@/components/os/OSInstaller'
import { LoyalOS } from '@/components/os/LoyalOS'

// Simple hook to check if mounted on client
function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
}

export default function Home() {
  const { isInstalled, phase, resetInstallation } = useOSStore()
  const mounted = useMounted()

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  // Show installer if not installed
  if (!isInstalled || phase === 'install') {
    return <OSInstaller />
  }

  // Show the actual OS with reset button
  return (
    <>
      <LoyalOS />
      {/* Reset button for testing - shows installer again */}
      <button
        onClick={resetInstallation}
        className="fixed bottom-4 right-4 z-[9999] px-4 py-2 bg-red-500/80 hover:bg-red-600 text-white text-sm rounded-lg shadow-lg backdrop-blur-sm transition-colors"
      >
        Reset Installation
      </button>
    </>
  )
}
