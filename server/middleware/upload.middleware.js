const multer = require('multer')
const path = require('path')

const storage = (folder) => multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, `../uploads/${folder}`)),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
})

const receiptUpload   = multer({ storage: storage('receipts') })
const documentUpload  = multer({ storage: storage('documents') })

module.exports = { receiptUpload, documentUpload }
