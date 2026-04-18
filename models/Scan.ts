import mongoose, { Schema, Document, Types } from 'mongoose'

/**
 * Factors used in deepfake detection algorithm
 */
export interface IScanFactors {
  landmarkGeometry: number // 0-100: Facial landmark consistency
  textureFrequency: number // 0-100: Texture frequency analysis
  eyeBlinkTemporal: number // 0-100: Eye blink temporal consistency
  colourLighting: number // 0-100: Color and lighting consistency
  compressionArtifact: number // 0-100: Compression artifact detection
}

/**
 * Scan document interface
 * Represents a completed deepfake detection scan
 */
export interface IScan extends Document {
  userId: Types.ObjectId
  imageUrl: string // Cloudinary secure_url
  cloudinaryId: string // public_id for deletion
  verdict: 'REAL' | 'FAKE' | 'UNCERTAIN'
  authenticityScore: number // 0-100
  confidence: 'low' | 'medium' | 'high'
  factors: IScanFactors
  processingMs: number // Inference time in milliseconds
  createdAt: Date
  updatedAt: Date
}

const ScanSchema = new Schema<IScan>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
    },
    cloudinaryId: {
      type: String,
      required: [true, 'Cloudinary ID is required'],
    },
    verdict: {
      type: String,
      enum: ['REAL', 'FAKE', 'UNCERTAIN'],
      required: [true, 'Verdict is required'],
    },
    authenticityScore: {
      type: Number,
      min: 0,
      max: 100,
      required: [true, 'Authenticity score is required'],
    },
    confidence: {
      type: String,
      enum: ['low', 'medium', 'high'],
      required: [true, 'Confidence level is required'],
    },
    factors: {
      landmarkGeometry: {
        type: Number,
        min: 0,
        max: 100,
        required: true,
      },
      textureFrequency: {
        type: Number,
        min: 0,
        max: 100,
        required: true,
      },
      eyeBlinkTemporal: {
        type: Number,
        min: 0,
        max: 100,
        required: true,
      },
      colourLighting: {
        type: Number,
        min: 0,
        max: 100,
        required: true,
      },
      compressionArtifact: {
        type: Number,
        min: 0,
        max: 100,
        required: true,
      },
    },
    processingMs: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

// Create index for user scans queries
ScanSchema.index({ userId: 1, createdAt: -1 })

export default mongoose.models.Scan || mongoose.model<IScan>('Scan', ScanSchema)
