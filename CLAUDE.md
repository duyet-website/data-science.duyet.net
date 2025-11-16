# CLAUDE.md - Data Science Notes Project Philosophy

> "Simplicity is the ultimate sophistication." - Leonardo da Vinci

## Vision

This project is a comprehensive knowledge repository for data science, machine learning, and artificial intelligence. It serves as a living reference guide—continuously evolving, meticulously organized, and designed to make complex concepts accessible.

## Core Principles

### 1. **Content First, Always**
- Every design decision serves the content
- Clean, distraction-free reading experience
- Fast page loads with minimal overhead
- Responsive design that works everywhere

### 2. **Simplicity Through Elegance**
- Static site generation for maximum performance and reliability
- Minimal dependencies, maximum functionality
- Every line of code has purpose
- No feature bloat—only what truly serves the user

### 3. **Accessibility is Non-Negotiable**
- WCAG 2.1 AA compliance minimum
- Keyboard navigation throughout
- Screen reader optimized
- Dark mode support for reduced eye strain
- Clear, semantic HTML structure

### 4. **Educational Excellence**
- Bite-sized, practical examples
- Real code that works
- Visual learning through plots and diagrams
- Progressive complexity—start simple, go deep

### 5. **Modern Web Standards**
- Fast, secure, accessible
- SEO optimized
- Social media ready (Open Graph, Twitter Cards)
- Progressive Web App features
- Offline-capable where possible

## Architecture Philosophy

### Static Site Generation (Pelican)
We chose Pelican because:
- **Speed**: Pre-rendered HTML serves instantly
- **Security**: No server-side code = minimal attack surface
- **Reliability**: Static files never crash
- **Version Control**: Everything in Git
- **Cost**: Hostable anywhere, even free (GitHub Pages)

### Content Strategy
- **Markdown** for articles—readable as source, beautiful as HTML
- **Jupyter Notebooks** for interactive examples—code and visualization together
- **Category-based organization**—find what you need fast
- **Full-text search**—client-side for privacy and speed

### Performance Goals
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Lighthouse Score: > 90 across all metrics
- Minimal JavaScript—progressive enhancement
- Lazy loading for images
- Minified CSS and JS in production

## Development Workflow

### Local Development
```bash
# Set up environment
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Start development server with auto-reload
make devserver

# Build for production
make publish

# Deploy to GitHub Pages
make github
```

### Content Creation Guidelines
1. **File Naming**: Use descriptive, lowercase, underscore-separated names
2. **Frontmatter**: Always include Title, Slug, Summary, Date, Category, Tags, Authors
3. **Code Examples**: Working code only—test before publishing
4. **Images**: Optimize before adding (WebP preferred, PNG/JPG fallback)
5. **Math**: Use LaTeX notation—MathJax renders beautifully

### Quality Standards
- **No dead links**: All external links must be valid
- **No typos**: Proofread before committing
- **Code must run**: Test all code examples
- **Consistent style**: Follow existing patterns
- **Mobile-tested**: Check on small screens

## Technology Stack

### Core
- **Pelican 4.8+**: Static site generator
- **Python 3.11+**: Runtime
- **Markdown**: Content format
- **Jinja2**: Template engine

### Frontend
- **Bootstrap 3**: CSS framework (legacy, works well)
- **jQuery 3.7.1**: DOM manipulation (minimal use)
- **MathJax 2.7.7**: Math rendering
- **Tipue Search**: Client-side search

### Build & Deploy
- **Make**: Build automation
- **GitHub Actions**: CI/CD
- **GitHub Pages**: Hosting
- **ghp-import**: Deployment tool

### Plugins (Custom)
- **render_math**: LaTeX/MathJax integration
- **tipue_search**: Search index generation
- **sitemap**: XML sitemap for SEO

## Contribution Philosophy

### Code Changes
- **Test first**: Does it work locally?
- **Mobile check**: Does it work on phones?
- **Accessibility**: Did you add ARIA labels where needed?
- **Performance**: Did you measure the impact?
- **Documentation**: Did you update relevant docs?

### Content Changes
- **Accuracy**: Is the information correct?
- **Clarity**: Can a beginner understand it?
- **Examples**: Does the code actually run?
- **Attribution**: Did you cite sources?
- **Completeness**: Is anything missing?

## Design System

### Colors
- **Brand Red**: `#ff3730` - Navbar, accents
- **Link Blue**: `#0046B7` - All hyperlinks
- **Text Dark**: `#333333` - Body text
- **Code Gray**: `#fbfbfb` - Code block backgrounds

### Typography
- **Headings**: Roboto (500, 700)
- **Body**: PT Serif (400, 700)
- **Code**: Monospace system fonts

### Spacing
- Follow Bootstrap's 15px grid
- Generous whitespace around content
- Consistent padding in containers

## Future Vision

### Short Term (Next 3 Months)
- [ ] Migrate to Bootstrap 5
- [ ] Add automated link checking
- [ ] Implement full PWA support
- [ ] Add comments system (utterances.es)
- [ ] Image optimization pipeline

### Medium Term (6-12 Months)
- [ ] Interactive code playground
- [ ] Video tutorial integration
- [ ] Multi-language support (i18n)
- [ ] Advanced search (filters, autocomplete)
- [ ] Content recommendation engine

### Long Term (1-2 Years)
- [ ] Community contributions system
- [ ] Learning path tracking
- [ ] Certificate/badge system
- [ ] API for programmatic access
- [ ] Mobile app (PWA or native)

## Maintenance

### Regular Tasks
- **Weekly**: Check for broken links
- **Monthly**: Update dependencies
- **Quarterly**: Audit content accuracy
- **Yearly**: Major version upgrades

### Monitoring
- Google Analytics for usage patterns
- GitHub Issues for bug tracking
- Lighthouse CI for performance regression
- Uptime monitoring for availability

## Contact & Support

- **Issues**: [GitHub Issues](https://github.com/chrisalbon/notes_on_data_science_machine_learning_and_artificial_intelligence/issues)
- **Twitter**: [@chrisalbon](https://twitter.com/chrisalbon)
- **Email**: See GitHub profile

## License

Content and code are open source. See LICENSE file for details.

---

**Remember**: This project exists to help people learn. Every decision should make learning easier, faster, or more enjoyable. If it doesn't do that, it doesn't belong here.

*Last Updated: 2025-11-16*
