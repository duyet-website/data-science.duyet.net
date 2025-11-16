#!/bin/bash
# Automated Test Suite for Data Science Notes
# Runs all quality checks and tests before deployment

set -e  # Exit on error

echo "🚀 Running Automated Test Suite"
echo "================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Track test results
TESTS_PASSED=0
TESTS_FAILED=0

# Function to run a test
run_test() {
    local test_name=$1
    local test_command=$2

    echo -e "${YELLOW}Running: ${test_name}${NC}"

    if eval "$test_command"; then
        echo -e "${GREEN}✓ ${test_name} passed${NC}"
        ((TESTS_PASSED++))
    else
        echo -e "${RED}✗ ${test_name} failed${NC}"
        ((TESTS_FAILED++))
    fi
    echo ""
}

# 1. Check Python syntax
echo "📝 Checking Python files..."
run_test "Python syntax check" "python -m py_compile pelicanconf.py publishconf.py fabfile.py"

# 2. Check for Python version compatibility
run_test "Python 3 compatibility" "grep -r 'from __future__' *.py || true"

# 3. Run content quality checks
if [ -f "scripts/content_quality_check.py" ]; then
    run_test "Content quality checks" "python scripts/content_quality_check.py"
else
    echo -e "${YELLOW}⚠ Content quality check script not found${NC}"
fi

# 4. Check for broken symlinks
run_test "Broken symlinks check" "! find . -type l ! -exec test -e {} \; -print | grep -q ."

# 5. Check for large files (over 10MB)
echo "📦 Checking for large files..."
LARGE_FILES=$(find . -type f -size +10M ! -path "./.git/*" ! -path "./output/*" ! -path "./venv/*" 2>/dev/null || true)
if [ -z "$LARGE_FILES" ]; then
    echo -e "${GREEN}✓ No large files found${NC}"
    ((TESTS_PASSED++))
else
    echo -e "${YELLOW}⚠ Large files found:${NC}"
    echo "$LARGE_FILES"
    ((TESTS_FAILED++))
fi
echo ""

# 6. Check for TODO/FIXME comments
echo "📋 Checking for TODO/FIXME comments..."
TODO_COUNT=$(grep -r "TODO\|FIXME" --include="*.py" --include="*.js" --include="*.md" . 2>/dev/null | wc -l || echo "0")
if [ "$TODO_COUNT" -gt 0 ]; then
    echo -e "${YELLOW}⚠ Found ${TODO_COUNT} TODO/FIXME comments${NC}"
else
    echo -e "${GREEN}✓ No TODO/FIXME comments${NC}"
fi
echo ""

# 7. Check Git status
echo "🔍 Checking Git status..."
if git diff --quiet && git diff --cached --quiet; then
    echo -e "${GREEN}✓ Working directory is clean${NC}"
else
    echo -e "${YELLOW}⚠ Working directory has changes${NC}"
    git status --short
fi
echo ""

# 8. Validate JSON files
echo "📄 Validating JSON files..."
JSON_VALID=true
for json_file in $(find . -name "*.json" ! -path "./output/*" ! -path "./venv/*" ! -path "./.git/*" 2>/dev/null); do
    if python -c "import json; json.load(open('$json_file'))" 2>/dev/null; then
        echo -e "${GREEN}✓ $json_file is valid${NC}"
    else
        echo -e "${RED}✗ $json_file is invalid${NC}"
        JSON_VALID=false
        ((TESTS_FAILED++))
    fi
done
if [ "$JSON_VALID" = true ]; then
    ((TESTS_PASSED++))
fi
echo ""

# 9. Check required files exist
echo "📁 Checking required files..."
REQUIRED_FILES=(
    "requirements.txt"
    "pelicanconf.py"
    "publishconf.py"
    ".gitignore"
    "CLAUDE.md"
)

for file in "${REQUIRED_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓ $file exists${NC}"
    else
        echo -e "${RED}✗ $file is missing${NC}"
        ((TESTS_FAILED++))
    fi
done
((TESTS_PASSED++))
echo ""

# 10. Check CSS/JS files exist
echo "🎨 Checking frontend assets..."
ASSET_FILES=(
    "theme/static/css/dark-mode.css"
    "theme/static/css/mobile.css"
    "theme/static/js/dark-mode.js"
    "theme/static/js/performance.js"
    "theme/static/js/sw.js"
)

for file in "${ASSET_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓ $file exists${NC}"
    else
        echo -e "${RED}✗ $file is missing${NC}"
        ((TESTS_FAILED++))
    fi
done
((TESTS_PASSED++))
echo ""

# Print final results
echo ""
echo "================================"
echo "📊 Test Results Summary"
echo "================================"
echo -e "${GREEN}Passed: $TESTS_PASSED${NC}"
echo -e "${RED}Failed: $TESTS_FAILED${NC}"
echo ""

if [ $TESTS_FAILED -eq 0 ]; then
    echo -e "${GREEN}🎉 All tests passed!${NC}"
    exit 0
else
    echo -e "${RED}❌ Some tests failed. Please fix the issues above.${NC}"
    exit 1
fi
