import { GoogleGenerativeAI } from '@google/generative-ai'

const GEMINI_API_KEY = process.env.GEMINI_API_KEY

export async function getChatResponse(message, context = {}, language = 'en') {
  // If Gemini API key is not provided, return helpful fallback responses
  if (!GEMINI_API_KEY || GEMINI_API_KEY.trim() === '') {
    return getFallbackResponse(message, context, language)
  }

  try {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY)
    // Using gemini-2.0-flash model (faster and more efficient)
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' })

    const contextPrompt = context.breed
      ? `Context: Analyzing a ${context.breed} cow. `
      : ''
    const diseaseContext = context.disease
      ? `Detected disease: ${context.disease}. Risk level: ${context.riskLevel || 'Unknown'}. `
      : ''

    const systemPrompt = `You are an expert veterinary AI assistant specializing in cow health, disease treatment, and prevention. 
${contextPrompt}${diseaseContext}
Provide helpful, accurate, and practical advice. If a disease is detected, provide:
1. Immediate actions to take
2. Treatment recommendations
3. Isolation guidance if needed
4. When to consult a veterinarian
5. Prevention tips

Respond in ${language === 'hi' ? 'Hindi' : language === 'mr' ? 'Marathi' : 'English'}.`

    const prompt = `${systemPrompt}\n\nUser question: ${message}`

    const result = await model.generateContent(prompt)
    const response = await result.response
    return response.text()
  } catch (error) {
    console.error('Gemini API error:', error.message)
    // Fallback response
    return getFallbackResponse(message, context, language)
  }
}

// Fallback response when Gemini API is not available
function getFallbackResponse(message, context = {}, language = 'en') {
  const lowerMessage = message.toLowerCase()
  const breed = context.breed || 'cow'
  const disease = context.disease || 'unknown'
  const riskLevel = context.riskLevel || 'unknown'

  // Language-specific responses
  const responses = {
    en: {
      cure: `For treating ${disease} in ${breed} cows, immediate actions include:
1. Isolate the affected animal
2. Contact a veterinarian immediately
3. Administer prescribed medications as directed
4. Ensure proper nutrition and hydration
5. Maintain clean and hygienic environment
6. Follow vaccination schedule

For ${disease === 'FMD' ? 'Foot & Mouth Disease' : disease === 'LSD' ? 'Lumpy Skin Disease' : 'health issues'}, early detection and professional veterinary care are crucial.`,
      
      medicine: `Medication for ${disease} should be prescribed by a licensed veterinarian. Common treatments may include:
- Antibiotics for bacterial infections
- Antiviral medications if applicable
- Anti-inflammatory drugs
- Supportive care medications

Never self-medicate. Always consult with a veterinarian for proper diagnosis and treatment.`,
      
      feed: `For ${breed} cows, recommended feeding includes:
- High-quality hay and grass
- Balanced commercial feed
- Fresh, clean water always available
- Mineral supplements as needed
- Avoid sudden diet changes

During illness, provide easily digestible feed and ensure adequate hydration.`,
      
      isolation: `Isolation guidelines for ${disease}:
1. Separate the affected cow immediately
2. Use a clean, well-ventilated isolation area
3. Provide separate feeding and watering equipment
4. Limit human contact and use protective gear
5. Disinfect all equipment after use
6. Monitor other animals closely
7. Follow veterinary recommendations for isolation duration`,
      
      default: `I can help with information about ${breed} cow care, ${disease} treatment, feeding, and prevention. For specific medical advice, please consult a licensed veterinarian.`
    },
    hi: {
      cure: `${breed} गाय में ${disease} के उपचार के लिए:
1. प्रभावित पशु को अलग करें
2. तुरंत पशु चिकित्सक से संपर्क करें
3. निर्धारित दवाएं दें
4. उचित पोषण और हाइड्रेशन सुनिश्चित करें`,
      
      default: `मैं ${breed} गाय की देखभाल, ${disease} उपचार, और रोकथाम के बारे में जानकारी दे सकता हूं। विशिष्ट चिकित्सा सलाह के लिए कृपया पशु चिकित्सक से परामर्श करें।`
    },
    mr: {
      cure: `${breed} गायीमध्ये ${disease} च्या उपचारासाठी:
1. प्रभावित प्राणी वेगळे करा
2. त्वरित पशुवैद्यकीय तज्ञांशी संपर्क साधा
3. निर्धारित औषधे द्या`,
      
      default: `मी ${breed} गायीची काळजी, ${disease} उपचार आणि प्रतिबंध याबद्दल माहिती देऊ शकतो।`
    }
  }

  const langResponses = responses[language] || responses.en

  if (lowerMessage.includes('cure') || lowerMessage.includes('treatment') || lowerMessage.includes('ठीक') || lowerMessage.includes('उपचार')) {
    return langResponses.cure || langResponses.default
  }
  if (lowerMessage.includes('medicine') || lowerMessage.includes('drug') || lowerMessage.includes('दवा') || lowerMessage.includes('औषध')) {
    return langResponses.medicine || langResponses.default
  }
  if (lowerMessage.includes('feed') || lowerMessage.includes('food') || lowerMessage.includes('खाना') || lowerMessage.includes('अन्न')) {
    return langResponses.feed || langResponses.default
  }
  if (lowerMessage.includes('isolation') || lowerMessage.includes('separate') || lowerMessage.includes('अलग') || lowerMessage.includes('वेगळे')) {
    return langResponses.isolation || langResponses.default
  }

  return langResponses.default
}

