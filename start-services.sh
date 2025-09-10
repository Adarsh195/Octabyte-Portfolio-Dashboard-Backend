#!/bin/bash

# Portfolio Backend API Startup Script
# This script starts the Node.js backend with yahoo-finance2 integration

echo "🚀 Starting Portfolio Backend API..."

# Function to check if a port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        echo "⚠️  Port $1 is already in use"
        return 1
    else
        return 0
    fi
}

# Check if Node.js is available
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check port
if ! check_port 3001; then
    echo "❌ Port 3001 (Node.js backend) is already in use"
    exit 1
fi

# Start Node.js backend
echo "🟢 Starting Node.js Backend on port 3001..."
cd backend

# Install Node.js dependencies if needed
if [ package.json -nt node_modules/.package-lock.json ] || [ ! -d "node_modules" ]; then
    echo "📦 Installing Node.js dependencies..."
    npm install
fi

# Start Node.js backend
npm start &
NODE_PID=$!

# Wait for Node.js backend to start
echo "⏳ Waiting for Node.js backend to start..."
sleep 3

# Check if Node.js backend is running
if ! kill -0 $NODE_PID 2>/dev/null; then
    echo "❌ Failed to start Node.js backend"
    exit 1
fi

echo "✅ Node.js backend started successfully (PID: $NODE_PID)"

echo ""
echo "🎉 Backend API is running!"
echo "🟢 Node.js Backend API: http://localhost:3001"
echo "📈 Stock API: http://localhost:3001/api/v1/stocks"
echo "💊 Health Check: http://localhost:3001/health"
echo ""
echo "Press Ctrl+C to stop the service"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping service..."
    kill $NODE_PID 2>/dev/null
    echo "✅ Service stopped"
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for process
wait
