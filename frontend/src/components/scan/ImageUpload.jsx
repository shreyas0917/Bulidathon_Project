import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Upload, X } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ImageUpload({
  image,
  imageUrl,
  onUpload,
  onAnalyze,
  loading,
}) {
  const { t } = useTranslation()

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.type.startsWith('image/')) {
        onUpload(file)
      } else {
        alert('Please upload an image file')
      }
    }
  }

  const handleRemove = () => {
    onUpload(null)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-2xl p-6 border border-gray-100 hover:shadow-3xl transition-shadow duration-300"
    >
      <h2 className="text-2xl font-bold mb-4 text-gray-900">{t('scan.title')}</h2>

      {!imageUrl ? (
        <motion.label
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary-400 hover:bg-primary-50/50 transition-all duration-300 shadow-inner"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center justify-center pt-5 pb-6"
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Upload className="w-12 h-12 text-gray-400 mb-4" />
            </motion.div>
            <p className="mb-2 text-sm text-gray-600">
              <span className="font-semibold">{t('common.uploadImage')}</span> {t('common.dragDrop')}
            </p>
            <p className="text-xs text-gray-500">{t('common.imageFormat')}</p>
          </motion.div>
          <input
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
          />
        </motion.label>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-lg shadow-xl mb-4">
            <img
              src={imageUrl}
              alt="Uploaded"
              className="w-full rounded-lg"
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleRemove}
              className="absolute top-3 right-3 bg-red-500 text-white rounded-full p-2 shadow-lg hover:bg-red-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </motion.button>
          </div>
          <Button
            onClick={onAnalyze}
            disabled={loading}
            className="w-full shadow-lg"
            variant="primary"
          >
            {loading ? t('scan.analyzing') : t('scan.upload')}
          </Button>
        </motion.div>
      )}
    </motion.div>
  )
}

