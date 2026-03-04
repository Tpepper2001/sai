#!/bin/bash
# ScholarFetch AI — Start frontend + backend together

echo "🚀 Starting ScholarFetch AI..."

# Check for .env
if [ ! -f "../.env" ]; then
  echo "⚠️  Warning: .env file not found. Copy .env.example and fill in your credentials."
fi

# Install server deps if needed
if [ ! -d "../server/node_modules" ]; then
  echo "📦 Installing server dependencies..."
  (cd ../server && npm install)
fi

# Install frontend deps if needed
if [ ! -d "../frontend/node_modules" ]; then
  echo "📦 Installing frontend dependencies..."
  (cd ../frontend && npm install)
fi

echo ""
echo "✅ Starting backend on http://localhost:5000"
echo "✅ Starting frontend on http://localhost:3000"
echo ""

# Start both in parallel
(cd ../server && npm run dev) &
(cd ../frontend && npm start) &

wait
