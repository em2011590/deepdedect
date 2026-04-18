'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
import { Upload, Camera, X } from 'lucide-react'
import { CloudinaryUploadResponse } from '@/types'

interface CloudinaryUploaderProps {
  onUploadSuccess: (response: CloudinaryUploadResponse) => void
  onUploadStart?: () => void
  onUploadError?: (error: string) => void
}

/**
 * Cloudinary file uploader component
 * Supports drag-drop, click upload, and camera capture
 */
export function CloudinaryUploader({
  onUploadSuccess,
  onUploadStart,
  onUploadError,
}: CloudinaryUploaderProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isCameraActive, setIsCameraActive] = useState(false)

  /**
   * Upload file to server (which uploads to Cloudinary)
   */
  const uploadFile = async (file: File) => {
    setIsUploading(true)
    onUploadStart?.()

    try {
      // Validate file
      const maxSize = 5 * 1024 * 1024 // 5MB
      if (file.size > maxSize) {
        throw new Error('File size exceeds 5MB limit')
      }

      if (!file.type.startsWith('image/')) {
        throw new Error('Please select an image file')
      }

      // Create FormData
      const formData = new FormData()
      formData.append('file', file)

      // Upload to server endpoint
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Upload failed')
      }

      const data = await response.json()

      if (data.success) {
        setFileName(file.name)
        toast.success('Image uploaded successfully!')
        onUploadSuccess(data.data)
      } else {
        throw new Error(data.error || 'Upload failed')
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Upload failed'
      toast.error(message)
      onUploadError?.(message)
    } finally {
      setIsUploading(false)
    }
  }

  /**
   * Handle file selection
   */
  const handleFileSelect = async (file: File) => {
    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreview(e.target?.result as string)
    }
    reader.readAsDataURL(file)

    // Upload file
    await uploadFile(file)
  }

  /**
   * Handle drag over
   */
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  /**
   * Handle drop
   */
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()

    const files = e.dataTransfer.files
    if (files?.length > 0) {
      handleFileSelect(files[0])
    }
  }

  /**
   * Start camera capture
   */
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsCameraActive(true)
      }
    } catch (error) {
      toast.error('Unable to access camera')
    }
  }

  /**
   * Stop camera
   */
  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach((track) => track.stop())
    }
    setIsCameraActive(false)
  }

  /**
   * Capture from camera
   */
  const captureFromCamera = () => {
    if (!videoRef.current || !canvasRef.current) return

    const ctx = canvasRef.current.getContext('2d')
    if (!ctx) return

    canvasRef.current.width = videoRef.current.videoWidth
    canvasRef.current.height = videoRef.current.videoHeight
    ctx.drawImage(videoRef.current, 0, 0)

    canvasRef.current.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], `capture-${Date.now()}.png`, { type: 'image/png' })
        handleFileSelect(file)
        stopCamera()
      }
    })
  }

  /**
   * Clear upload
   */
  const clearUpload = () => {
    setPreview(null)
    setFileName('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="w-full space-y-4">
      {/* Camera capture section */}
      {isCameraActive && (
        <motion.div
          className="relative rounded-lg overflow-hidden bg-black border-2 border-blue-500"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-auto max-h-96"
          />
          <canvas ref={canvasRef} className="hidden" />

          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3">
            <button
              onClick={captureFromCamera}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium flex items-center gap-2"
            >
              <Camera className="w-4 h-4" />
              Capture
            </button>
            <button
              onClick={stopCamera}
              className="px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-700 text-white font-medium"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      )}

      {/* Preview section */}
      {preview && !isCameraActive && (
        <motion.div
          className="relative rounded-lg overflow-hidden border-2 border-gray-300 dark:border-gray-600"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="relative w-full h-96 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
            <Image
              src={preview}
              alt="Preview"
              fill
              className="object-contain"
            />
          </div>

          {fileName && (
            <div className="p-3 bg-gray-50 dark:bg-gray-900 border-t border-gray-300 dark:border-gray-600">
              <p className="text-sm text-gray-700 dark:text-gray-300 truncate">
                {fileName}
              </p>
            </div>
          )}

          <button
            onClick={clearUpload}
            disabled={isUploading}
            className="absolute top-2 right-2 p-1 rounded-lg bg-red-600 hover:bg-red-700 text-white disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>

          {isUploading && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="text-white text-center">
                <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                <p>Uploading...</p>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Upload area */}
      {!preview && !isCameraActive && (
        <motion.div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors cursor-pointer"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Upload className="w-12 h-12 mx-auto mb-3 text-gray-400 dark:text-gray-600" />

          <p className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            Drop your image here
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Or click to browse (JPG, PNG, WebP • Max 5MB)
          </p>

          <div className="flex flex-col gap-2 sm:flex-row justify-center sm:gap-3">
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium disabled:opacity-50"
            >
              Choose File
            </button>
            <button
              onClick={startCamera}
              disabled={isUploading}
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900 font-medium disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Camera className="w-4 h-4" />
              Camera
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                handleFileSelect(e.target.files[0])
              }
            }}
            disabled={isUploading}
            className="hidden"
          />
        </motion.div>
      )}
    </div>
  )
}
