import { useEffect } from 'react'
import { useWardContext } from '../Context/WardContext'
import { useToast } from '../Context/ToastContext'

export function useWards() {
  const ctx = useWardContext()
  const { showToast } = useToast()

  useEffect(() => { ctx.fetchWards() }, [])

  const add = async (data) => {
    try { return await ctx.addWard(data) }
    catch { showToast('שגיאה בהוספת אשל"ת', 'error') }
  }

  const update = async (id, data) => {
    try { return await ctx.updateWard(id, data) }
    catch { showToast('שגיאה בעדכון אשל"ת', 'error') }
  }

  const remove = async (id) => {
    try { await ctx.deleteWard(id) }
    catch { showToast('שגיאה במחיקת אשל"ת', 'error') }
  }

  return { wards: ctx.wards, add, update, remove }
}
