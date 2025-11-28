# Setup Instructions

## Fixed Issues

### 1. Expo Package Versions
Updated all Expo packages to match SDK 52:
- `expo-asset`: ~11.0.5
- `expo-splash-screen`: ~0.29.24
- `react-native`: 0.76.9
- `react-native-maps`: 1.18.0
- `expo-notifications`: ~0.29.14
- `expo-document-picker`: ~13.0.3

### 2. Windows Path Issue with tsx
The error `ERR_UNSUPPORTED_ESM_URL_SCHEME` on Windows is a known issue with tsx. 

**Solution Options:**

#### Option A: Use node with ts-node (Recommended for Windows)
```bash
npm install --save-dev ts-node
```

Then update `package.json`:
```json
"dev:server": "node --loader ts-node/esm server/index.ts"
```

#### Option B: Use tsx with explicit config
The current setup should work, but if you still get errors, try:
```bash
npm run dev:server
```

If it still fails, use Option A.

## Installation Steps

### 1. Install Root Dependencies
```bash
npm install
```

### 2. Install Mobile Dependencies
```bash
cd mobile
npm install
cd ..
```

### 3. Create .env File
Create a `.env` file in the root directory:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/school_db
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:19006
```

### 4. Start MongoDB
Make sure MongoDB is running locally or update `MONGODB_URI` to your MongoDB Atlas connection string.

### 5. Start Backend Server
```bash
npm run dev:server
```

### 6. Start Mobile App
In a new terminal:
```bash
cd mobile
npm start
```

Then:
- Press `w` to open in web browser
- Scan QR code with Expo Go app on your phone
- Press `a` for Android (requires Android SDK setup)

## Android SDK Setup (Optional)

If you want to run on Android emulator:
1. Install Android Studio
2. Set `ANDROID_HOME` environment variable
3. Add Android SDK tools to PATH

## Troubleshooting

### tsx Windows Error
If you get the `ERR_UNSUPPORTED_ESM_URL_SCHEME` error:
1. Install ts-node: `npm install --save-dev ts-node`
2. Update package.json script to use ts-node instead of tsx
3. Or use: `node --loader ts-node/esm server/index.ts`

### Expo Package Warnings
Run `npx expo install --fix` in the mobile directory to automatically fix package versions.

### MongoDB Connection
Make sure MongoDB is running:
- Local: `mongod` (if installed locally)
- Atlas: Update `MONGODB_URI` in `.env`

