#!/bin/bash
# Script to set up GitHub remote and push commits

# Check if GitHub CLI is available
if command -v gh &> /dev/null; then
  echo "GitHub CLI found. Creating repository..."
  gh repo create boilerplate --public --source=. --remote=origin --push
else
  echo "GitHub CLI not found. Please create the repository manually:"
  echo "1. Go to https://github.com/new"
  echo "2. Create a repository named 'boilerplate'"
  echo "3. Then run: git remote add origin https://github.com/reneang17/boilerplate.git"
  echo "4. Then run: git push -u origin master"
fi

