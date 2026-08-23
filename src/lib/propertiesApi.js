import { supabase } from './supabaseClient'

const TABLE_NAME = 'properties'

// 自分が登録した物件を新しい順に取得する(RLSにより自分の物件のみ返却される)
export async function fetchProperties() {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

// 物件を新規登録する
export async function createProperty({ userId, name, rent, area, layout }) {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .insert({ user_id: userId, name, rent, area, layout })
    .select()
    .single()

  if (error) throw error
  return data
}

// 物件情報を更新する
export async function updateProperty(propertyId, { name, rent, area, layout }) {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update({ name, rent, area, layout })
    .eq('id', propertyId)
    .select()
    .single()

  if (error) throw error
  return data
}

// 物件を削除する
export async function deleteProperty(propertyId) {
  const { error } = await supabase.from(TABLE_NAME).delete().eq('id', propertyId)

  if (error) throw error
}
