#!/bin/bash
# BuildFlow — Start Script
# Run this from the project root: bash start.sh

echo ""
echo "╔══════════════════════════════════════╗"
echo "║       🚀 BuildFlow Website Builder   ║"
echo "╚══════════════════════════════════════╝"
echo ""

# Check if MongoDB is running
if ! pgrep mongod > /dev/null; then
  echo "⚠️  MongoDB not running. Attempting to start..."
  if command -v mongod &> /dev/null; then
    mongod --fork --logpath /tmp/mongod.log --dbpath /data/db 2>/dev/null || \
    mongod --fork --logpath /tmp/mongod.log --dbpath $HOME/data/db 2>/dev/null || \
    mkdir -p $HOME/mongodb-data && mongod --fork --logpath /tmp/mongod.log --dbpath $HOME/mongodb-data 2>/dev/null
    echo "✅ MongoDB started"
  else
    echo "❌ MongoDB not found. Install: https://www.mongodb.com/try/download/community"
    echo "   Or use MongoDB Atlas (update MONGODB_URI in backend/.env)"
    echo ""
  fi
else
  echo "✅ MongoDB running"
fi

# Start backend
echo "🔵 Starting backend on http://localhost:5000 ..."
cd "$(dirname "$0")/backend"
npm start &
BACKEND_PID=$!

sleep 2

# Start frontend
echo "🟢 Starting frontend on http://localhost:3000 ..."
cd "$(dirname "$0")/frontend"
npm start &
FRONTEND_PID=$!

echo ""
echo "✅ BuildFlow is starting!"
echo ""
echo "  Frontend: http://localhost:3000"
echo "  Backend:  http://localhost:5000"
echo "  Published sites: http://localhost:5000/site/<subdomain>"
echo ""
echo "Press Ctrl+C to stop both servers."
echo ""

# Wait and handle exit
trap "echo 'Stopping...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM
wait
