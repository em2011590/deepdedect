import mongoose, { Schema, Document } from 'mongoose'
import bcrypt from 'bcryptjs'

/**
 * User document interface
 * Represents a registered user in the system
 */
export interface IUser extends Document {
  name: string
  email: string
  password?: string // Undefined for OAuth users
  image?: string
  provider: 'credentials' | 'google'
  createdAt: Date
  updatedAt: Date
  comparePassword(candidatePassword: string): Promise<boolean>
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      select: false, // Don't include by default in queries
    },
    image: String,
    provider: {
      type: String,
      enum: ['credentials', 'google'],
      default: 'credentials',
    },
  },
  {
    timestamps: true,
  }
)

/**
 * Hash password before saving (only for credentials provider)
 */
UserSchema.pre('save', async function () {
  // Skip if password wasn't modified or provider is OAuth
  if (!this.isModified('password') || !this.password || this.provider !== 'credentials') {
    return
  }

  try {
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
  } catch (error) {
    throw error
  }
})

/**
 * Method to compare password for authentication
 */
UserSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  if (!this.password) {
    return false
  }
  return bcrypt.compare(candidatePassword, this.password)
}

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema)
