import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import api from '@/utils/api'
import toast from 'react-hot-toast'

export default function History() {
  const { t } = useTranslation()
  const [scans, setScans] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      const { data } = await api.get('/scan/history')
      setScans(data)
    } catch (error) {
      toast.error(t('history.loadFailed'))
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">{t('history.title')}</h1>
        </motion.div>

        {scans.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-2xl p-12 text-center border border-gray-100"
          >
            <p className="text-gray-600 text-lg">{t('history.noHistory')}</p>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scans.map((scan, index) => (
              <motion.div
                key={scan._id}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-1 font-medium">{t('history.date')}</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(scan.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-1 font-medium">{t('history.breed')}</p>
                  <p className="font-semibold text-gray-900">{scan.breed || t('common.unknown')}</p>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-1 font-medium">{t('history.disease')}</p>
                  <p className="font-semibold text-gray-900">{scan.disease || t('disease.healthy')}</p>
                </div>
                <div className="mt-4">
                  <motion.span
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    className={`inline-block px-4 py-2 rounded-full text-sm font-semibold shadow-md ${
                      scan.riskLevel === 'HIGH'
                        ? 'bg-red-100 text-red-700 border-2 border-red-300'
                        : scan.riskLevel === 'MEDIUM'
                        ? 'bg-yellow-100 text-yellow-700 border-2 border-yellow-300'
                        : 'bg-green-100 text-green-700 border-2 border-green-300'
                    }`}
                  >
                    {scan.riskLevel === 'HIGH' ? t('risk.high') : 
                     scan.riskLevel === 'MEDIUM' ? t('risk.medium') : 
                     t('risk.low')}
                  </motion.span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

