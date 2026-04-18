import { IScanFactors } from '@/models/Scan'

/**
 * Result from deepfake detection pipeline
 */
export interface ScanResult {
  verdict: 'REAL' | 'FAKE' | 'UNCERTAIN'
  authenticityScore: number // 0-100
  confidence: 'low' | 'medium' | 'high'
  factors: IScanFactors
  processingMs: number
  landmarkPoints?: number[][] // 468 facial landmark points for visualization
}

/**
 * Cloudinary upload response
 */
export interface CloudinaryUploadResponse {
  url: string
  publicId: string
  width: number
  height: number
}

/**
 * API response wrapper
 */
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

/**
 * Pagination parameters
 */
export interface PaginationParams {
  page: number
  limit: number
  skip: number
}

/**
 * Dashboard statistics
 */
export interface DashboardStats {
  totalScans: number
  fakesDetected: number
  realConfirmed: number
  averageConfidence: number
  lastScans: Array<{
    id: string
    verdict: 'REAL' | 'FAKE' | 'UNCERTAIN'
    score: number
    createdAt: string
  }>
}

/**
 * User session data
 */
export interface UserSession {
  id: string
  email: string
  name: string
  image?: string
}

/**
 * Detection factor weights
 */
export const FACTOR_WEIGHTS = {
  landmarkGeometry: 0.25,
  textureFrequency: 0.3,
  eyeBlinkTemporal: 0.2,
  colourLighting: 0.15,
  compressionArtifact: 0.1,
}

/**
 * Confidence thresholds for verdict
 */
export const CONFIDENCE_THRESHOLDS = {
  high: { min: 75, max: 100 } as const,
  medium: { min: 35, max: 65 } as const,
  low: { min: 25, max: 99 } as const,
}

/**
 * Processing stage for UI feedback
 */
export type ProcessingStage =
  | 'idle'
  | 'uploading'
  | 'analyzing'
  | 'extracting-features'
  | 'calculating-score'
  | 'complete'

/**
 * Result category for display
 */
export type ResultCategory = 'clearly-real' | 'likely-real' | 'uncertain' | 'likely-fake' | 'clearly-fake'
