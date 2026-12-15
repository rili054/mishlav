const multer = require('multer')
const path = require('path')
const crypto = require('crypto')

const RECEIPT_MAX_SIZE = 2 * 1024 * 1024
const DOCUMENT_MAX_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']

const MAGIC_NUMBERS = {
  'image/jpeg': [0xFF, 0xD8, 0xFF],
  'image/png':  [0x89, 0x50, 0x4E, 0x47],
  'image/webp': [0x52, 0x49, 0x46, 0x46],
  'application/pdf': [0x25, 0x50, 0x44, 0x46]
}

const fileFilter = (req, file, cb) => {
  if (!ALLOWED_TYPES.includes(file.mimetype))
    return cb(new Error('סוג קובץ לא מורשה. מותר: תמונות ו-PDF בלבד'))
  cb(null, true)
}

const validateMagicNumber = (buffer, mimetype) => {
  const magic = MAGIC_NUMBERS[mimetype]
  return magic && magic.every((byte, i) => buffer[i] === byte)
}

const storage = (folder) => multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, `../uploads/${folder}`)),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase()
    cb(null, `${Date.now()}-${crypto.randomBytes(8).toString('hex')}${ext}`)
  }
})

const receiptUpload = multer({ storage: storage('receipts'), limits: { fileSize: RECEIPT_MAX_SIZE }, fileFilter })
const documentUpload = multer({ storage: storage('documents'), limits: { fileSize: DOCUMENT_MAX_SIZE }, fileFilter })

module.exports = { receiptUpload, documentUpload, validateMagicNumber }
