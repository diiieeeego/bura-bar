'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { addCategory } from '../actions'

type Props = {
  onClose: () => void
}

export default function AddCategoryModal({ onClose }: Props) {
  const [name, setName] = useState('')
  const [serverError, setServerError] = useState('')
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setServerError('')

    startTransition(async () => {
      try {
        await addCategory(name)
        router.refresh()
        onClose()
      } catch (err) {
        setServerError(err instanceof Error ? err.message : 'Greška. Pokušajte ponovo.')
      }
    })
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-4 sm:p-6 bg-black/50"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm flex flex-col">
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-blue-100">
          <h2 className="text-blue-900 text-lg font-bold">Nova kategorija</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-blue-400 hover:text-blue-600 transition-colors p-1"
            aria-label="Zatvori"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4">
          {serverError && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
              {serverError}
            </div>
          )}

          <div>
            <label className="block text-blue-800 text-sm font-semibold mb-1.5">
              Naziv kategorije
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="npr. Predjela, Pića, Deserti..."
              required
              autoFocus
              className="w-full border border-blue-200 rounded-xl px-4 py-3 text-blue-900 placeholder-blue-300 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400 transition text-base"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-blue-200 text-blue-700 font-semibold py-3 rounded-xl hover:bg-blue-50 transition-colors"
            >
              Odustani
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 bg-blue-700 text-white font-semibold py-3 rounded-xl hover:bg-blue-600 transition-colors disabled:opacity-60"
            >
              {isPending ? 'Dodaje...' : 'Dodaj'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
