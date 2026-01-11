import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { RISK_LEVELS } from '@/utils/constants'

export default function RiskAssessment({ riskLevel, riskScore }) {
  const { t } = useTranslation()

  const getRiskConfig = () => {
    switch (riskLevel) {
      case 'LOW':
        return {
          ...RISK_LEVELS.LOW,
          bg: 'bg-green-50',
          border: 'border-green-500',
          textColor: 'text-green-700',
          ringColor: 'text-green-500',
        }
      case 'MEDIUM':
        return {
          ...RISK_LEVELS.MEDIUM,
          bg: 'bg-yellow-50',
          border: 'border-yellow-500',
          textColor: 'text-yellow-700',
          ringColor: 'text-yellow-500',
        }
      case 'HIGH':
        return {
          ...RISK_LEVELS.HIGH,
          bg: 'bg-red-50',
          border: 'border-red-500',
          textColor: 'text-red-700',
          ringColor: 'text-red-500',
        }
      default:
        return {
          ...RISK_LEVELS.LOW,
          bg: 'bg-green-50',
          border: 'border-green-500',
          textColor: 'text-green-700',
          ringColor: 'text-green-500',
        }
    }
  }

  const config = getRiskConfig()
  // Display risk score as percentage (invert for healthy = low risk display)
  const percentage = (riskScore * 100).toFixed(0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className={`bg-white rounded-xl shadow-2xl p-6 border-l-4 ${config.border} hover:shadow-3xl transition-all duration-300 border border-gray-100`}
    >
      <h2 className="text-2xl font-bold mb-4">{t('scan.risk')}</h2>

      <div className="flex items-center justify-center mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          className="relative w-40 h-40"
        >
          <svg className="transform -rotate-90 w-40 h-40 drop-shadow-lg">
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="currentColor"
              strokeWidth="10"
              fill="none"
              className="text-gray-200"
            />
            <motion.circle
              cx="80"
              cy="80"
              r="70"
              stroke="currentColor"
              strokeWidth="10"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 70}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 70 }}
              animate={{
                strokeDashoffset: 2 * Math.PI * 70 * (1 - riskScore),
              }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className={config.ringColor}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-center"
            >
              <p className="text-3xl font-bold text-gray-900">{percentage}%</p>
              <p className="text-xs text-gray-600 font-medium">{t('scan.risk')}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          whileHover={{ scale: 1.1 }}
          className={`inline-block px-8 py-3 rounded-full ${config.bg} border-2 ${config.border} shadow-lg`}
        >
          <p className={`text-lg font-semibold ${config.textColor}`}>
            {config.label}
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}

