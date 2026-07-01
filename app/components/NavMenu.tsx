'use client'

import { useState, useEffect, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../lib/supabase-browser'

export default function NavMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [loginEmail, setLoginEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [, startTransition] = useTransition()
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session)
      setUserEmail(session?.user?.email ?? null)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session)
      setUserEmail(session?.user?.email ?? null)
    })

    return () => subscription.unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: loginEmail,
      password,
    })

    setIsSubmitting(false)

    if (authError) {
      setError('Pogrešan email ili lozinka.')
      return
    }

    setIsOpen(false)
    setPassword('')
    startTransition(() => router.refresh())
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setIsOpen(false)
    startTransition(() => router.refresh())
  }

  const close = () => setIsOpen(false)

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 text-white hover:text-blue-200 transition-colors"
        aria-label="Otvori izbornik"
      >
        <svg
          className="w-7 h-7"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Full-screen slide-in overlay */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 ${
          isOpen ? 'visible' : 'invisible pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={close}
          aria-hidden="true"
        />

        {/* Panel sliding in from right */}
        <div
          className={`absolute inset-0 bg-blue-800 flex flex-col transition-transform duration-300 ease-in-out ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Header row */}
          <div className="flex items-center justify-between px-5 h-16 shrink-0">
            <span className="text-white text-xl font-bold tracking-tight">
              Kaleb Menu
            </span>
            <button
              onClick={close}
              className="text-white hover:text-blue-200 transition-colors p-1"
              aria-label="Zatvori"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 flex flex-col items-center justify-center px-8 pb-16">
            {isLoggedIn ? (
              <div className="w-full max-w-xs flex flex-col items-center gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-3">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <p className="text-blue-200 text-sm">Prijavljeni ste kao</p>
                  <p className="text-white font-semibold mt-0.5 break-all">
                    {userEmail}
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full bg-white text-blue-800 font-semibold py-3 px-6 rounded-xl hover:bg-blue-50 transition-colors"
                >
                  Odjava
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleLogin}
                className="w-full max-w-xs flex flex-col gap-4"
              >
                <div className="text-center mb-2">
                  <h2 className="text-white text-2xl font-bold">Prijava</h2>
                  <p className="text-blue-200 text-sm mt-1">
                    Pristup upravljanju menijem
                  </p>
                </div>

                {error && (
                  <div className="bg-red-500/20 border border-red-400/30 text-red-200 text-sm rounded-xl px-4 py-3 text-center">
                    {error}
                  </div>
                )}

                <div className="flex flex-col gap-3">
                  <input
                    type="email"
                    placeholder="Email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                    autoComplete="email"
                    className="w-full bg-blue-700/60 text-white placeholder-blue-300 border border-blue-600 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-white/40 transition"
                  />
                  <input
                    type="password"
                    placeholder="Lozinka"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                    className="w-full bg-blue-700/60 text-white placeholder-blue-300 border border-blue-600 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-white/40 transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-white text-blue-800 font-semibold py-3 px-6 rounded-xl hover:bg-blue-50 transition-colors disabled:opacity-60 mt-1"
                >
                  {isSubmitting ? 'Prijava...' : 'Prijavi se'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
