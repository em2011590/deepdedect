# DeepScan — AI Deepfake Face Detector

A production-ready Next.js 14 full-stack application that detects deepfakes using advanced AI. Combines client-side TensorFlow.js ML with MongoDB persistence, Cloudinary storage, and NextAuth.js authentication.

## Features

- 🤖 **5-Layer Deepfake Detection Algorithm** — Analyzes facial landmarks, texture frequency, eye blinks, color/lighting, and compression artifacts
- 🔐 **NextAuth.js Authentication** — Email/password + Google OAuth
- ☁️ **Cloudinary Integration** — Secure image uploads (free tier)
- 💾 **MongoDB/Mongoose** — Persistent scan history with user association
- 🎨 **Beautiful 3D + Animated UI** — Three.js hero, Framer Motion animations, Tailwind CSS dark mode
- 🚀 **100% Client-Side Processing** — All ML inference runs in the browser via TensorFlow.js
- 📊 **Detailed Result Visualization** — Confidence rings, factor breakdowns, landmark overlays

---

## Tech Stack

### Framework & Language
- **Next.js 14** (App Router, TypeScript)
- **React 18** + **React DOM 18**
- **TypeScript** (strict mode)

### Authentication
- **NextAuth.js** v4 (credentials + Google provider)
- **bcryptjs** (password hashing)

### Database
- **MongoDB** (Atlas free tier recommended)
- **Mongoose** v8+ (ODM with TypeScript support)

### Storage
- **Cloudinary** (free tier — image uploads)
- **next-cloudinary** (React components)

### AI / ML
- **TensorFlow.js** (@tensorflow/tfjs, @tensorflow/tfjs-backend-webgl)
- **TensorFlow Models** (face-detection, face-landmarks-detection)
- **@vladmandic/face-api** (advanced face analysis)

### 3D & Animation
- **Three.js** + **@react-three/fiber**
- **@react-three/drei** (orbital controls, utilities)
- **@react-three/postprocessing** (bloom, glitch effects)
- **Framer Motion** (React animations)
- **GSAP** (timeline animations)

### UI & Styling
- **TailwindCSS** (dark mode with class strategy)
- **PostCSS** + **Autoprefixer**
- **@radix-ui** (accessible components)
- **lucide-react** (SVG icons)
- **clsx** + **tailwind-merge** (class utilities)
- **react-hot-toast** (notifications)

### Image & Video
- **react-webcam** (live camera capture)
- **browser-image-compression** (client-side image optimization)
- **@ffmpeg/ffmpeg** (video frame extraction if needed)

---

## Installation & Setup

### 1. Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB Atlas account (free tier)
- Cloudinary account (free tier)

### 2. Clone & Install

```bash
git clone <repo-url>
cd faceframeworke
npm install
```

### 3. Cloudinary Setup

1. **Create free account** at [cloudinary.com](https://cloudinary.com/console)
2. **Create upload preset**:
   - Dashboard → Settings → Upload → Add upload preset
   - Name: `deepscan_unsigned`
   - Signing mode: **Unsigned**
   - Folder: `deepscan`
   - Allowed formats: `jpg, png, webp`
   - Max file size: `5 MB`
3. **Copy credentials to .env.local**:
   - `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` (from dashboard)
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`

### 4. MongoDB Setup

1. **Create free cluster** at [mongodb.com/atlas](https://mongodb.com/atlas)
2. **Add database user**:
   - Database Access → Add user (readWrite on `faceframork_db` database)
   - Choose "Password" authentication
3. **Allow network access**:
   - Network Access → Add IP Address → Allow 0.0.0.0/0 (for dev)
4. **Get connection string**:
   - Connect → Drivers → Copy SRV string
   - Paste into `.env.local` as `MONGODB_URI`

### 5. Environment Variables

Create `.env.local` in project root:

```env
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_here_change_in_production

# Cloudinary Configuration
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=deepscan_unsigned

# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/faceframork_db?appName=Cluster0

# Google OAuth (Optional)
# GOOGLE_CLIENT_ID=your_client_id
# GOOGLE_CLIENT_SECRET=your_client_secret
```

**Generate a secure NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### 6. Start Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
app/
├── layout.tsx                # Root layout with SessionProvider
├── page.tsx                  # Landing page (Hero3D)
├── globals.css               # Global Tailwind styles
├── api/
│   ├── auth/
│   │   ├── [...nextauth]/route.ts      # NextAuth handler
│   │   └── register/route.ts            # Email registration
│   ├── upload/route.ts                  # Image upload to Cloudinary
│   └── scans/
│       ├── route.ts                     # GET/POST scan history
│       └── [id]/route.ts               # GET single scan
├── auth/
│   ├── login/page.tsx         # Login form
│   └── register/page.tsx      # Register form
├── scan/page.tsx              # Main detection page (protected)
└── dashboard/page.tsx         # Scan history (protected)

components/
├── Auth/
│   ├── LoginForm.tsx
│   └── RegisterForm.tsx
├── Scanner/
│   ├── CloudinaryUploader.tsx # CldUploadWidget integration
│   └── ImageUploader.tsx
├── Hero3D/index.tsx           # 3D rotating head + particles
├── ResultCard/index.tsx       # Verdict + scores display
├── FeatureMap/index.tsx       # Facial landmark visualization
├── ConfidenceRing/index.tsx   # Animated SVG ring
├── EducationPanel/index.tsx   # Info overlays
└── Dashboard/
    ├── ScanHistoryList.tsx
    └── ScanCard.tsx

lib/
├── db.ts                      # Mongoose singleton connection
├── cloudinary.ts              # Cloudinary server config
├── deepfakeDetector.ts        # 5-layer ML pipeline
└── featureExtractor.ts        # Face landmark extraction

models/
├── User.ts                    # Mongoose User schema
└── Scan.ts                    # Mongoose Scan schema

hooks/
├── useFaceDetection.ts
├── useDeepfakeScore.ts
└── useScanHistory.ts

types/
└── index.ts                   # Shared TypeScript types
```

---

## API Endpoints

### Authentication
- `POST /api/auth/register` — Create new user (email, password, name)
- `POST /api/auth/[...nextauth]` — NextAuth handler (signIn, signOut, etc.)

### Image Upload
- `POST /api/upload` — Upload image to Cloudinary (returns URL + public ID)

### Scans
- `GET /api/scans?page=1&limit=12` — Get paginated scan history for logged-in user
- `POST /api/scans` — Save completed scan result to MongoDB
- `GET /api/scans/[id]` — Get single scan details

---

## How Deepfake Detection Works

The 5-layer algorithm analyzes:

1. **Landmark Geometry** (25%) — Facial feature point alignment & symmetry
2. **Texture Frequency** (30%) — DCT-based frequency analysis for artifacts
3. **Eye Blink Temporal** (20%) — Temporal consistency (0.5x weight for single images)
4. **Color & Lighting** (15%) — Color channel independence, shadow consistency
5. **Compression Artifacts** (10%) — JPEG/H.264 compression detection

**Verdict Rules:**
- `REAL` — Score < 25 (high confidence)
- `FAKE` — Score > 75 (high confidence)
- `UNCERTAIN` — 35 < Score < 65 (low confidence)

**Confidence Levels:**
- `high` — Score < 25 or > 75
- `medium` — Score < 35 or > 65
- `low` — Otherwise (UNCERTAIN verdict)

---

## Authentication Flow

### Email/Password (Credentials Provider)
1. User signs up at `/auth/register`
2. Password hashed with bcryptjs (12 rounds)
3. User created in MongoDB
4. On login, credentials provider compares hash & returns user object
5. JWT token issued by NextAuth

### Google OAuth
1. User clicks "Continue with Google" on login page
2. OAuth consent flow
3. On first sign-in, user automatically created in MongoDB
4. Subsequent logins retrieve existing user

### Protected Routes
- `/scan` — Scan page (requires session)
- `/dashboard` — Scan history (requires session)
- Redirects unauthenticated users to `/auth/login`

---

## Building for Production

### 1. Build the project
```bash
npm run build
```

### 2. Update environment variables
- Set `NEXTAUTH_URL` to your production domain
- Generate new `NEXTAUTH_SECRET` with `openssl rand -base64 32`
- Update Cloudinary credentials if using separate account
- Ensure MongoDB connection is from allowlisted IPs

### 3. Deploy to Vercel (recommended)
```bash
vercel deploy --prod
```

Or use your preferred hosting (AWS, Netlify, Railway, etc.).

---

## Dark Mode

The app uses Tailwind CSS dark mode with the **class strategy**. Toggle with:
```js
document.documentElement.classList.toggle('dark')
```

All components respect `prefers-reduced-motion` for accessibility.

---

## Troubleshooting

### MongoDB Connection Error
- Ensure cluster is running
- Check MONGODB_URI format (SRV connection string)
- Verify IP is allowlisted (Network Access → Add IP)
- Check database user exists with correct password

### Cloudinary Upload Fails
- Verify `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` matches your preset name
- Ensure folder `deepscan` exists in preset settings
- Check file size is under 5MB

### TensorFlow Models Fail to Load
- Models download from CDN on first inference (can take 30s)
- Check browser console for 404 errors
- Ensure WebGL is enabled in browser

### NextAuth Session Not Persisting
- Verify `NEXTAUTH_SECRET` is set (same value on all deployments)
- Check cookies are enabled in browser
- Ensure `NEXTAUTH_URL` matches your deployment URL

---

## Performance Tips

- **Images**: Use Cloudinary auto-format/quality optimization
- **ML Models**: Cache models in IndexedDB after first load
- **Database**: Add indexes on `userId`, `createdAt` for faster queries
- **Bundling**: TensorFlow.js is ~6MB gzipped; consider lazy loading

---

## Future Enhancements

- Video submission support (frame-by-frame analysis)
- Batch scanning API
- Custom model training on user datasets
- Real-time webcam detection with confidence meter
- Export scan reports as PDF
- Team/organization management
- Advanced analytics dashboard

---

## License

MIT

---

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review [NextAuth.js docs](https://next-auth.js.org/)
3. Check [TensorFlow.js face detection guide](https://github.com/tensorflow/tfjs-models/tree/master/face-detection)
4. See [Cloudinary Next.js integration](https://next.cloudinary.dev/)
