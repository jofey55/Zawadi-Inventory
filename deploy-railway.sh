#!/bin/bash

# ============================================
# Zawadi Inventory - Railway Deployment Script
# ============================================
# This script deploys your app to Railway with PostgreSQL
# Run: bash deploy-railway.sh
# ============================================

set -e  # Exit on any error

echo "============================================"
echo "  Zawadi Inventory - Railway Deployment"
echo "============================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print status
print_status() {
    echo -e "${GREEN}✓${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

# ============================================
# STEP 1: Check if Railway CLI is installed
# ============================================
echo "Step 1: Checking Railway CLI..."

if ! command -v railway &> /dev/null; then
    print_warning "Railway CLI not found. Installing..."
    npm install -g @railway/cli
    
    if ! command -v railway &> /dev/null; then
        print_error "Failed to install Railway CLI"
        echo "Try manually: npm install -g @railway/cli"
        exit 1
    fi
fi

print_status "Railway CLI is installed"

# ============================================
# STEP 2: Check Railway login status
# ============================================
echo ""
echo "Step 2: Checking Railway authentication..."

if ! railway whoami &> /dev/null; then
    print_warning "Not logged in to Railway"
    echo ""
    echo "Opening browser for Railway login..."
    railway login
    
    if ! railway whoami &> /dev/null; then
        print_error "Login failed. Please try again."
        exit 1
    fi
fi

RAILWAY_USER=$(railway whoami 2>/dev/null || echo "unknown")
print_status "Logged in as: $RAILWAY_USER"

# ============================================
# STEP 3: Build the application
# ============================================
echo ""
echo "Step 3: Building application..."

# Ensure we have all dependencies
npm install --legacy-peer-deps 2>/dev/null || npm install

# Run the build
if npm run build; then
    print_status "Build completed successfully"
else
    print_error "Build failed. Check errors above."
    exit 1
fi

# ============================================
# STEP 4: Link to Railway project
# ============================================
echo ""
echo "Step 4: Linking to Railway project..."

# Check if already linked
if railway status &> /dev/null; then
    print_status "Already linked to a Railway project"
else
    print_warning "Not linked to a Railway project"
    echo ""
    echo "Options:"
    echo "  1. Create new project"
    echo "  2. Link to existing project"
    echo ""
    read -p "Choose (1 or 2): " choice
    
    if [ "$choice" = "1" ]; then
        railway init
    else
        echo ""
        echo "Run: railway link"
        echo "Then select your project from the list"
        railway link
    fi
fi

# ============================================
# STEP 5: Set up PostgreSQL database
# ============================================
echo ""
echo "Step 5: Setting up PostgreSQL database..."
echo ""
print_warning "IMPORTANT: You need a PostgreSQL database on Railway"
echo ""
echo "If you haven't added PostgreSQL to your Railway project:"
echo "  1. Go to your Railway dashboard"
echo "  2. Click '+ New' in your project"
echo "  3. Select 'Database' → 'Add PostgreSQL'"
echo "  4. Railway will automatically set DATABASE_URL"
echo ""
read -p "Press Enter when PostgreSQL is set up on Railway..."

# ============================================
# STEP 6: Set environment variables
# ============================================
echo ""
echo "Step 6: Setting environment variables..."

# Set NODE_ENV
railway variables set NODE_ENV=production 2>/dev/null || print_warning "Could not set NODE_ENV (may already exist)"

print_status "Environment variables configured"
echo ""
echo "Note: DATABASE_URL is automatically set by Railway PostgreSQL addon"

# ============================================
# STEP 7: Deploy to Railway
# ============================================
echo ""
echo "Step 7: Deploying to Railway..."
echo ""

if railway up --detach; then
    print_status "Deployment initiated!"
else
    print_error "Deployment failed"
    echo ""
    echo "Common fixes:"
    echo "  - Ensure you have a valid railway.json or Procfile"
    echo "  - Check that package.json has a 'start' script"
    echo "  - Verify DATABASE_URL is set in Railway dashboard"
    exit 1
fi

# ============================================
# STEP 8: Generate domain
# ============================================
echo ""
echo "Step 8: Generating public domain..."

railway domain 2>/dev/null || print_warning "Domain may already exist"

# ============================================
# STEP 9: Run database migrations
# ============================================
echo ""
echo "Step 9: Running database migrations..."
echo ""
print_warning "After deployment completes, run migrations with:"
echo "  railway run npm run db:push"
echo ""
echo "Or seed the database with:"
echo "  railway run npx tsx server/seed.ts"

# ============================================
# STEP 10: Final status
# ============================================
echo ""
echo "============================================"
echo "  Deployment Complete!"
echo "============================================"
echo ""

# Get the domain
echo "Your app will be available at:"
railway domain 2>/dev/null || echo "(Run 'railway domain' to see your URL)"

echo ""
echo "Useful commands:"
echo "  railway logs          - View deployment logs"
echo "  railway open          - Open app in browser"
echo "  railway status        - Check deployment status"
echo "  railway run <cmd>     - Run commands with Railway env"
echo ""
print_status "Done! Check Railway dashboard for deployment progress."
