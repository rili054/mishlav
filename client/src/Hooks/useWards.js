import { useEffect } from 'react'
import { useWardContext } from '../Context/WardContext'
import { useToast } from '../Context/ToastContext'

export function useWards() {
  const ctx = useWardContext()
  const { showToast } = useToast()

  useEffect(() => { 
    ctx.fetchWards()
  }, [ctx.fetchWards])

  const add = async (data) => {
    try { return await ctx.addWard(data) }
    catch (err) { showToast('שגיאה בהוספת אשל"א', 'error'); throw err }
  }

  const update = async (id, data) => {
    try { return await ctx.updateWard(id, data) }
    catch { showToast('שגיאה בעדכון אשל"א', 'error') }
  }

  const remove = async (id) => {
    try { await ctx.deleteWard(id) }
    catch { showToast('שגיאה במחיקת אשל"א', 'error') }
  }

  return { wards: ctx.wards, add, update, remove }
}
