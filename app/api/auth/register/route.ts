import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import User from '@/models/User'
import { ApiResponse } from '@/types'
import bcrypt from 'bcryptjs'

interface RegisterBody {
  name: string
  email: string
  password: string
}

/**
 * POST /api/auth/register
 * Create a new user account
 */
export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    const body: RegisterBody = await request.json()

    // Validate required fields
    if (!body.name || !body.email || !body.password) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Validate password strength
    if (body.password.length < 8) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 8 characters' },
        { status: 400 }
      )
    }

    // Try to connect to database
    try {
      await connectDB()

      // Check if user already exists
      const existingUser = await User.findOne({ email: body.email })

      if (existingUser) {
        return NextResponse.json(
          { success: false, error: 'Email already registered' },
          { status: 409 }
        )
      }

      // Create new user
      const newUser = new User({
        name: body.name,
        email: body.email,
        password: body.password,
        provider: 'credentials',
      })

      await newUser.save()

      return NextResponse.json(
        {
          success: true,
          message: 'User registered successfully',
        },
        { status: 201 }
      )
    } catch (dbError) {
      // If MongoDB fails, provide helpful error message
      console.error('Database connection error:', dbError)

      const errorMessage = dbError instanceof Error ? dbError.message : 'Unknown error'

      if (errorMessage.includes('EREFUSED') || errorMessage.includes('connect')) {
        return NextResponse.json(
          {
            success: false,
            error:
              'Database connection failed. Please check that MongoDB is accessible. Check your network settings or MongoDB Atlas Network Access list.',
          },
          { status: 503 }
        )
      }

      throw dbError
    }
  } catch (error) {
    console.error('Registration error:', error)

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Registration failed',
      },
      { status: 500 }
    )
  }
}
