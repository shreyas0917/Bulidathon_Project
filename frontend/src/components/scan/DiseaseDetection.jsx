import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { DISEASE_INFO } from '@/utils/constants'
import { AlertCircle, CheckCircle, XCircle } from 'lucide-react'

export default function DiseaseDetection({ disease, confidence, severity }) {
  const { t } = useTranslation()
  const diseaseData = DISEASE_INFO[disease] || DISEASE_INFO['Healthy']

  const getIcon = () => {
    if (disease === 'Healthy') {
      return <CheckCircle className="w-8 h-8 text-green-500" />
    }
    return <AlertCircle className="w-8 h-8 text-red-500" />
  }

  const getBorderColor = () => {
    if (disease === 'Healthy') return 'border-green-500'
    if (disease === 'FMD') return 'border-red-500'
    if (disease === 'LSD') return 'border-orange-500'
    return 'border-gray-500'
  }

  const getBarColor = () => {
    if (disease === 'Healthy') return 'bg-green-500'
    if (disease === 'FMD') return 'bg-red-500'
    if (disease === 'LSD') return 'bg-orange-500'
    return 'bg-gray-500'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className={`bg-white rounded-xl shadow-2xl p-6 border-l-4 ${getBorderColor()} hover:shadow-3xl transition-all duration-300 border border-gray-100`}
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="flex items-center space-x-3 mb-4"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {getIcon()}
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-900">{t('scan.disease')}</h2>
      </motion.div>

      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-semibold mb-2">{diseaseData.name}</h3>
          {disease !== 'Healthy' && (
            <div className="w-full bg-gray-200 rounded-full h-4 mb-2 shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${confidence * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`${getBarColor()} h-4 rounded-full shadow-md`}
              />
            </div>
          )}
          {disease !== 'Healthy' && (
            <p className="text-sm text-gray-600 font-medium">
              {t('scan.confidence')}: <span className="text-red-600">{(confidence * 100).toFixed(1)}%</span>
            </p>
          )}
        </div>

        {diseaseData.symptoms.length > 0 && (
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-2">
              {t('disease.symptoms')}:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              {diseaseData.symptoms.map((symptom, index) => (
                <li key={index}>{symptom}</li>
              ))}
            </ul>
          </div>
        )}

        {disease !== 'Healthy' && (
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            {[
              { label: t('disease.severity'), value: diseaseData.severity },
              { label: t('disease.contagious'), value: diseaseData.contagious },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200"
              >
                <p className="text-sm text-gray-600 mb-1 font-medium">{item.label}</p>
                <p className="font-semibold text-gray-900">{item.value}</p>
              </motion.div>
            ))}
          </div>
        )}

        {disease === 'Healthy' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-lg mt-4 shadow-md border border-green-200"
          >
            <p className="text-green-800 font-semibold mb-3">{t('disease.prevention')}</p>
            <ul className="list-disc list-inside space-y-2 text-green-700">
              <li>{t('disease.preventionTip1')}</li>
              <li>{t('disease.preventionTip2')}</li>
              <li>{t('disease.preventionTip3')}</li>
              <li>{t('disease.preventionTip4')}</li>
            </ul>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

