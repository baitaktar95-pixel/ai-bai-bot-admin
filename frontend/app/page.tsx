'use client'

import { useEffect, useState } from 'react'
import { useTelegramWebApp } from '@/lib/telegram'
import Dashboard from '@/components/Dashboard'
import Loading from '@/components/Loading'

export default function Home() {
  const { user, loading, error } = useTelegramWebApp()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || loading) {
    return <Loading />
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="bg-white rounded-apple shadow-apple p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Access Denied
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <p className="text-sm text-gray-500">
            This admin panel is only accessible through Telegram WebApp.
          </p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Loading />
  }

  return <Dashboard user={user} />
}
