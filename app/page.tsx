import { createClient } from './lib/supabase-server'
import WaveDivider from './components/WaveDivider'
import MenuClient from './components/MenuClient'
import type { CategoryWithItems } from './lib/types'

export default async function Home() {
  const supabase = await createClient()

  const [
    { data: { user } },
    { data: categories },
    { data: items },
  ] = await Promise.all([
    supabase.auth.getUser(),
    supabase.from('categories').select('*').order('sort_order').order('name'),
    supabase.from('items').select('*').order('created_at'),
  ])

  const isAdmin = !!user

  const categoriesWithItems: CategoryWithItems[] = (categories ?? []).map(
    (cat) => ({
      ...cat,
      items: (items ?? []).filter((item) => item.category_id === cat.id),
    })
  )

  return (
    <>
      <div className="pt-16 bg-blue-800">
        <WaveDivider />
      </div>
      <main className="bg-blue-50 min-h-screen pb-16">
        <MenuClient
          categoriesWithItems={categoriesWithItems}
          categories={categories ?? []}
          isAdmin={isAdmin}
        />
      </main>
    </>
  )
}
