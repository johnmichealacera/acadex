#!/bin/bash

echo "🎓 Teacher Dashboard MVP Setup"
echo "================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16 or higher."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install

# Return to root
cd ..

echo ""
echo "🎉 Dependencies installed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Set up your PostgreSQL database"
echo "2. Copy backend/env.example to backend/.env and update with your database credentials"
echo "3. Run: cd backend && npm run db:setup"
echo "4. Start the application: npm run dev"
echo ""
echo "🔐 Demo account:"
echo "   Email: demo@teacher.com"
echo "   Password: password123"
echo ""
echo "📖 See README.md for detailed instructions" 