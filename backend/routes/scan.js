import express from 'express'
import multer from 'multer'
import { authenticate } from '../middleware/auth.js'
import Scan from '../models/Scan.js'
import { analyzeImage, calculateRiskLevel } from '../services/roboflowService.js'

const router = express.Router()
const upload = multer({ storage: multer.memoryStorage() })

// Analyze image
router.post('/analyze', authenticate, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image provided' })
    }

    const imageBuffer = req.file.buffer

    // Analyze image using unified workflow API (gets both breed and disease)
    const analysisResult = await analyzeImage(imageBuffer)

    // Debug logging
    console.log('[Scan Analysis] Result:', {
      disease: analysisResult.disease,
      diseaseConfidence: analysisResult.diseaseConfidence,
      breed: analysisResult.breed,
    })

    // Calculate risk level (pass disease type, not just confidence)
    const riskAssessment = calculateRiskLevel(
      analysisResult.disease,
      analysisResult.diseaseConfidence,
      analysisResult.breed
    )

    console.log('[Scan Analysis] Risk Assessment:', riskAssessment)

    // Create analysis result
    const analysis = {
      breed: analysisResult.breed,
      breedConfidence: analysisResult.breedConfidence,
      disease: analysisResult.disease,
      diseaseConfidence: analysisResult.diseaseConfidence,
      severity: analysisResult.severity,
      riskLevel: riskAssessment.riskLevel,
      riskScore: riskAssessment.riskScore,
      boundingBoxes: analysisResult.boundingBoxes,
    }

    // Save to database
    const scan = new Scan({
      user: req.user._id,
      imageUrl: `data:${req.file.mimetype};base64,${imageBuffer.toString('base64')}`,
      ...analysis,
      analysisData: analysis,
    })
    await scan.save()

    res.json(analysis)
  } catch (error) {
    console.error('Scan error:', error)
    res.status(500).json({ message: 'Analysis failed', error: error.message })
  }
})

// Get scan history
router.get('/history', authenticate, async (req, res) => {
  try {
    const scans = await Scan.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50)
      .select('-analysisData')

    res.json(scans)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch history', error: error.message })
  }
})

export default router

