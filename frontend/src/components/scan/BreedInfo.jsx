import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { BREED_INFO } from '@/utils/constants'

export default function BreedInfo({ breed, confidence }) {
  const { t } = useTranslation()
  const breedData = BREED_INFO[breed] || {
    nativeRegion: 'Unknown',
    milkYield: 'Unknown',
    susceptibility: 'Unknown',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-2xl p-6 border border-gray-100 hover:shadow-3xl transition-all duration-300"
    >
      <h2 className="text-2xl font-bold mb-4 text-gray-900">{t('breed.title')}</h2>
      <div className="space-y-4">
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl font-semibold text-primary-600 mb-3"
          >
            {breed}
          </motion.h3>
          <div className="w-full bg-gray-200 rounded-full h-4 mb-2 shadow-inner">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${confidence * 100}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-gradient-to-r from-primary-500 to-primary-600 h-4 rounded-full shadow-md"
            />
          </div>
          <p className="text-sm text-gray-600 font-medium">
            {t('scan.confidence')}: <span className="text-primary-600">{(confidence * 100).toFixed(1)}%</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {[
            { label: t('breed.nativeRegion'), value: breedData.nativeRegion },
            { label: t('breed.milkYield'), value: breedData.milkYield },
            { label: t('breed.susceptibility'), value: breedData.susceptibility },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="bg-gradient-to-br from-primary-50 to-blue-50 p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-primary-100"
            >
              <p className="text-sm text-gray-600 mb-1 font-medium">{item.label}</p>
              <p className="font-semibold text-gray-900">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

