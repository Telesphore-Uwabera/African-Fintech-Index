#!/bin/bash

echo "🚀 Starting Render build process..."

# Navigate to backend directory
cd backend

echo "📦 Installing dependencies..."
npm install

echo "🔨 Building TypeScript..."
npm run build

echo "✅ Build completed! Checking dist folder..."
ls -la dist/

echo "📁 Contents of dist folder:"
if [ -d "dist" ]; then
    echo "✅ dist folder exists"
    ls -la dist/
    if [ -f "dist/index.js" ]; then
        echo "✅ dist/index.js exists"
        echo "📏 File size: $(wc -c < dist/index.js) bytes"
    else
        echo "❌ dist/index.js missing!"
        exit 1
    fi
else
    echo "❌ dist folder missing!"
    exit 1
fi

echo "🎉 Build successful!"
