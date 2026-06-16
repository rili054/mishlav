export const useIdValidation = () => {
  const validateIsraeliId = (id) => {
    if (!id) return false
    
    id = id.toString().replace(/\D/g, '')
    
    if (id.length > 9 || id.length < 5) return false
    
    id = id.padStart(9, '0')
    
    let sum = 0
    for (let i = 0; i < 9; i++) {
      let digit = Number(id[i])
      let step = digit * ((i % 2) + 1)
      
      if (step > 9) {
        step = Math.floor(step / 10) + (step % 10)
      }
      
      sum += step
    }
    
    return sum % 10 === 0
  }

  const formatIsraeliId = (id) => {
    if (!id) return ''
    id = id.toString().replace(/\D/g, '')
    return id.padStart(9, '0')
  }

  return { validateIsraeliId, formatIsraeliId }
}
