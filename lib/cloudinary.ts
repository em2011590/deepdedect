import { v2 as cloudinary } from 'cloudinary'

/**
 * Initialize Cloudinary with credentials from environment variables
 */
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

/**
 * Export configured Cloudinary instance for server-side operations
 */
export default cloudinary
