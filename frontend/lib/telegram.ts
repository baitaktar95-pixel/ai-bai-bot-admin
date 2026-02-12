import { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

interface TelegramUser {
  id: number
  firstName: string
  lastName?: string
  username?: string
  languageCode?: string
  photoUrl?: string
  isAdmin: boolean
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: any
    }
  }
}

export function useTelegramWebApp() {
  const [user, setUser] = useState<TelegramUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const initTelegram = async () => {
      try {
        // Check if running in Telegram WebApp
        if (typeof window === 'undefined' || !window.Telegram?.WebApp) {
          throw new Error('Not running in Telegram WebApp')
        }

        const tg = window.Telegram.WebApp
        tg.ready()
        tg.expand()

        // Set theme
        tg.setHeaderColor('#ffffff')
        tg.setBackgroundColor('#fafafa')

        // Get initData
        const initData = tg.initData

        if (!initData) {
          throw new Error('No initData available')
        }

        // Verify with backend
        const response = await axios.post(
          `${API_URL}/auth/verify`,
          { initData },
          {
            headers: {
              'Content-Type': 'application/json',
            },
          }
        )

        if (response.data.success) {
          setUser(response.data.user)
        } else {
          throw new Error('Verification failed')
        }
      } catch (err: any) {
        console.error('Telegram WebApp init error:', err)
        setError(err.message || 'Failed to initialize')
      } finally {
        setLoading(false)
      }
    }

    initTelegram()
  }, [])

  return { user, loading, error }
}

// Axios instance with auth
export const apiClient = axios.create({
  baseURL: API_URL,
})

// Add interceptor to include initData in all requests
apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
    const initData = window.Telegram.WebApp.initData
    if (initData) {
      config.headers['x-telegram-init-data'] = initData
    }
  }
  return config
})
