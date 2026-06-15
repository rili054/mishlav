/**
 * וולידציה לתעודת זהות ישראלית
 * מבוססת על אלגוריתם ספרת ביקורת
 */
export const useIdValidation = () => {
  const validateIsraeliId = (id) => {
    if (!id) return false
    
    // הסרת רווחים ומקפים
    id = id.toString().replace(/\D/g, '')
    
    // בדיקת אורך - חייב להיות בין 5-9 ספרות
    if (id.length > 9 || id.length < 5) return false
    
    // השלמה ל-9 ספרות עם אפסים מלפנים
    id = id.padStart(9, '0')
    
    // חישוב ספרת ביקורת
    let sum = 0
    for (let i = 0; i < 9; i++) {
      let digit = Number(id[i])
      let step = digit * ((i % 2) + 1)
      
      // אם התוצאה גדולה מ-9, מחברים את הספרות
      if (step > 9) {
        step = Math.floor(step / 10) + (step % 10)
      }
      
      sum += step
    }
    
    // אם הסכום מתחלק ב-10, התעודת זהות תקינה
    return sum % 10 === 0
  }

  const formatIsraeliId = (id) => {
    if (!id) return ''
    id = id.toString().replace(/\D/g, '')
    return id.padStart(9, '0')
  }

  return { validateIsraeliId, formatIsraeliId }
}
