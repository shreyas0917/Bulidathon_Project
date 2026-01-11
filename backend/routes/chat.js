import express from 'express'
import { authenticate } from '../middleware/auth.js'
import Chat from '../models/Chat.js'
import { getChatResponse } from '../services/geminiService.js'

const router = express.Router()

router.post('/', authenticate, async (req, res) => {
  try {
    const { message, context, language } = req.body

    if (!message) {
      return res.status(400).json({ message: 'Message is required' })
    }

    // Get or create chat session
    let chat = await Chat.findOne({ user: req.user._id }).sort({ updatedAt: -1 })

    if (!chat) {
      chat = new Chat({
        user: req.user._id,
        messages: [],
        context: context || {},
      })
    }

    // Add user message
    chat.messages.push({
      role: 'user',
      content: message,
    })

    // Get AI response
    const aiResponse = await getChatResponse(message, context || chat.context, language || 'en')

    // Add assistant message
    chat.messages.push({
      role: 'assistant',
      content: aiResponse,
    })

    // Update context if provided
    if (context) {
      chat.context = { ...chat.context, ...context }
    }

    await chat.save()

    res.json({ response: aiResponse })
  } catch (error) {
    console.error('Chat error:', error)
    res.status(500).json({ message: 'Chat failed', error: error.message })
  }
})

export default router



