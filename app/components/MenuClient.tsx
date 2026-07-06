'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { deleteItem, deleteCategory } from '../actions'
import type { Category, CategoryWithItems, MenuItem } from '../lib/types'
import AddItemModal from './AddItemModal'
import AddCategoryModal from './AddCategoryModal'

type Props = {
  categoriesWithItems: CategoryWithItems[]
  categories: Category[]
  isAdmin: boolean
}

export default function MenuClient({
  categoriesWithItems,
  categories,
  isAdmin,
}: Props) {
  const [showItemModal, setShowItemModal] = useState(false)
  const [showCategoryModal, setShowCategoryModal] = useState(false)
  const [editItem, setEditItem] = useState<MenuItem | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [deletingCategoryId, setDeletingCategoryId] = useState<string | null>(null)
  const [, startTransition] = useTransition()
  const router = useRouter()

  const openAdd = () => {
    setEditItem(null)
    setShowItemModal(true)
  }

  const openEdit = (item: MenuItem) => {
    setEditItem(item)
    setShowItemModal(true)
  }

  const handleDelete = (item: MenuItem) => {
    if (!confirm(`Obriši "${item.name}"?`)) return
    setDeletingId(item.id)
    startTransition(async () => {
      await deleteItem(item.id)
      router.refresh()
      setDeletingId(null)
    })
  }

  const handleDeleteCategory = (category: CategoryWithItems) => {
    const msg = category.items.length > 0
      ? `Obriši kategoriju "${category.name}" i svih ${category.items.length} artikala u njoj?`
      : `Obriši kategoriju "${category.name}"?`
    if (!confirm(msg)) return
    setDeletingCategoryId(category.id)
    startTransition(async () => {
      await deleteCategory(category.id)
      router.refresh()
      setDeletingCategoryId(null)
    })
  }

  const visibleCategories = isAdmin
    ? categoriesWithItems
    : categoriesWithItems.filter((c) => c.items.length > 0)

  return (
    <div className="px-4 py-6 max-w-2xl mx-auto">
      {/* Admin top bar */}
      {isAdmin && (
        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          <button
            onClick={openAdd}
            className="flex items-center gap-2 bg-blue-700 text-white font-semibold py-3 px-6 rounded-full shadow-md hover:bg-blue-600 active:scale-95 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Dodaj artikl
          </button>
          <button
            onClick={() => setShowCategoryModal(true)}
            className="flex items-center gap-2 bg-white text-blue-700 font-semibold py-3 px-6 rounded-full shadow-md border border-blue-200 hover:bg-blue-50 active:scale-95 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Nova kategorija
          </button>
        </div>
      )}

      {visibleCategories.length === 0 ? (
        <div className="text-center py-20 text-blue-400">
          <svg
            className="w-16 h-16 mx-auto mb-4 text-blue-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
          <p className="text-lg font-medium">
            {isAdmin ? 'Meni je prazan — dodajte prve artikle' : 'Meni još nije dostupan'}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-10">
          {visibleCategories.map((category) => (
            <section key={category.id} className={deletingCategoryId === category.id ? 'opacity-40 pointer-events-none' : ''}>
              <div className="flex items-center justify-between border-b-2 border-blue-200 pb-2 mb-4">
                <h2 className="text-blue-900 text-xl font-bold uppercase tracking-wider">
                  {category.name}
                </h2>
                {isAdmin && (
                  <button
                    onClick={() => handleDeleteCategory(category)}
                    disabled={deletingCategoryId === category.id}
                    className="text-red-400 hover:text-red-600 text-sm font-medium transition-colors disabled:opacity-40 ml-3 shrink-0"
                  >
                    Obriši kategoriju
                  </button>
                )}
              </div>
              <div className="flex flex-col gap-3">
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    className={`bg-white rounded-2xl border border-blue-100 shadow-sm p-4 transition-opacity ${
                      deletingId === item.id ? 'opacity-40' : 'opacity-100'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      {/* Left: name, quantity, description */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <h3 className="text-blue-900 font-bold text-lg leading-tight">
                            {item.name}
                          </h3>
                          {item.quantity && (
                            <span className="text-blue-500 text-sm font-medium whitespace-nowrap">
                              {item.quantity}
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="text-blue-500 text-sm mt-1 leading-relaxed line-clamp-2">
                            {item.description}
                          </p>
                        )}
                      </div>

                      {/* Right: price + admin actions */}
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className="text-blue-700 font-bold text-lg whitespace-nowrap">
                          {item.price.toFixed(2)} €
                        </span>
                        {isAdmin && (
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => openEdit(item)}
                              className="text-blue-500 hover:text-blue-700 text-sm font-medium transition-colors"
                            >
                              Uredi
                            </button>
                            <button
                              onClick={() => handleDelete(item)}
                              disabled={deletingId === item.id}
                              className="text-red-400 hover:text-red-600 text-sm font-medium transition-colors disabled:opacity-40"
                            >
                              Obriši
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {showItemModal && (
        <AddItemModal
          categories={categories}
          editItem={editItem}
          onClose={() => setShowItemModal(false)}
        />
      )}

      {showCategoryModal && (
        <AddCategoryModal onClose={() => setShowCategoryModal(false)} />
      )}
    </div>
  )
}
