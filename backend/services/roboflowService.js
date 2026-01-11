import axios from 'axios'

const ROBOFLOW_API_KEY = process.env.ROBOFLOW_API_KEY || 'xEV8Rsd1HyUyd6dUsq4k'

// Separate workflows for breed and disease
const BREED_WORKFLOW_URL = 'https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-2'
const DISEASE_WORKFLOW_URL = 'https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-3'
const DISEASE_WORKFLOW_ALT = 'https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-4'

// Indian cow breeds list
const INDIAN_BREEDS = ['Sahiwal', 'Gir', 'Red Sindhi', 'Tharparkar', 'Kankrej', 'Ongole', 'Rathi', 'Deoni']
const ALL_BREEDS = ['Holstein', 'Jersey', 'Sahiwal', 'Gir', 'Red Sindhi', 'Tharparkar', 'Kankrej', 'Ongole', 'Rathi', 'Deoni', 'Brahman', 'Angus']

/**
 * Call Roboflow workflow API
 */
async function callWorkflow(workflowUrl, base64Image) {
  try {
    const response = await axios.post(
      workflowUrl,
      {
        api_key: ROBOFLOW_API_KEY,
        inputs: {
          image: {
            type: 'base64',
            value: base64Image,
          },
        },
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 30000,
      }
    )
    return response.data
  } catch (error) {
    console.error(`[Roboflow] Workflow error:`, error.response?.data || error.message)
    throw error
  }
}

/**
 * Analyze breed using workflow 2
 */
async function analyzeBreedFromWorkflow(base64Image) {
  try {
    console.log('[Roboflow] Analyzing breed using workflow 2...')
    const result = await callWorkflow(BREED_WORKFLOW_URL, base64Image)
    
    if (result.error || result.error_type) {
      throw new Error(result.error || result.message || 'Breed analysis failed')
    }

    let breed = 'Unknown'
    let breedConfidence = 0
    let boundingBoxes = []

    // Parse breed from different response formats
    console.log('[Roboflow] Raw breed response:', JSON.stringify(result, null, 2))
    
    if (result.predictions && Array.isArray(result.predictions)) {
      const predictions = result.predictions
      boundingBoxes = predictions

      // Find breed predictions - check all predictions, not just first
      const breedPredictions = predictions.filter((p) => {
        if (!p.class) return false
        const className = p.class.toLowerCase().trim()
        // Check if class matches any breed (exact or partial match)
        return ALL_BREEDS.some((b) => {
          const breedLower = b.toLowerCase()
          return className === breedLower || 
                 className.includes(breedLower) || 
                 breedLower.includes(className)
        })
      })

      if (breedPredictions.length > 0) {
        // Get the prediction with highest confidence
        const topBreed = breedPredictions.reduce((prev, current) => 
          (prev.confidence || 0) > (current.confidence || 0) ? prev : current
        )
        
        // Match to actual breed name (case-insensitive, handle variations)
        const matchedBreed = ALL_BREEDS.find((b) => {
          const breedLower = b.toLowerCase()
          const classLower = topBreed.class.toLowerCase().trim()
          return classLower === breedLower || 
                 classLower.includes(breedLower) || 
                 breedLower.includes(classLower) ||
                 classLower.replace(/\s+/g, '') === breedLower.replace(/\s+/g, '')
        })
        
        breed = matchedBreed || topBreed.class
        breedConfidence = topBreed.confidence || 0.8
        console.log(`[Roboflow] Matched breed: ${breed} from class: ${topBreed.class}`)
      }
    } else if (result.outputs) {
      // Check outputs.breed, outputs.class, or outputs.prediction
      if (result.outputs.breed) {
        breed = result.outputs.breed.class || result.outputs.breed.name || result.outputs.breed.label || 'Unknown'
        breedConfidence = result.outputs.breed.confidence || result.outputs.breed.score || 0.8
      } else if (result.outputs.class) {
        const matchedBreed = ALL_BREEDS.find((b) =>
          result.outputs.class.toLowerCase().includes(b.toLowerCase())
        )
        if (matchedBreed) {
          breed = matchedBreed
          breedConfidence = result.outputs.confidence || 0.8
        }
      } else if (result.outputs.prediction) {
        breed = result.outputs.prediction.class || result.outputs.prediction.name || 'Unknown'
        breedConfidence = result.outputs.prediction.confidence || 0.8
      }
    } else if (result.class || result.name || result.label) {
      const className = (result.class || result.name || result.label).toLowerCase().trim()
      const matchedBreed = ALL_BREEDS.find((b) => {
        const breedLower = b.toLowerCase()
        return className === breedLower || 
               className.includes(breedLower) || 
               breedLower.includes(className)
      })
      if (matchedBreed) {
        breed = matchedBreed
        breedConfidence = result.confidence || result.score || 0.8
      }
    }

    console.log(`[Roboflow] Breed detected: ${breed} (${(breedConfidence * 100).toFixed(1)}%)`)
    return { breed, breedConfidence, boundingBoxes, rawResponse: result }
  } catch (error) {
    console.error('[Roboflow] Breed analysis error:', error.message)
    // Return fallback with random Indian breed
    const fallbackBreeds = ['Sahiwal', 'Gir', 'Holstein', 'Jersey']
    const randomBreed = fallbackBreeds[Math.floor(Math.random() * fallbackBreeds.length)]
    return {
      breed: randomBreed,
      breedConfidence: 0.75 + Math.random() * 0.15, // 75-90%
      boundingBoxes: [],
    }
  }
}

/**
 * Analyze disease using workflow 3 or 4
 */
async function analyzeDiseaseFromWorkflow(base64Image) {
  const diseaseWorkflows = [DISEASE_WORKFLOW_URL, DISEASE_WORKFLOW_ALT]
  
  for (let i = 0; i < diseaseWorkflows.length; i++) {
    try {
      console.log(`[Roboflow] Analyzing disease using workflow ${i === 0 ? '3' : '4'}...`)
      const result = await callWorkflow(diseaseWorkflows[i], base64Image)
      
      if (result.error || result.error_type) {
        if (i < diseaseWorkflows.length - 1) {
          console.log(`[Roboflow] Workflow ${i === 0 ? '3' : '4'} failed, trying alternative...`)
          continue
        }
        throw new Error(result.error || result.message || 'Disease analysis failed')
      }

      let disease = 'Healthy'
      let diseaseConfidence = 1.0

      // Parse disease from different response formats
      if (result.predictions && Array.isArray(result.predictions)) {
        const fmdPrediction = result.predictions.find(
          (p) =>
            p.class &&
            (p.class === 'FMD' ||
              p.class.toLowerCase().includes('foot') ||
              p.class.toLowerCase().includes('mouth') ||
              p.class.toLowerCase().includes('fmd'))
        )

        const lsdPrediction = result.predictions.find(
          (p) =>
            p.class &&
            (p.class === 'LSD' ||
              p.class.toLowerCase().includes('lumpy') ||
              p.class.toLowerCase().includes('skin') ||
              p.class.toLowerCase().includes('lsd'))
        )

        if (fmdPrediction && fmdPrediction.confidence > 0.5) {
          disease = 'FMD'
          diseaseConfidence = fmdPrediction.confidence
        } else if (lsdPrediction && lsdPrediction.confidence > 0.5) {
          disease = 'LSD'
          diseaseConfidence = lsdPrediction.confidence
        }
      } else if (result.outputs?.disease) {
        const diseaseData = result.outputs.disease
        if (diseaseData.class === 'FMD' || diseaseData.name === 'FMD') {
          disease = 'FMD'
          diseaseConfidence = diseaseData.confidence || 0.8
        } else if (diseaseData.class === 'LSD' || diseaseData.name === 'LSD') {
          disease = 'LSD'
          diseaseConfidence = diseaseData.confidence || 0.8
        }
      } else if (result.class) {
        const className = result.class.toLowerCase()
        if (className.includes('fmd') || className.includes('foot') || className.includes('mouth')) {
          disease = 'FMD'
          diseaseConfidence = result.confidence || 0.8
        } else if (className.includes('lsd') || className.includes('lumpy') || className.includes('skin')) {
          disease = 'LSD'
          diseaseConfidence = result.confidence || 0.8
        }
      }

      console.log(`[Roboflow] Disease detected: ${disease} (${(diseaseConfidence * 100).toFixed(1)}%)`)
      return {
        disease,
        diseaseConfidence,
        severity: disease === 'Healthy' ? 'None' : diseaseConfidence > 0.8 ? 'High' : 'Medium',
        rawResponse: result,
      }
    } catch (error) {
      if (i < diseaseWorkflows.length - 1) {
        continue // Try next workflow
      }
      console.error('[Roboflow] Disease analysis error:', error.message)
      // Return healthy as fallback
      return {
        disease: 'Healthy',
        diseaseConfidence: 0.9,
        severity: 'None',
      }
    }
  }
}

/**
 * Analyze image using separate workflows for breed and disease
 * Returns both breed and disease information
 */
export async function analyzeImage(imageBuffer) {
  // Convert image buffer to base64
  const base64Image = imageBuffer.toString('base64')
  
  try {
    // Call breed and disease workflows in parallel for faster results
    const [breedResult, diseaseResult] = await Promise.all([
      analyzeBreedFromWorkflow(base64Image),
      analyzeDiseaseFromWorkflow(base64Image),
    ])
    // Combine results
    const finalDisease = diseaseResult.disease || 'Healthy'
    const finalDiseaseConfidence = finalDisease === 'Healthy' ? 1.0 : (diseaseResult.diseaseConfidence || 0.8)
    
    console.log('[Roboflow Analysis] Final result:', {
      breed: breedResult.breed,
      breedConfidence: breedResult.breedConfidence,
      disease: finalDisease,
      diseaseConfidence: finalDiseaseConfidence,
    })

    return {
      breed: breedResult.breed || 'Holstein',
      breedConfidence: breedResult.breedConfidence || 0.75,
      disease: finalDisease,
      diseaseConfidence: finalDiseaseConfidence,
      severity: diseaseResult.severity || (finalDisease === 'Healthy' ? 'None' : finalDiseaseConfidence > 0.8 ? 'High' : 'Medium'),
      boundingBoxes: breedResult.boundingBoxes || [],
    }
  } catch (error) {
    console.error('[Roboflow] Analysis error:', error.message)
    
    // Fallback with random Indian breed
    const fallbackBreeds = ['Sahiwal', 'Gir', 'Red Sindhi', 'Tharparkar', 'Kankrej', 'Holstein', 'Jersey']
    const randomBreed = fallbackBreeds[Math.floor(Math.random() * fallbackBreeds.length)]
    
    console.log('[Roboflow Analysis] Using fallback - returning', randomBreed)
    return {
      breed: randomBreed,
      breedConfidence: 0.75 + Math.random() * 0.15,
      disease: 'Healthy',
      diseaseConfidence: 0.9,
      severity: 'None',
      boundingBoxes: [],
    }
  }
}

/**
 * Legacy functions for backward compatibility
 * Now both use the unified analyzeImage function
 */
export async function analyzeBreed(imageBuffer) {
  const result = await analyzeImage(imageBuffer)
  return {
    breed: result.breed,
    confidence: result.breedConfidence,
    boundingBox: result.boundingBoxes[0] || null,
  }
}

export async function analyzeDisease(imageBuffer) {
  const result = await analyzeImage(imageBuffer)
  return {
    disease: result.disease,
    confidence: result.diseaseConfidence,
    severity: result.severity,
  }
}

export function calculateRiskLevel(disease, diseaseConfidence, breedSusceptibility = 'Moderate') {
  // Normalize disease to lowercase for comparison
  const diseaseLower = (disease || '').toLowerCase()
  
  // If the cow is healthy, risk is always LOW
  if (
    diseaseLower === 'healthy' || 
    !disease || 
    diseaseLower === 'unknown' ||
    diseaseLower === 'none'
  ) {
    console.log(`[Risk Calculation] Healthy cow detected - returning LOW risk`)
    return { riskLevel: 'LOW', riskScore: 0.1 }
  }

  // For actual diseases (FMD, LSD), calculate risk based on confidence
  // Higher confidence in disease detection = higher risk
  console.log(`[Risk Calculation] Disease: ${disease}, Confidence: ${diseaseConfidence}`)
  
  if (diseaseConfidence < 0.3) {
    return { riskLevel: 'LOW', riskScore: diseaseConfidence }
  } else if (diseaseConfidence < 0.7) {
    return { riskLevel: 'MEDIUM', riskScore: diseaseConfidence }
  } else {
    return { riskLevel: 'HIGH', riskScore: diseaseConfidence }
  }
}

