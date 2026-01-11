import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import Lottie from 'lottie-react'
import { Button } from '@/components/ui/Button'
import farmerAnimation from '@/assets/animations/farmer.json'

export default function Landing() {
  const { t } = useTranslation()

  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('features')
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                {t('hero.title')}
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                {t('hero.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/signup">
                  <Button size="lg" variant="primary">
                    {t('hero.getStarted')}
                  </Button>
                </Link>
                <Button size="lg" variant="outline" onClick={scrollToFeatures}>
                  {t('hero.learnMore')}
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="w-full max-w-md">
                <Lottie
                  animationData={farmerAnimation}
                  loop={true}
                  className="w-full h-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-4 text-gray-900"
          >
            {t('common.keyFeatures')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center text-gray-600 mb-12 text-lg"
          >
            {t('features.discover')}
          </motion.p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🔍',
                title: t('features.breedIdentification'),
                description: t('features.breedDescription'),
              },
              {
                icon: '🦠',
                title: t('features.diseaseDetection'),
                description: t('features.diseaseDescription'),
              },
              {
                icon: '💬',
                title: t('features.aiAssistant'),
                description: t('features.aiDescription'),
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-primary-50 to-blue-50 p-6 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 border border-primary-100"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  className="text-4xl mb-4"
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 text-gray-900"
          >
            {t('common.howItWorks')}
          </motion.h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: '1',
                title: t('steps.step1'),
                description: t('steps.step1Desc'),
              },
              {
                step: '2',
                title: t('steps.step2'),
                description: t('steps.step2Desc'),
              },
              {
                step: '3',
                title: t('steps.step3'),
                description: t('steps.step3Desc'),
              },
              {
                step: '4',
                title: t('steps.step4'),
                description: t('steps.step4Desc'),
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
                  className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-2xl"
                >
                  {item.step}
                </motion.div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 text-gray-900"
          >
            {t('common.whyChoose')}
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: '⚡',
                title: t('benefits.instantResults'),
                description: t('benefits.instantDesc'),
              },
              {
                icon: '🌐',
                title: t('benefits.multiLanguage'),
                description: t('benefits.multiLanguageDesc'),
              },
              {
                icon: '📱',
                title: t('benefits.mobileFriendly'),
                description: t('benefits.mobileDesc'),
              },
              {
                icon: '🔒',
                title: t('benefits.secure'),
                description: t('benefits.secureDesc'),
              },
              {
                icon: '💾',
                title: t('benefits.historyTracking'),
                description: t('benefits.historyDesc'),
              },
              {
                icon: '🎯',
                title: t('benefits.accurateDetection'),
                description: t('benefits.accurateDesc'),
              },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white p-6 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-primary-300"
              >
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  className="text-3xl mb-3"
                >
                  {benefit.icon}
                </motion.div>
                <h3 className="font-semibold mb-2 text-gray-900">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            {t('common.readyToStart')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl mb-8 text-primary-100"
          >
            {t('common.joinFarmers')}
          </motion.p>
          <Link to="/signup">
            <Button size="lg" variant="secondary" className="bg-white text-primary-600 hover:bg-gray-100">
              {t('hero.getStarted')}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}

