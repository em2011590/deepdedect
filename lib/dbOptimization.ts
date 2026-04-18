/**
 * Database optimization utilities
 * Provides caching, connection pooling, and query optimization strategies
 */

// Simple in-memory cache with TTL support
interface CacheEntry {
  value: any
  expiry: number
}

const cache = new Map<string, CacheEntry>()

// Cache configuration
const CACHE_TTL = 1000 * 60 * 10 // 10 minutes
const MAX_CACHE_SIZE = 1000

// Helper to cleanup expired entries
function cleanupExpiredEntries() {
  const now = Date.now()
  for (const [key, entry] of cache.entries()) {
    if (entry.expiry < now) {
      cache.delete(key)
    }
  }
  // If still too large, remove oldest entries
  if (cache.size > MAX_CACHE_SIZE) {
    const entriesToRemove = cache.size - MAX_CACHE_SIZE
    let removed = 0
    for (const key of cache.keys()) {
      if (removed >= entriesToRemove) break
      cache.delete(key)
      removed++
    }
  }
}

export const scanCache = {
  get(key: string) {
    const entry = cache.get(key)
    if (!entry) return undefined
    if (entry.expiry < Date.now()) {
      cache.delete(key)
      return undefined
    }
    return entry.value
  },
  set(key: string, value: any) {
    cache.set(key, {
      value,
      expiry: Date.now() + CACHE_TTL,
    })
    cleanupExpiredEntries()
  },
  delete(key: string) {
    cache.delete(key)
  },
  clear() {
    cache.clear()
  },
  get size() {
    return cache.size
  },
  *keys() {
    yield* cache.keys()
  },
}

/**
 * Generate cache key for user scans
 */
export function generateScanCacheKey(userId: string, page: number = 1, limit: number = 10): string {
  return `scans:${userId}:${page}:${limit}`
}

/**
 * Get scans from cache or null
 */
export function getCachedScans(userId: string, page: number = 1, limit: number = 10) {
  const key = generateScanCacheKey(userId, page, limit)
  return scanCache.get(key)
}

/**
 * Cache scans data
 */
export function cacheScanData(userId: string, data: any, page: number = 1, limit: number = 10) {
  const key = generateScanCacheKey(userId, page, limit)
  scanCache.set(key, data)
}

/**
 * Invalidate user's scan cache (call when new scan is added)
 */
export function invalidateUserScanCache(userId: string) {
  // Clear all cache entries for this user
  for (const key of scanCache.keys()) {
    if (key.startsWith(`scans:${userId}:`)) {
      scanCache.delete(key)
    }
  }
}

/**
 * Clear entire cache (use sparingly)
 */
export function clearAllCache() {
  scanCache.clear()
}

/**
 * Get cache statistics
 */
export function getCacheStats() {
  return {
    size: scanCache.size,
  }
}

/**
 * Batch query optimization helper
 */
export function buildBatchQuery(userIds: string[]) {
  if (userIds.length === 0) return { userId: { $in: [] } }
  if (userIds.length === 1) return { userId: userIds[0] }
  
  return { userId: { $in: userIds } }
}

/**
 * Projection specification to reduce document size transferred from DB
 */
export const SCAN_PROJECTION = {
  userId: 1,
  imageUrl: 1,
  cloudinaryId: 1,
  verdict: 1,
  authenticityScore: 1,
  confidence: 1,
  processingMs: 1,
  createdAt: 1,
  // Exclude factors for list view - can be fetched separately if needed
}

/**
 * Projection for detailed scan view
 */
export const SCAN_DETAIL_PROJECTION = {
  userId: 1,
  imageUrl: 1,
  cloudinaryId: 1,
  verdict: 1,
  authenticityScore: 1,
  confidence: 1,
  factors: 1,
  processingMs: 1,
  createdAt: 1,
}

/**
 * Helper to build optimized find query
 */
export function buildOptimizedQuery(userId: string, page: number = 1, limit: number = 10) {
  const skip = (page - 1) * limit
  
  return {
    query: { userId },
    options: {
      sort: { createdAt: -1 },
      skip,
      limit: Math.min(limit, 100), // Cap at 100
      lean: true, // Return plain JavaScript objects instead of Mongoose docs
    },
  }
}

/**
 * Connection pool configuration (for external use)
 */
export const DB_POOL_CONFIG = {
  maxPoolSize: 10,
  socketTimeoutMS: 45000,
  serverSelectionTimeoutMS: 5000,
  usedConnectionTimeoutMS: 10000,
}
