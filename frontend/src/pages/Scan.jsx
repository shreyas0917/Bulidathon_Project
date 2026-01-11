import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import api from '@/utils/api'
import toast from 'react-hot-toast'
import ImageUpload from '@/components/scan/ImageUpload'
import BreedInfo from '@/components/scan/BreedInfo'
import DiseaseDetection from '@/components/scan/DiseaseDetection'
import RiskAssessment from '@/components/scan/RiskAssessment'
import Chatbot from '@/components/chatbot/Chatbot'

export default function Scan() {
  const { t } = useTranslation()
  const [image, setImage] = useState(null)
  const [imageUrl, setImageUrl] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleImageUpload = (file) => {
    setImage(file)
    setImageUrl(URL.createObjectURL(file))
    setAnalysis(null)
  }

  const handleAnalyze = async () => {
    if (!image) {
      toast.error(t('scan.uploadFirst'))
      return
    }

    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('image', image)

      const { data } = await api.post('/scan/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      setAnalysis(data)
      toast.success(t('scan.analysisComplete'))
    } catch (error) {
      toast.error(error.response?.data?.message || t('scan.analysisFailed'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">{t('scan.title')}</h1>
          <p className="text-gray-600">{t('scan.subtitle')}</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Upload & Results */}
          <div className="lg:col-span-2 space-y-6">
            <ImageUpload
              image={image}
              imageUrl={imageUrl}
              onUpload={handleImageUpload}
              onAnalyze={handleAnalyze}
              loading={loading}
            />

            {analysis && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl shadow-2xl p-6 border border-gray-100"
                >
                  <h2 className="text-2xl font-bold mb-4 text-gray-900">{t('common.analysisResults')}</h2>
                  {imageUrl && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className="mb-4 overflow-hidden rounded-lg shadow-lg"
                    >
                      <img
                        src={imageUrl}
                        alt={t('common.analyzedCow')}
                        className="w-full rounded-lg"
                      />
                    </motion.div>
                  )}
                </motion.div>

                {analysis.breed && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <BreedInfo breed={analysis.breed} confidence={analysis.breedConfidence} />
                  </motion.div>
                )}

                {analysis.disease && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <DiseaseDetection
                      disease={analysis.disease}
                      confidence={analysis.diseaseConfidence}
                      severity={analysis.severity}
                    />
                  </motion.div>
                )}

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <RiskAssessment
                    riskLevel={analysis.riskLevel}
                    riskScore={analysis.riskScore}
                  />
                </motion.div>
              </>
            )}
          </div>

          {/* Right Column - Chatbot */}
          <div className="lg:col-span-1">
            <Chatbot
              context={{
                breed: analysis?.breed,
                disease: analysis?.disease,
                riskLevel: analysis?.riskLevel,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

