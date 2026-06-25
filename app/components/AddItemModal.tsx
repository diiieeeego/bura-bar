'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { addItem, updateItem } from '../actions'
import type { Category, MenuItem } from '../lib/types'

type Props = {
  categories: Category[]
  editItem: MenuItem | null
  onClose: () => void
}

const inputCls =
  'w-full border border-blue-200 rounded-xl px-4 py-3 text-blue-900 placeholder-blue-300 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400 transition text-base'

const labelCls = 'block text-blue-800 text-sm font-semibold mb-1.5'

export default function AddItemModal({ categories, editItem, onClose }: Props) {
  const isEditing = !!editItem
  const [serverError, setServerError] = useState('')
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setServerError('')
    const formData = new FormData(e.currentTarget)

    startTransition(async () => {
      try {
        if (isEditing) {
          formData.set('itemId', editItem.id)
          await updateItem(formData)
        } else {
          await addItem(formData)
        }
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
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[92dvh] flex flex-col">
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-blue-100 shrink-0">
          <h2 className="text-blue-900 text-lg font-bold">
            {isEditing ? 'Uredi artikl' : 'Novi artikl'}
          </h2>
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

        <div className="overflow-y-auto flex-1">
          <form id="item-form" onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4">
            {serverError && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
                {serverError}
              </div>
            )}

            <div>
              <label className={labelCls}>Kategorija</label>
              <select
                name="categoryId"
                defaultValue={editItem?.category_id ?? ''}
                required
                className={inputCls}
              >
                <option value="">Odaberi kategoriju...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelCls}>Naziv artikla</label>
              <input
                type="text"
                name="name"
                defaultValue={editItem?.name ?? ''}
                placeholder="npr. Srdele na žaru"
                required
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Cijena (€)</label>
                <input
                  type="number"
                  name="price"
                  defaultValue={editItem?.price ?? ''}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  required
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Količina</label>
                <input
                  type="text"
                  name="quantity"
                  defaultValue={editItem?.quantity ?? ''}
                  placeholder="npr. 200g"
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Kratki opis</label>
              <textarea
                name="description"
                defaultValue={editItem?.description ?? ''}
                placeholder="Ukratko opišite artikl..."
                rows={3}
                className={`${inputCls} resize-none`}
              />
            </div>
          </form>
        </div>

        <div className="flex gap-3 px-6 py-4 border-t border-blue-100 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 border border-blue-200 text-blue-700 font-semibold py-3 rounded-xl hover:bg-blue-50 transition-colors"
          >
            Odustani
          </button>
          <button
            type="submit"
            form="item-form"
            disabled={isPending}
            className="flex-1 bg-blue-700 text-white font-semibold py-3 rounded-xl hover:bg-blue-600 transition-colors disabled:opacity-60"
          >
            {isPending ? 'Sprema...' : isEditing ? 'Spremi' : 'Dodaj'}
          </button>
        </div>
      </div>
    </div>
  )
}
