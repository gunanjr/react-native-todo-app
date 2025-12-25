#!/bin/bash

# Setup script for React Native Todo App
# Run this after cloning the repository

echo "🚀 Setting up React Native Todo App..."

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js found: $(node -v)"

# Install npm dependencies
echo "📦 Installing npm dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ npm install failed"
    exit 1
fi

echo "✅ npm dependencies installed"

# iOS setup (only on macOS)
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "🍎 Detected macOS, setting up iOS..."
    
    # Check if CocoaPods is installed
    if ! command -v pod &> /dev/null; then
        echo "⚠️  CocoaPods not found. Installing CocoaPods..."
        sudo gem install cocoapods
    fi
    
    echo "✅ CocoaPods found: $(pod --version)"
    
    # Install pods
    echo "📦 Installing iOS pods..."
    cd ios && pod install && cd ..
    
    if [ $? -eq 0 ]; then
        echo "✅ iOS pods installed successfully"
    else
        echo "⚠️  Pod install failed. You may need to run 'cd ios && pod install' manually"
    fi
else
    echo "⏭️  Skipping iOS setup (not on macOS)"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "📱 To run the app:"
echo ""
echo "For iOS (macOS only):"
echo "  npm run ios"
echo ""
echo "For Android:"
echo "  npm run android"
echo ""
echo "See README_SETUP.md for detailed instructions."
