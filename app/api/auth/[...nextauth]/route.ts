import NextAuth, { type NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import { connectDB } from '@/lib/db'
import User, { IUser } from '@/models/User'

/**
 * Extend NextAuth session type to include user ID
 */
declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      image?: string | null
    }
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
  }
}

/**
 * NextAuth configuration
 */
const authOptions: NextAuthOptions = {
  providers: [
    /**
     * Credentials provider for email/password auth
     */
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password are required')
        }

        try {
          await connectDB()

          // Find user and explicitly select password field
          const user = (await User.findOne({ email: credentials.email }).select('+password')) as IUser | null

          if (!user) {
            throw new Error('Invalid credentials')
          }

          // Compare password
          const isPasswordValid = await user.comparePassword(credentials.password)

          if (!isPasswordValid) {
            throw new Error('Invalid credentials')
          }

          // Return user object for session
          return {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            image: user.image,
          }
        } catch (error) {
          console.error('Credentials auth error:', error)
          throw new Error('Authentication failed')
        }
      },
    }),

    /**
     * Google OAuth provider (optional)
     */
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [
          GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            allowDangerousEmailAccountLinking: true,
          }),
        ]
      : []),
  ],

  /**
   * Callbacks for session management
   */
  callbacks: {
    /**
     * Handle sign-in event
     * For OAuth, upsert user in database
     */
    async signIn({ user, account }) {
      try {
        await connectDB()

        if (account?.provider === 'google') {
          // Upsert user for Google OAuth
          const existingUser = await User.findOne({ email: user.email })

          if (!existingUser) {
            // Create new user from OAuth
            await User.create({
              name: user.name,
              email: user.email,
              image: user.image,
              provider: 'google',
            })
          } else if (existingUser.provider === 'credentials') {
            // User exists with credentials, link OAuth
            existingUser.provider = 'google'
            existingUser.image = user.image || existingUser.image
            await existingUser.save()
          }
        }

        return true
      } catch (error) {
        console.error('Sign-in callback error:', error)
        return false
      }
    },

    /**
     * Modify JWT token
     */
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      
      // Ensure token.id is the MongoDB _id for OAuth users (24 hex characters)
      if (token.email && token.id && token.id.length !== 24) {
        try {
          await connectDB()
          const dbUser = await User.findOne({ email: token.email })
          if (dbUser) {
            token.id = dbUser._id.toString()
          }
        } catch (error) {
          console.error('JWT DB fetch error:', error)
        }
      }
      
      return token
    },

    /**
     * Modify session object
     */
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
      }
      return session
    },
  },

  /**
   * Session configuration
   */
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  /**
   * JWT configuration
   */
  jwt: {
    secret: process.env.NEXTAUTH_SECRET,
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  /**
   * Pages
   */
  pages: {
    signIn: '/auth/login',
    error: '/auth/login',
  },

  /**
   * Debug mode (disable in production)
   */
  debug: process.env.NODE_ENV === 'development',
}

export const handler = NextAuth(authOptions)

export { handler as GET, handler as POST, authOptions }
