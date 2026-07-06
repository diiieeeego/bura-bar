'use server'

import { revalidatePath } from 'next/cache'
import { createClient, createAdminClient } from './lib/supabase-server'

async function requireAuth() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) throw new Error('Neautorizirano')
  // Auth confirmed — use admin client so RLS doesn't block server-side mutations
  return createAdminClient()
}

export async function addCategory(name: string) {
  const supabase = await requireAuth()
  const { data: last } = await supabase
    .from('categories')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)
    .single()
  const nextOrder = (last?.sort_order ?? 0) + 1
  const { error } = await supabase
    .from('categories')
    .insert({ name: name.trim(), sort_order: nextOrder })
  if (error) throw new Error(error.message)
  revalidatePath('/')
}

export async function addItem(formData: FormData) {
  const supabase = await requireAuth()

  const { error } = await supabase.from('items').insert({
    category_id: formData.get('categoryId'),
    name: formData.get('name'),
    price: parseFloat(formData.get('price') as string),
    description: (formData.get('description') as string) || null,
    quantity: (formData.get('quantity') as string) || null,
  })

  if (error) throw new Error(error.message)
  revalidatePath('/')
}

export async function updateItem(formData: FormData) {
  const supabase = await requireAuth()

  const itemId = formData.get('itemId') as string
  const { error } = await supabase
    .from('items')
    .update({
      category_id: formData.get('categoryId'),
      name: formData.get('name'),
      price: parseFloat(formData.get('price') as string),
      description: (formData.get('description') as string) || null,
      quantity: (formData.get('quantity') as string) || null,
    })
    .eq('id', itemId)

  if (error) throw new Error(error.message)
  revalidatePath('/')
}

export async function deleteItem(itemId: string) {
  const supabase = await requireAuth()
  const { error } = await supabase.from('items').delete().eq('id', itemId)
  if (error) throw new Error(error.message)
  revalidatePath('/')
}

export async function deleteCategory(categoryId: string) {
  const supabase = await requireAuth()
  const { error } = await supabase.from('categories').delete().eq('id', categoryId)
  if (error) throw new Error(error.message)
  revalidatePath('/')
}
