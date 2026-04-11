# Portfolio Test Documentation

> Comprehensive test suite documentation for the Portfolio application.

---

## Table of Contents

- [Overview](#overview)
- [Testing Stack](#testing-stack)
- [Running Tests](#running-tests)
- [Test Structure](#test-structure)
- [Test Cases](#test-cases)
- [Writing New Tests](#writing-new-tests)
- [Best Practices](#best-practices)

---

## Overview

This project uses **Vitest** as the test runner and **React Testing Library** for component testing. The test suite ensures all components render correctly and function as expected.

---

## Testing Stack

| Tool | Purpose |
|------|---------|
| **Vitest** | Fast Vite-native test runner |
| **@testing-library/react** | React component testing |
| **@testing-library/jest-dom** | DOM matchers for assertions |
| **@testing-library/user-event** | User interaction testing |
| **jsdom** | Browser-like environment |
| **@vitest/ui** | Visual test UI |

---

## Running Tests

### Available Commands

```bash
# Run tests in watch mode (development)
npm run test

# Run tests with UI dashboard
npm run test:ui

# Run tests once (CI/CD)
npm run test:run

# Run tests with coverage report
npm run test:coverage
```

### Test Configuration

Tests are configured in `vite.config.ts`:

```typescript
test: {
  globals: true,
  environment: 'jsdom',
  setupFiles: './src/test/setup.ts',
  css: true,
}
```

---

## Test Structure

```
src/
├── test/
│   ├── setup.ts           # Test configuration & mocks
│   ├── App.test.tsx       # Main app tests
│   └── ...                # Component-specific tests
```

### File Naming Convention

- Test files: `*.test.tsx` or `*.test.ts`
- Located in `src/test/` directory
- Named after the component being tested

---

## Test Cases

### App Component Tests (`App.test.tsx`)

| Test Case | Description |
|-----------|-------------|
| `renders without crashing` | App mounts successfully |
| `renders Navbar component` | Navigation bar is present |
| `renders Hero section with main heading` | Name displays correctly |
| `renders Hero section with role description` | Title/role shows |
| `renders Hero section with availability status` | Internship status visible |
| `renders Work section` | Projects section exists |
| `renders Work section with all projects` | All 3 projects display |
| `renders Capabilities section` | Skills section exists |
| `renders Experience section` | Work history displays |
| `renders Footer/Contact section` | Footer with contact info |
| `renders all main sections` | All semantic regions present |

---

## Writing New Tests

### Basic Test Structure

```typescript
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Component from '../Component';

// Mock dependencies
vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
}));

describe('ComponentName', () => {
  it('should render correctly', () => {
    render(<Component />);
    expect(screen.getByText(/expected text/i)).toBeInTheDocument();
  });
});
```

### Common Queries

```typescript
// Get by text
screen.getByText(/text/i);
screen.queryByText(/text/i);
screen.getAllByText(/text/i);

// Get by role
screen.getByRole('button');
screen.getByRole('navigation');
screen.getByRole('heading', { level: 1 });

// Get by test ID
screen.getByTestId('custom-id');

// Get by label
screen.getByLabelText('form label');
```

### Common Assertions

```typescript
// Presence checks
expect(element).toBeInTheDocument();
expect(element).not.toBeInTheDocument();

// Attribute checks
expect(element).toHaveAttribute('href', '/link');
expect(element).toHaveClass('active');
expect(element).toHaveTextContent('text');

// State checks
expect(element).toBeDisabled();
expect(element).toBeEnabled();
expect(element).toBeChecked();
```

---

## Mocking

### Motion Components

```typescript
vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    span: ({ children, ...props }: any) => <span {...props}>{children}</span>,
    // Add more as needed
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));
```

### Icon Components

```typescript
vi.mock('lucide-react', () => ({
  Github: () => <svg data-testid="github-icon" />,
  ExternalLink: () => <svg data-testid="external-link-icon" />,
  // Add more as needed
}));
```

### Window APIs

```typescript
// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});
```

---

## Best Practices

### 1. Test Behavior, Not Implementation

✅ **Do:**
```typescript
expect(screen.getByText(/Submit/i)).toBeInTheDocument();
```

❌ **Don't:**
```typescript
expect(container.querySelector('button')).toHaveClass('bg-blue-500');
```

### 2. Use Semantic Queries

Priority order:
1. `getByRole` - Most accessible
2. `getByLabelText` - For form fields
3. `getByPlaceholderText` - For inputs with placeholders
4. `getByText` - For visible text
5. `getByTestId` - Last resort

### 3. Keep Tests Independent

```typescript
describe('Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset any shared state
  });
  
  it('test 1', () => { /* ... */ });
  it('test 2', () => { /* ... */ });
});
```

### 4. Test Accessibility

```typescript
it('has proper ARIA labels', () => {
  render(<Component />);
  expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
});
```

### 5. Cover Edge Cases

- Empty states
- Loading states
- Error states
- Boundary conditions

---

## Test Coverage Goals

| Metric | Target | Current |
|--------|--------|---------|
| Statements | 80% | - |
| Branches | 70% | - |
| Functions | 80% | - |
| Lines | 80% | - |

Run coverage:
```bash
npm run test:coverage
```

---

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm run test:run
```

---

## Troubleshooting

### Common Issues

**Issue:** `ReferenceError: window is not defined`

**Solution:** Ensure `environment: 'jsdom'` is set in `vite.config.ts`

---

**Issue:** Motion component errors

**Solution:** Mock `motion/react` properly in test setup

---

**Issue:** CSS class assertions failing

**Solution:** Import `@testing-library/jest-dom` in setup file

---

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Vitest UI](https://vitest.dev/guide/ui.html)

---

**Last Updated:** March 26, 2026
