import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { connectDB } from '@/lib/db'
import '@/models/User' // Import to prevent MissingSchemaError
import Scan from '@/models/Scan'
import { ApiResponse } from '@/types'
import { IScanFactors } from '@/models/Scan'

interface SaveScanBody {
  imageUrl: string
  cloudinaryId: string
  verdict: 'REAL' | 'FAKE' | 'UNCERTAIN'
  authenticityScore: number
  confidence: 'low' | 'medium' | 'high'
  factors: IScanFactors
  processingMs: number
}

/**
 * POST /api/scans
 * Save a completed scan result
 */
export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse>> {
  try {
    // Verify authentication
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Parse request body
    const body: SaveScanBody = await request.json()

    // Validate required fields
    const requiredFields = [
      'imageUrl',
      'cloudinaryId',
      'verdict',
      'authenticityScore',
      'confidence',
      'factors',
      'processingMs',
    ]

    for (const field of requiredFields) {
      if (!(field in body)) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    // Connect to database
    await connectDB()

    // Create new scan record
    const scan = new Scan({
      userId: session.user.id,
      imageUrl: body.imageUrl,
      cloudinaryId: body.cloudinaryId,
      verdict: body.verdict,
      authenticityScore: body.authenticityScore,
      confidence: body.confidence,
      factors: body.factors,
      processingMs: body.processingMs,
    })

    // Save to database
    await scan.save()

    return NextResponse.json(
      {
        success: true,
        data: scan.toObject(),
        message: 'Scan saved successfully',
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Save scan error:', error)

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to save scan',
      },
      { status: 500 }
    )
  }
}

/**
 * GET /api/scans
 * Get scan history for logged-in user with pagination
 */
export async function GET(
  request: NextRequest
): Promise<NextResponse<ApiResponse>> {
  try {
    // Verify authentication
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get pagination parameters
    const { searchParams } = new URL(request.url)
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10))
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '10', 10)))
    const skip = (page - 1) * limit

    // Connect to database
    await connectDB()

    // Get total count
    const total = await Scan.countDocuments({ userId: session.user.id })

    // Get scans with pagination
    const scans = await Scan.find({ userId: session.user.id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean()

    // Calculate pages
    const pages = Math.ceil(total / limit)

    return NextResponse.json(
      {
        success: true,
        data: {
          scans,
          pagination: {
            page,
            limit,
            total,
            pages,
          },
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Get scans error:', error)

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? `${error.message}\n${error.stack}` : 'Failed to fetch scans',
      },
      { status: 500 }
    )
  }
}
