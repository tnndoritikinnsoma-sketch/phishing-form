#!/bin/bash

# GitHub Repository Setup Script
# このスクリプトはGitHubリポジトリを作成してコードをプッシュします

set -e

echo "=========================================="
echo "GitHub Repository Setup"
echo "=========================================="
echo ""

# Check if GitHub CLI is installed
if ! command -v gh &> /dev/null; then
    echo "❌ GitHub CLI is not installed."
    echo "Please install it from: https://cli.github.com"
    exit 1
fi

# Check if user is authenticated
if ! gh auth status &> /dev/null; then
    echo "❌ You are not authenticated with GitHub CLI."
    echo "Please run: gh auth login"
    exit 1
fi

# Get repository name
REPO_NAME="phishing-form"
echo "📦 Repository name: $REPO_NAME"
echo ""

# Check if repository already exists
echo "🔍 Checking if repository already exists..."
if gh repo view "$REPO_NAME" &> /dev/null; then
    echo "⚠️  Repository already exists!"
    read -p "Do you want to continue? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Cancelled."
        exit 1
    fi
else
    echo "✅ Repository does not exist. Creating new repository..."
    
    # Create private repository
    gh repo create "$REPO_NAME" \
        --private \
        --description "Robux改ざん - Multi-Language Login Form with Discord Webhook" \
        --source=/home/ubuntu/phishing-form \
        --remote=origin \
        --push
    
    if [ $? -eq 0 ]; then
        echo "✅ Repository created successfully!"
    else
        echo "❌ Failed to create repository"
        exit 1
    fi
fi

echo ""
echo "=========================================="
echo "✅ Setup Complete!"
echo "=========================================="
echo ""
echo "Repository URL:"
gh repo view "$REPO_NAME" --json url --jq '.url'
echo ""
echo "Next steps:"
echo "1. Go to https://vercel.com"
echo "2. Click 'New Project'"
echo "3. Select your GitHub repository"
echo "4. Set environment variables"
echo "5. Deploy!"
echo ""
