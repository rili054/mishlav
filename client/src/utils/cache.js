/**
 * מערכת Cache בזיכרון (In-Memory Cache)
 * מטרה: להפחית קריאות לשרת ולשפר ביצועים
 */

class CacheManager {
  constructor() {
    this.cache = new Map()
    this.timestamps = new Map()
    this.defaultTTL = 5 * 60 * 1000 // 5 דקות
  }

  /**
   * שמירת נתונים ב-cache
   */
  set(key, value, ttl = this.defaultTTL) {
    this.cache.set(key, value)
    this.timestamps.set(key, {
      created: Date.now(),
      ttl
    })
  }

  /**
   * קריאת נתונים מה-cache
   */
  get(key) {
    if (!this.cache.has(key)) return null

    const timestamp = this.timestamps.get(key)
    const now = Date.now()

    // בדיקה אם ה-cache פג תוקף
    if (now - timestamp.created > timestamp.ttl) {
      this.delete(key)
      return null
    }

    return this.cache.get(key)
  }

  /**
   * מחיקת נתונים מה-cache
   */
  delete(key) {
    this.cache.delete(key)
    this.timestamps.delete(key)
  }

  /**
   * ניקוי כל ה-cache
   */
  clear() {
    this.cache.clear()
    this.timestamps.clear()
  }

  /**
   * בדיקה אם יש נתונים תקפים ב-cache
   */
  has(key) {
    return this.get(key) !== null
  }

  /**
   * עדכון נתונים קיימים ב-cache
   */
  update(key, updater) {
    const current = this.get(key)
    if (current) {
      const updated = updater(current)
      const timestamp = this.timestamps.get(key)
      this.set(key, updated, timestamp.ttl)
      return updated
    }
    return null
  }

  /**
   * ניקוי אוטומטי של cache שפג תוקף
   */
  cleanup() {
    const now = Date.now()
    for (const [key, timestamp] of this.timestamps.entries()) {
      if (now - timestamp.created > timestamp.ttl) {
        this.delete(key)
      }
    }
  }
}

// יצירת instance יחיד (Singleton)
const cache = new CacheManager()

// ניקוי אוטומטי כל 10 דקות
setInterval(() => cache.cleanup(), 10 * 60 * 1000)

export default cache
