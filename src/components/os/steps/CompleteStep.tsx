'use client'

import { motion } from 'framer-motion'
import { useInstallStore } from '@/store/install-store'
import { useOSStore } from '@/store/os-store'
import { Check, Sparkles, ArrowRight, User, Globe, HardDrive } from 'lucide-react'

export function CompleteStep() {
  const { language, selectedDisk, disks } = useInstallStore()
  const { completeInstallation } = useOSStore()
  
  const selectedDiskInfo = disks.find(d => d.id === selectedDisk)

  const handleRestart = () => {
    const user = {
      id: 'user-installed',
      username: 'user',
      password: '',
      displayName: 'User',
      avatar: 'gradient-blue',
    }

    const settings = {
      language,
      region: language.split('-')[1] || 'US',
      keyboardLayout: 'en-US',
      timezone: 'America/New_York',
      computerName: 'LoyalOS-PC',
    }

    completeInstallation(user, settings)
    window.location.reload()
  }

  const getLanguageName = (code: string) => {
    const languages: Record<string, string> = {
      'en-GB': 'English (UK)',
      'en-US': 'English (US)',
      'es-ES': 'Español',
      'fr-FR': 'Français',
      'de-DE': 'Deutsch',
      'zh-CN': '中文 (简体)',
      'ja-JP': '日本語',
    }
    return languages[code] || code
  }

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/20">
      <div className="flex min-h-[500px]">
        {/* Left Panel */}
        <div className="w-[30%] bg-gradient-to-b from-white/5 to-white/10 p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-400/20 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-orange-400/20 rounded-full blur-2xl" />

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg">
                <Check className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-white font-semibold text-lg">LoyalOS</h2>
                <p className="text-white/60 text-xs">Installation Complete</p>
              </div>
            </motion.div>
          </div>

          <div className="relative z-10">
            <p className="text-white/40 text-sm">Ready to go!</p>
            <p className="text-white/60 text-xs mt-2">Your system is now set up</p>
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex-1 p-10 flex flex-col">
          <div className="flex-1 flex flex-col items-center justify-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="mb-8"
            >
              <div className="relative">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 w-20 h-20 bg-green-500/30 rounded-full blur-xl"
                />
                <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30">
                  <Check className="w-10 h-10 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl font-light text-white mb-2 flex items-center gap-2"
            >
              All Done!
              <Sparkles className="w-6 h-6 text-yellow-400" />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white/60 mb-8 text-center"
            >
              LoyalOS has been installed successfully
            </motion.p>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="w-full max-w-sm bg-white/5 rounded-xl p-4 mb-6"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-400/20 flex items-center justify-center">
                    <User className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs">User</p>
                    <p className="text-white text-sm">User</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-400/20 flex items-center justify-center">
                    <Globe className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs">Language</p>
                    <p className="text-white text-sm">{getLanguageName(language)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-400/20 flex items-center justify-center">
                    <HardDrive className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs">Installed on</p>
                    <p className="text-white text-sm">{selectedDiskInfo?.name || 'Not selected'}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center pt-6"
          >
            <button
              onClick={handleRestart}
              className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-400 to-pink-500 text-white rounded-xl font-medium shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 hover:scale-105"
            >
              Restart Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
