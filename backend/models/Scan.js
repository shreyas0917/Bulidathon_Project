import mongoose from 'mongoose'

const scanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    breed: {
      type: String,
    },
    breedConfidence: {
      type: Number,
    },
    disease: {
      type: String,
      enum: ['FMD', 'LSD', 'Healthy'],
    },
    diseaseConfidence: {
      type: Number,
    },
    severity: {
      type: String,
    },
    riskLevel: {
      type: String,
      enum: ['LOW', 'MEDIUM', 'HIGH'],
    },
    riskScore: {
      type: Number,
    },
    analysisData: {
      type: mongoose.Schema.Types.Mixed,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.model('Scan', scanSchema)



