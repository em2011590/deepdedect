import { useCallback, useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'

interface Scan {
  _id: string
  imageUrl: string
  verdict: 'REAL' | 'FAKE' | 'UNCERTAIN'
  authenticityScore: number
  confidence: 'low' | 'medium' | 'high'
  processingMs: number
  createdAt: string
}

interface UseScanHistoryState {
  scans: Scan[]
  loading: boolean
  error: string | null
  page: number
  total: number
  pages: number
}

/**
 * Hook for fetching and managing scan history
 */
export function useScanHistory() {
  const { data: session } = useSession()
  const [state, setState] = useState<UseScanHistoryState>({
    scans: [],
    loading: false,
    error: null,
    page: 1,
    total: 0,
    pages: 0,
  })

  /**
   * Fetch scans from API
   */
  const fetchScans = useCallback(
    async (page: number = 1, limit: number = 12) => {
      if (!session) {
        return
      }

      setState((prev) => ({ ...prev, loading: true, error: null }))

      try {
        const url = `/api/scans?page=${page}&limit=${limit}&_t=${Date.now()}`
        const response = await fetch(url, { cache: 'no-store' })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(`API Error: ${data.error || response.statusText}`)
        }

        if (data.success) {
          setState((prev) => ({
            ...prev,
            scans: data.data.scans,
            page: data.data.pagination.page,
            total: data.data.pagination.total,
            pages: data.data.pagination.pages,
            loading: false,
          }))
        } else {
          throw new Error(data.error || 'Failed to fetch scans')
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error'

        setState((prev) => ({
          ...prev,
          loading: false,
          error: message,
        }))
      }
    },
    [session]
  )

  /**
   * Go to specific page
   */
  const goToPage = useCallback(
    (page: number) => {
      fetchScans(page)
    },
    [fetchScans]
  )

  /**
   * Add new scan to history (prepend)
   */
  const addScan = useCallback((newScan: Scan) => {
    setState((prev) => ({
      ...prev,
      scans: [newScan, ...prev.scans],
      total: prev.total + 1,
    }))
  }, [])

  /**
   * Remove a scan from history
   */
  const removeScan = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      scans: prev.scans.filter((scan) => scan._id !== id),
      total: Math.max(0, prev.total - 1),
    }))
  }, [])

  /**
   * Fetch scans on mount or when session changes
   */
  useEffect(() => {
    if (session) {
      fetchScans(1)
    }
  }, [session, fetchScans])

  return {
    ...state,
    fetchScans,
    goToPage,
    addScan,
    removeScan,
  }
}
