import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { connectDB } from '@/lib/db'
import Scan from '@/models/Scan'
import { ApiResponse } from '@/types'
import cloudinary from '@/lib/cloudinary'

/**
 * GET /api/scans/[id]
 * Get a single scan by ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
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

    // Connect to database
    await connectDB()

    // Get params
    const { id } = await params

    // Get scan
    const scan = await Scan.findOne({
      _id: id,
      userId: session.user.id, // Ensure user owns this scan
    }).lean()

    if (!scan) {
      return NextResponse.json(
        { success: false, error: 'Scan not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(
      {
        success: true,
        data: scan,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Get scan error:', error)

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch scan',
      },
      { status: 500 }
    )
  }
}

/**
 * DELETE /api/scans/[id]
 * Delete a scan and its associated Cloudinary image
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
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

    // Connect to database
    await connectDB()

    // Get params
    const { id } = await params

    // Find the scan to get Cloudinary ID and verify ownership
    const scan = await Scan.findOne({
      _id: id,
      userId: session.user.id,
    })

    if (!scan) {
      return NextResponse.json(
        { success: false, error: 'Scan not found or unauthorized' },
        { status: 404 }
      )
    }

    // Delete image from Cloudinary if cloudinaryId exists
    if (scan.cloudinaryId) {
      try {
        await cloudinary.uploader.destroy(scan.cloudinaryId)
      } catch (cloudinaryError) {
        console.error('Cloudinary deletion error:', cloudinaryError)
        // We continue deleting the scan record even if image deletion fails
      }
    }

    // Delete from database
    await Scan.deleteOne({ _id: id })

    return NextResponse.json(
      { success: true, message: 'Scan deleted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Delete scan error:', error)

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to delete scan',
      },
      { status: 500 }
    )
  }
}
