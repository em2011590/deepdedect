import mongoose from 'mongoose'

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable')
}

/**
 * Mongoose connection singleton
 * Reuses connection across multiple calls in development
 * Ensures single instance in production
 */
let cached = (global as any).mongoose || { conn: null, promise: null }

/**
 * Resolves mongodb+srv:// URIs using Google DNS-over-HTTPS
 * Bypasses restrictive local networks or Docker IPv6 DNS issues
 */
async function resolveMongoSrvWithFallback(uri: string): Promise<string> {
  if (!uri.startsWith('mongodb+srv://')) return uri;

  try {
    const match = uri.match(/^mongodb\+srv:\/\/(?:([^:]+):([^@]*)@)?([^/?]+)(\/[^?]*)?(?:\?(.*))?$/);
    if (!match) return uri;
    const [_, user, pass, hostname, pathname, search] = match;

    // Fetch SRV records
    const srvRes = await fetch(`https://dns.google/resolve?name=_mongodb._tcp.${hostname}&type=SRV`);
    const srvData = await srvRes.json();

    if (!srvData.Answer || srvData.Answer.length === 0) return uri;

    const nodes = srvData.Answer.map((ans: any) => {
      const parts = ans.data.split(' ');
      return `${parts[parts.length - 1].replace(/\.$/, '')}:${parts[parts.length - 2]}`;
    }).join(',');

    // Fetch TXT records
    const txtRes = await fetch(`https://dns.google/resolve?name=${hostname}&type=TXT`);
    const txtData = await txtRes.json();

    let txtOptions = '';
    if (txtData.Answer && txtData.Answer.length > 0) {
      txtOptions = txtData.Answer.map((ans: any) => ans.data.replace(/["']/g, '')).join('&');
    }

    const credentials = user ? `${user}:${pass || ''}@` : '';
    const path = pathname || '/';
    
    let combinedParams = [];
    if (txtOptions) combinedParams.push(txtOptions);
    if (search) combinedParams.push(search);
    if (!combinedParams.some(p => p.includes('tls=') || p.includes('ssl='))) {
      combinedParams.push('tls=true');
    }

    const query = combinedParams.length > 0 ? `?${combinedParams.join('&')}` : '';
    return `mongodb://${credentials}${nodes}${path}${query}`;
  } catch (err) {
    console.error('DoH Fallback failed:', err);
    return uri;
  }
}

/**
 * Connect to MongoDB and return connection instance
 * @returns Promise resolving to mongoose connection
 */
export async function connectDB() {
  // Return existing connection if available
  if (cached.conn) return cached.conn;

  // Create new promise if connection attempt not in progress
  if (!cached.promise) {
    cached.promise = (async () => {
      const dbUri = await resolveMongoSrvWithFallback(MONGODB_URI as string);
      return mongoose.connect(dbUri, {
        bufferCommands: false,
        maxPoolSize: 10,
        family: 4,
      });
    })();
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    cached.promise = null;
    throw error;
  }
}
