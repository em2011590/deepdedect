/**
 * Image optimization and caching utilities
 * Provides client-side image compression, caching, and optimizations
 */

import imageCompression from 'browser-image-compression'

export interface ImageCache {
  url: string
  timestamp: number
  compressed: boolean
}

const IMAGE_CACHE_KEY = 'deepfake_image_cache'
const CACHE_DURATION = 24 * 60 * 60 * 1000 // 24 hours
const MAX_CACHE_SIZE = 10 * 1024 * 1024 // 10MB

/**
 * Compress image for faster processing
 * Optimizes while maintaining quality for AI detection
 */
export async function compressImage(file: File, options?: {
  maxSizeMB?: number
  maxWidthOrHeight?: number
  useWebWorker?: boolean
}): Promise<File> {
  const compressionOptions = {
    maxSizeMB: 2, // Max 2MB
    maxWidthOrHeight: 1920, // Max 1920px
    useWebWorker: true,
    ...options,
  }

  try {
    const compressedFile = await imageCompression(file, compressionOptions)
    console.log(`Image compressed: ${(file.size / 1024).toFixed(2)}KB → ${(compressedFile.size / 1024).toFixed(2)}KB`)
    return compressedFile
  } catch (error) {
    console.error('Image compression failed:', error)
    return file // Return original if compression fails
  }
}

/**
 * Generate image data URL with optimization
 */
export async function generateOptimizedDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      resolve(e.target?.result as string)
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

/**
 * Cache image in IndexedDB for faster retrieval
 */
export async function cacheImageData(imageId: string, imageData: ArrayBuffer): Promise<void> {
  if (!window.indexedDB) {
    console.warn('IndexedDB not available')
    return
  }

  try {
    const request = window.indexedDB.open('deepfake_db', 1)
    
    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result
      if (!db.objectStoreNames.contains('images')) {
        db.createObjectStore('images', { keyPath: 'id' })
      }
    }

    request.onsuccess = () => {
      const db = request.result
      const transaction = db.transaction(['images'], 'readwrite')
      const store = transaction.objectStore('images')
      
      store.put({
        id: imageId,
        data: imageData,
        timestamp: Date.now(),
      })
    }
  } catch (error) {
    console.error('Failed to cache image data:', error)
  }
}

/**
 * Retrieve cached image data
 */
export async function getCachedImageData(imageId: string): Promise<ArrayBuffer | null> {
  if (!window.indexedDB) return null

  return new Promise((resolve) => {
    try {
      const request = window.indexedDB.open('deepfake_db', 1)
      
      request.onsuccess = () => {
        const db = request.result
        const transaction = db.transaction(['images'], 'readonly')
        const store = transaction.objectStore('images')
        const getRequest = store.get(imageId)
        
        getRequest.onsuccess = () => {
          resolve(getRequest.result?.data || null)
        }
        
        getRequest.onerror = () => resolve(null)
      }
      
      request.onerror = () => resolve(null)
    } catch (error) {
      resolve(null)
    }
  })
}

/**
 * Clear old cached images (older than 24 hours)
 */
export async function clearOldCache(): Promise<void> {
  if (!window.indexedDB) return

  try {
    const request = window.indexedDB.open('deepfake_db', 1)
    
    request.onsuccess = () => {
      const db = request.result
      const transaction = db.transaction(['images'], 'readwrite')
      const store = transaction.objectStore('images')
      const allRequest = store.getAll()
      
      allRequest.onsuccess = () => {
        const now = Date.now()
        for (const item of allRequest.result) {
          if (now - item.timestamp > CACHE_DURATION) {
            store.delete(item.id)
          }
        }
      }
    }
  } catch (error) {
    console.error('Failed to clear old cache:', error)
  }
}

/**
 * Optimize image for analysis (resize if needed)
 */
export async function optimizeImageForAnalysis(imageElement: HTMLImageElement | HTMLCanvasElement): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')!
  
  // Get image dimensions
  let width = (imageElement as any).width
  let height = (imageElement as any).height
  
  // Limit to 1920px for faster analysis
  const maxDim = 1920
  if (width > maxDim || height > maxDim) {
    const ratio = Math.min(maxDim / width, maxDim / height)
    width = Math.floor(width * ratio)
    height = Math.floor(height * ratio)
  }
  
  canvas.width = width
  canvas.height = height
  
  // Draw optimized image
  ctx.drawImage(imageElement, 0, 0, width, height)
  
  return canvas
}

/**
 * Get image dimensions without loading full image
 */
export async function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        resolve({ width: img.width, height: img.height })
      }
      img.onerror = reject
      img.src = e.target?.result as string
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

/**
 * Generate thumbnail for UI display
 */
export async function generateThumbnail(file: File, size: number = 256): Promise<string> {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')!
  
  canvas.width = size
  canvas.height = size
  
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        // Calculate scaling to fit in square
        const scale = Math.max(size / img.width, size / img.height)
        const x = (size - img.width * scale) / 2
        const y = (size - img.height * scale) / 2
        
        ctx.fillStyle = '#000'
        ctx.fillRect(0, 0, size, size)
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale)
        
        resolve(canvas.toDataURL('image/webp', 0.8))
      }
      img.onerror = reject
      img.src = e.target?.result as string
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
