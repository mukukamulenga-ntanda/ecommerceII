# Contributing to E-Commerce Application

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and encourage diverse contributions
- Focus on constructive feedback
- Respect differing viewpoints and experiences

## How to Contribute

### Reporting Bugs

Before creating a bug report:
1. Check existing issues to avoid duplicates
2. Verify the bug is reproducible
3. Collect relevant information (error messages, logs, screenshots)

When creating a bug report, include:
- Clear, descriptive title
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment details (OS, Node version, browser)
- Error messages or logs

### Suggesting Features

Feature suggestions are welcome! Include:
- Clear description of the feature
- Use cases and benefits
- Possible implementation approach
- Any relevant examples or mockups

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/ecommerceII.git
   cd ecommerceII
   ```

2. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/your-bug-fix
   ```

3. **Make your changes**
   - Follow the code style guidelines
   - Add tests if applicable
   - Update documentation as needed

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "Clear description of changes"
   ```

   Commit message format:
   ```
   type(scope): subject

   body (optional)

   footer (optional)
   ```

   Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

   Example:
   ```
   feat(cart): add quantity validation

   Added validation to ensure cart quantities don't exceed stock.
   Also added error messages for better UX.

   Closes #123
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill in the PR template
   - Link relevant issues

## Development Setup

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed setup instructions.

Quick start:
```bash
npm run install-all
# Configure .env files
npm run setup
npm run dev:backend
npm run dev:frontend
```

## Code Style Guidelines

### JavaScript/React

- Use ES6+ features
- Use functional components and hooks
- Use meaningful variable names
- Keep functions small and focused
- Add comments for complex logic

### File Organization

```
backend/
  routes/         # API endpoints
  config/         # Configuration files
  middleware/     # Express middleware
  scripts/        # Utility scripts

frontend/
  src/
    components/   # Reusable components
    pages/        # Page components
    context/      # React context
    config/       # Configuration
```

### Naming Conventions

- Components: PascalCase (`ProductCard.js`)
- Functions: camelCase (`fetchProducts`)
- Constants: UPPER_SNAKE_CASE (`API_URL`)
- CSS classes: kebab-case (`product-card`)

### Code Quality

- No console.logs in production code
- Handle errors appropriately
- Validate user input
- Use meaningful error messages
- Add loading states
- Ensure responsive design

## Testing

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```

### Manual Testing Checklist

- [ ] User registration works
- [ ] Login works
- [ ] OAuth login works (if configured)
- [ ] Products load correctly
- [ ] Search and filters work
- [ ] Cart operations work
- [ ] Checkout process completes
- [ ] Order history displays correctly
- [ ] Responsive on mobile
- [ ] No console errors

## Documentation

Update documentation for:
- New features
- Changed behavior
- New configuration options
- API changes

Files to update:
- `README.md` - Main documentation
- `SETUP_GUIDE.md` - Setup instructions
- `DEPLOYMENT.md` - Deployment guide
- Code comments - Complex logic

## Review Process

1. Automated checks run on PR
2. Code review by maintainers
3. Address feedback
4. Approval and merge

### What We Look For

- Code quality and readability
- Proper error handling
- Security considerations
- Performance implications
- Documentation updates
- Test coverage

## Feature Requests

We welcome feature ideas! Consider:

### Priority Features
- Admin dashboard for product management
- Advanced search with filters
- Product reviews and ratings
- Wishlist functionality
- Email notifications
- Multiple payment methods
- Shipping calculations
- Discount codes and coupons

### Enhancement Ideas
- Better image handling
- Inventory management
- Analytics dashboard
- Multi-language support
- Currency conversion
- Social sharing
- Product recommendations

## Security

If you discover a security vulnerability:
1. Do NOT create a public issue
2. Email the maintainers directly
3. Provide detailed information
4. Allow time for a fix before disclosure

## Questions?

- Open an issue for questions
- Check existing issues and documentation
- Be patient and respectful

## License

By contributing, you agree that your contributions will be licensed under the ISC License.

---

Thank you for contributing! 🎉

