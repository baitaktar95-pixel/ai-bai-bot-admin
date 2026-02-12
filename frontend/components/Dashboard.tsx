'use client'

import { useEffect, useState } from 'react'
import { apiClient } from '@/lib/telegram'
import StatsCard from './StatsCard'

interface DashboardStats {
  subscribers: {
    total: number
    new: {
      today: number
      week: number
      month: number
    }
    active: {
      today: number
      week: number
      month: number
    }
  }
  posts: {
    total: number
    published: {
      today: number
      week: number
      month: number
    }
  }
  messages: {
    total: number
  }
  summary: {
    date: string
    newSubscribers: number
    activeSubs: number
    postsPublished: number
  }
}

interface User {
  id: number
  firstName: string
  lastName?: string
  username?: string
  isAdmin: boolean
}

export default function Dashboard({ user }: { user: User }) {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      const response = await apiClient.get('/dashboard/stats')
      setStats(response.data)
    } catch (error) {
      console.error('Failed to load stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-primary-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10 backdrop-blur-lg bg-white/90">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
              <p className="text-sm text-gray-500 mt-1">
                Welcome, {user.firstName}
              </p>
            </div>
            <div className="flex items-center space-x-2 bg-primary-50 px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-primary-700">Live</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Today's Summary */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Today's Summary
          </h2>
          <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-apple shadow-apple-lg p-6 text-white">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-white/80 text-sm font-medium mb-1">
                  New Subscribers
                </div>
                <div className="text-3xl font-bold">
                  {stats?.summary.newSubscribers || 0}
                </div>
              </div>
              <div>
                <div className="text-white/80 text-sm font-medium mb-1">
                  Active Users
                </div>
                <div className="text-3xl font-bold">
                  {stats?.summary.activeSubs || 0}
                </div>
              </div>
              <div>
                <div className="text-white/80 text-sm font-medium mb-1">
                  Posts Published
                </div>
                <div className="text-3xl font-bold">
                  {stats?.summary.postsPublished || 0}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <StatsCard
            title="Total Subscribers"
            value={stats?.subscribers.total || 0}
            icon="👥"
            trend={{
              label: 'New this week',
              value: stats?.subscribers.new.week || 0,
            }}
            details={[
              { label: 'New today', value: stats?.subscribers.new.today || 0 },
              { label: 'New this month', value: stats?.subscribers.new.month || 0 },
            ]}
          />

          <StatsCard
            title="Active Users"
            value={stats?.subscribers.active.today || 0}
            icon="⚡"
            trend={{
              label: 'Active this week',
              value: stats?.subscribers.active.week || 0,
            }}
            details={[
              { label: 'Active today', value: stats?.subscribers.active.today || 0 },
              { label: 'Active this month', value: stats?.subscribers.active.month || 0 },
            ]}
          />

          <StatsCard
            title="Published Posts"
            value={stats?.posts.total || 0}
            icon="📝"
            trend={{
              label: 'This week',
              value: stats?.posts.published.week || 0,
            }}
            details={[
              { label: 'Today', value: stats?.posts.published.today || 0 },
              { label: 'This month', value: stats?.posts.published.month || 0 },
            ]}
          />

          <StatsCard
            title="Total Messages"
            value={stats?.messages.total || 0}
            icon="💬"
            trend={{
              label: 'Processed',
              value: stats?.messages.total || 0,
            }}
            details={[
              { label: 'All time', value: stats?.messages.total || 0 },
            ]}
          />
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 mt-12">
          <p>AI_Bai_Bot Admin Panel v1.0</p>
          <p className="mt-1">Powered by Claude AI</p>
        </div>
      </div>
    </div>
  )
}
