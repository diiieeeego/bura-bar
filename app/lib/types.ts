export type Category = {
  id: string
  name: string
  sort_order: number
  created_at: string
}

export type MenuItem = {
  id: string
  category_id: string
  name: string
  price: number
  description: string | null
  quantity: string | null
  created_at: string
}

export type CategoryWithItems = Category & {
  items: MenuItem[]
}
