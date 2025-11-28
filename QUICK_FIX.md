# Quick Fix for Windows tsx/ts-node Issue

## The Problem
Windows has issues with ESM loaders (tsx/ts-node) when using `"type": "module"` in package.json.

## Solution: Use a Build Step

### Option 1: Compile First (Recommended)
1. Install esbuild globally or use the local one:
   ```bash
   npm install --save-dev esbuild
   ```

2. Add a build script to `package.json`:
   ```json
   "build:server": "esbuild server/index.ts --bundle --platform=node --outfile=dist/server.js --format=esm --external:express --external:mongoose --external:socket.io",
   "dev:server": "npm run build:server && node dist/server.js"
   ```

### Option 2: Use Node 20+ (Best Long-term)
Upgrade to Node.js 20 or 22, which has better ESM support:
```bash
# Using nvm (if installed)
nvm install 20
nvm use 20
```

### Option 3: Remove "type": "module" (Quick Fix)
1. Remove `"type": "module"` from package.json
2. Change all imports to use `.js` extensions
3. Use CommonJS require syntax

### Option 4: Use ts-node with CommonJS
Change tsconfig.json to use CommonJS:
```json
{
  "compilerOptions": {
    "module": "CommonJS",
    "moduleResolution": "node"
  }
}
```

Then use: `ts-node server/index.ts`

## Current Setup
The project is currently configured to use `nodemon` with `ts-node/esm`. If this still doesn't work, try one of the options above.

## For Mobile App
The mobile app should work fine. The warnings about Android SDK are expected if you don't have Android Studio installed. You can:
- Use Expo Go app on your phone (scan QR code)
- Press `w` to open in web browser
- Install Android Studio if you want to use Android emulator

