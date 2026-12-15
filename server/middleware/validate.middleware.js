const validate = (rules) => (req, res, next) => {
  for (const [field, rule] of Object.entries(rules)) {
    const val = req.body[field]
    if (rule.required && (val === undefined || val === null || val === ''))
      return res.status(400).json({ message: `שדה ${field} הוא חובה` })
    if (val !== undefined && val !== null && val !== '') {
      if (rule.type === 'number' && isNaN(Number(val)))
        return res.status(400).json({ message: `שדה ${field} חייב להיות מספר` })
      if (rule.maxLength && String(val).length > rule.maxLength)
        return res.status(400).json({ message: `שדה ${field} ארוך מדי` })
      if (rule.pattern && !rule.pattern.test(String(val)))
        return res.status(400).json({ message: `שדה ${field} אינו תקין` })
    }
  }
  next()
}

module.exports = validate
