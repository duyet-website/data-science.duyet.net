#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Content Quality Check Script
Validates markdown files for common issues and quality standards
"""

import os
import re
import sys
from pathlib import Path
from typing import List, Tuple

# Quality check rules
REQUIRED_FRONTMATTER = ['Title', 'Slug', 'Summary', 'Date', 'Category', 'Tags', 'Authors']
MAX_LINE_LENGTH = 120
MIN_CONTENT_LENGTH = 100


class ContentQualityChecker:
    def __init__(self, content_dir='content'):
        self.content_dir = Path(content_dir)
        self.errors = []
        self.warnings = []

    def check_file(self, filepath: Path) -> Tuple[List[str], List[str]]:
        """Check a single markdown file for quality issues"""
        file_errors = []
        file_warnings = []

        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
                lines = content.split('\n')

            # Check frontmatter
            frontmatter_errors = self._check_frontmatter(content, filepath)
            file_errors.extend(frontmatter_errors)

            # Check content length
            if len(content) < MIN_CONTENT_LENGTH:
                file_warnings.append(f"{filepath}: Content is very short (less than {MIN_CONTENT_LENGTH} chars)")

            # Check for common typos
            typo_warnings = self._check_typos(content, filepath)
            file_warnings.extend(typo_warnings)

            # Check for broken internal links
            link_errors = self._check_links(content, filepath)
            file_errors.extend(link_errors)

            # Check code blocks
            code_warnings = self._check_code_blocks(content, filepath)
            file_warnings.extend(code_warnings)

        except Exception as e:
            file_errors.append(f"{filepath}: Failed to read file - {str(e)}")

        return file_errors, file_warnings

    def _check_frontmatter(self, content: str, filepath: Path) -> List[str]:
        """Validate frontmatter fields"""
        errors = []

        # Extract frontmatter (everything before first blank line or ##)
        frontmatter_match = re.match(r'^(.*?)(?:\n\n|\n##)', content, re.DOTALL)
        if not frontmatter_match:
            errors.append(f"{filepath}: No frontmatter found")
            return errors

        frontmatter = frontmatter_match.group(1)

        # Check required fields
        for field in REQUIRED_FRONTMATTER:
            if f"{field}:" not in frontmatter:
                errors.append(f"{filepath}: Missing required frontmatter field '{field}'")

        return errors

    def _check_typos(self, content: str, filepath: Path) -> List[str]:
        """Check for common typos"""
        warnings = []

        common_typos = {
            'Juypter': 'Jupyter',
            'scikit learn': 'scikit-learn',
            'Sci-kit': 'scikit',
            'python3': 'Python 3',
            'machien learning': 'machine learning',
            'artifical': 'artificial',
        }

        for typo, correction in common_typos.items():
            if typo in content:
                warnings.append(f"{filepath}: Possible typo '{typo}' (should be '{correction}')")

        return warnings

    def _check_links(self, content: str, filepath: Path) -> List[str]:
        """Check for potentially broken links"""
        errors = []

        # Find all markdown links
        links = re.findall(r'\[([^\]]+)\]\(([^\)]+)\)', content)

        for link_text, link_url in links:
            # Check for empty links
            if not link_url.strip():
                errors.append(f"{filepath}: Empty link found: [{link_text}]()")

            # Check for spaces in URLs (likely formatting error)
            if ' ' in link_url and not link_url.startswith('http'):
                errors.append(f"{filepath}: Link contains spaces: {link_url}")

        return errors

    def _check_code_blocks(self, content: str, filepath: Path) -> List[str]:
        """Check code blocks for issues"""
        warnings = []

        # Find all code blocks
        code_blocks = re.findall(r'```(\w*)\n(.*?)```', content, re.DOTALL)

        for lang, code in code_blocks:
            # Check for empty code blocks
            if not code.strip():
                warnings.append(f"{filepath}: Empty code block found")

            # Check for common debugging artifacts
            debug_artifacts = ['print("test")', 'console.log("test")', 'import pdb']
            for artifact in debug_artifacts:
                if artifact in code:
                    warnings.append(f"{filepath}: Possible debug code found: {artifact}")

        return warnings

    def check_all(self) -> bool:
        """Check all markdown files in content directory"""
        print("🔍 Running content quality checks...\n")

        md_files = list(self.content_dir.rglob('*.md'))

        if not md_files:
            print(f"❌ No markdown files found in {self.content_dir}")
            return False

        print(f"Found {len(md_files)} markdown files\n")

        for filepath in md_files:
            # Skip in_progress directory
            if 'in_progress' in str(filepath):
                continue

            file_errors, file_warnings = self.check_file(filepath)
            self.errors.extend(file_errors)
            self.warnings.extend(file_warnings)

        # Print results
        print("\n" + "="*80)
        print("RESULTS")
        print("="*80 + "\n")

        if self.errors:
            print(f"❌ ERRORS ({len(self.errors)}):")
            for error in self.errors:
                print(f"  - {error}")
            print()

        if self.warnings:
            print(f"⚠️  WARNINGS ({len(self.warnings)}):")
            for warning in self.warnings[:10]:  # Show first 10
                print(f"  - {warning}")
            if len(self.warnings) > 10:
                print(f"  ... and {len(self.warnings) - 10} more warnings")
            print()

        if not self.errors and not self.warnings:
            print("✅ All checks passed! Content quality looks good.")
            return True

        if self.errors:
            print(f"❌ Quality check failed with {len(self.errors)} errors")
            return False
        else:
            print(f"✅ Quality check passed with {len(self.warnings)} warnings")
            return True


def main():
    """Main entry point"""
    checker = ContentQualityChecker()
    success = checker.check_all()
    sys.exit(0 if success else 1)


if __name__ == '__main__':
    main()
