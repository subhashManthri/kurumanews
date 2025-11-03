#!/bin/bash

# Kuruma News Website - Installation Script

echo "🚀 Setting up Kuruma News Website..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

# Check if MongoDB is installed
if ! command -v mongod &> /dev/null; then
    echo "⚠️ MongoDB is not installed. Please install MongoDB."
    echo "Visit: https://docs.mongodb.com/manual/installation/"
fi

echo "📦 Installing root dependencies..."
npm install

echo "📦 Installing client dependencies..."
cd client
npm install
cd ..

echo "📦 Installing server dependencies..."
cd server
npm install
cd ..

# Copy environment files
echo "📝 Setting up environment files..."
cp server/.env.example server/.env
cp client/.env.example client/.env

echo "✅ Installation complete!"
echo ""
echo "📋 Next steps:"
echo "1. Edit server/.env with your configuration"
echo "2. Edit client/.env with your configuration"
echo "3. Start MongoDB service"
echo "4. Run 'npm run dev' to start development servers"
echo ""
echo "🔧 Configuration needed:"
echo "- MongoDB connection string"
echo "- JWT secret key"
echo "- Social media app credentials (Google, Facebook, Twitter, Instagram)"
echo "- Email service configuration (optional)"
echo ""
echo "📚 For detailed setup instructions, see README.md"