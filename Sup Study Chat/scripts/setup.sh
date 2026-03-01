#!/bin/bash
# Setup script for Sup Study Chat development environment

set -e  # Exit on error

echo "======================================"
echo "Sup Study Chat - Development Setup"
echo "======================================"

# Detect OS
OS=$(uname -s)
echo "Operating System: $OS"

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "Error: Python 3 is not installed"
    exit 1
fi

PYTHON_VERSION=$(python3 --version | cut -d' ' -f2)
echo "Python Version: $PYTHON_VERSION"

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "Warning: Node.js is not installed (required for frontend)"
else
    NODE_VERSION=$(node --version)
    echo "Node Version: $NODE_VERSION"
fi

# Backend Setup
echo ""
echo "Setting up Backend..."
cd backend

# Create virtual environment
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies
echo "Installing Python dependencies..."
pip install --upgrade pip setuptools wheel
pip install -r requirements.txt

# Copy env file
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp ../.env.example .env
    echo "Please edit .env with your configuration"
fi

echo "✓ Backend setup complete"

# Frontend Setup
echo ""
echo "Setting up Frontend..."
cd ../frontend

# Install dependencies
if [ ! -d "node_modules" ]; then
    echo "Installing Node.js dependencies..."
    npm install
fi

# Copy env file
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo "Please edit .env with your configuration"
fi

cd ..

echo "✓ Frontend setup complete"

echo ""
echo "======================================"
echo "Setup Complete!"
echo "======================================"
echo ""
echo "Next steps:"
echo "1. Configure backend/.env"
echo "2. Configure frontend/.env"
echo "3. Download models: python scripts/download_models.py"
echo "4. Start backend: cd backend && python src/main.py"
echo "5. Start frontend: cd frontend && npm start"
echo ""
