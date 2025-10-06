#!/bin/bash

echo "🎨 Testing all favicon variants..."
echo ""

# Build the main plugin first
echo "📦 Building main plugin..."
cd ..
npm install
npm run build
cd example

echo ""
echo "📦 Installing example dependencies..."
npm install

echo ""
echo "🔧 Building all variants..."

echo ""
echo "1️⃣ Building Production (no variant)..."
npm run build

echo ""
echo "2️⃣ Building Staging (yellow border)..."
npm run build:staging

echo ""
echo "3️⃣ Building Development (red DEV badge)..."
npm run build:development

echo ""
echo "4️⃣ Building Testing (purple tint)..."
npm run build:testing

echo ""
echo "✅ All builds complete!"
echo ""
echo "📂 Generated directories:"
ls -la | grep "dist-"

echo ""
echo "🔍 To compare favicons, check these files:"
echo "  - dist-production/public/favicon-32x32.png"
echo "  - dist-staging/public/favicon-32x32.png"
echo "  - dist-development/public/favicon-32x32.png"
echo "  - dist-testing/public/favicon-32x32.png"

echo ""
echo "🌐 To test in browser:"
echo "  npx serve dist-staging    # Or any other dist directory"