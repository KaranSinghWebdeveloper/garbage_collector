'use client'
import React, { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '@/services'
import { getStoredTokens, clearStoredTokens } from '@/lib/api/client'
import type { User } from '@/types'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password?: string) => Promise<User>
  register: (data: { name: string; email: string; phone: string; password: string; role?: string }) => Promise<User>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
  updateUser: (updatedUser: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => authService.getCurrentUser())
  const [isLoading, setIsLoading] = useState(true)

  const refreshUser = async () => {
    const { accessToken } = getStoredTokens()
    const storedUser = authService.getCurrentUser()

    if (!accessToken && !storedUser) {
      setUser(null)
      setIsLoading(false)
      return
    }

    if (storedUser) {
      setUser(storedUser)
    }

    try {
      const currentUser = await authService.me()
      setUser(currentUser)
    } catch {
      if (!storedUser) {
        clearStoredTokens()
        setUser(null)
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    refreshUser()
  }, [])

  const handleLogin = async (email: string, password?: string) => {
    setIsLoading(true)
    try {
      const loggedUser = await authService.login(email, password)
      setUser(loggedUser)
      return loggedUser
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async (data: { name: string; email: string; phone: string; password: string; role?: string }) => {
    setIsLoading(true)
    try {
      const registeredUser = await authService.register(data)
      setUser(registeredUser)
      return registeredUser
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = async () => {
    setIsLoading(true)
    try {
      await authService.logout()
    } finally {
      setUser(null)
      setIsLoading(false)
    }
  }

  const updateUser = (updatedUser: Partial<User>) => {
    setUser(prev => {
      if (!prev) return null
      const merged = { ...prev, ...updatedUser }
      if (typeof window !== 'undefined') {
        localStorage.setItem('demo_user', JSON.stringify(merged))
      }
      return merged
    })
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login: handleLogin,
        register: handleRegister,
        logout: handleLogout,
        refreshUser,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
