'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInstallStore, InstallStep } from '@/store/install-store'
import { BootScreen } from './steps/BootScreen'
import { WelcomeStep } from './steps/WelcomeStep'
import { PreferencesStep } from './steps/PreferencesStep'
import { DiskStep } from './steps/DiskStep'
import { InstallingStep } from './steps/InstallingStep'
import { CompleteStep } from './steps/CompleteStep'

const STEP_COMPONENTS: Record<InstallStep, React.FC> = {
  welcome: WelcomeStep,
  preferences: PreferencesStep,
  disk: DiskStep,
  installing: InstallingStep,
  complete: CompleteStep,
}

export function OSInstaller() {
  const [showBoot, setShowBoot] = useState(true)
  const currentStep = useInstallStore((state) => state.currentStep)
  const CurrentComponent = STEP_COMPONENTS[currentStep]

  const handleBootComplete = useCallback(() => {
    setShowBoot(false)
  }, [])

  if (showBoot) {
    return <BootScreen onComplete={handleBootComplete} />
  }

  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-500 to-orange-400" />
      
      {/* Floating orbs for visual depth */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-400/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Main container */}
      <div className="relative h-full flex items-center justify-center p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="w-full max-w-4xl"
          >
            <CurrentComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
