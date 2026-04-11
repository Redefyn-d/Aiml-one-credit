import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';

// Mock motion/react
vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, className, ...props }: any) => <div className={className} {...props}>{children}</div>,
    span: ({ children, className, ...props }: any) => <span className={className} {...props}>{children}</span>,
    nav: ({ children, className, ...props }: any) => <nav className={className} {...props}>{children}</nav>,
    header: ({ children, className, ...props }: any) => <header className={className} {...props}>{children}</header>,
    section: ({ children, className, ...props }: any) => <section className={className} {...props}>{children}</section>,
    footer: ({ children, className, ...props }: any) => <footer className={className} {...props}>{children}</footer>,
    h1: ({ children, className, ...props }: any) => <h1 className={className} {...props}>{children}</h1>,
    h2: ({ children, className, ...props }: any) => <h2 className={className} {...props}>{children}</h2>,
    h3: ({ children, className, ...props }: any) => <h3 className={className} {...props}>{children}</h3>,
    p: ({ children, className, ...props }: any) => <p className={className} {...props}>{children}</p>,
    a: ({ children, className, href, ...props }: any) => <a className={className} href={href} {...props}>{children}</a>,
    button: ({ children, className, ...props }: any) => <button className={className} {...props}>{children}</button>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

// Mock lucide-react icons
vi.mock('lucide-react', () => ({
  ArrowRight: () => <svg data-testid="arrow-right-icon" />,
  Github: () => <svg data-testid="github-icon" />,
  ExternalLink: () => <svg data-testid="external-link-icon" />,
  Terminal: () => <svg data-testid="terminal-icon" />,
  Database: () => <svg data-testid="database-icon" />,
  Layout: () => <svg data-testid="layout-icon" />,
}));

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders without crashing', () => {
    const { container } = render(<App />);
    expect(container).toBeInTheDocument();
  });

  it('renders Navbar component', () => {
    render(<App />);
    const nav = screen.getByRole('navigation');
    expect(nav).toBeInTheDocument();
  });

  it('renders Hero section with main heading', () => {
    render(<App />);
    // Use getAllByText and check the first one (the heading, not email or footer)
    const allLokeshElements = screen.getAllByText(/LOKESH/i);
    expect(allLokeshElements.length).toBeGreaterThan(0);
    expect(allLokeshElements[0].tagName).toBe('H1');
  });

  it('renders Hero section with role description', () => {
    render(<App />);
    expect(screen.getByText(/Software Engineer \/ BE CSE/i)).toBeInTheDocument();
  });

  it('renders Hero section with availability status', () => {
    render(<App />);
    expect(screen.getByText(/Available for Internship/i)).toBeInTheDocument();
  });

  it('renders Work section', () => {
    render(<App />);
    expect(screen.getByText(/Selected Work/i)).toBeInTheDocument();
  });

  it('renders Work section with all projects', () => {
    render(<App />);
    expect(screen.getByText(/PodXThreads/i)).toBeInTheDocument();
    expect(screen.getByText(/River AI/i)).toBeInTheDocument();
    expect(screen.getByText(/Satellite Dashboard/i)).toBeInTheDocument();
  });

  it('renders Capabilities section', () => {
    render(<App />);
    expect(screen.getByText(/System Specs/i)).toBeInTheDocument();
  });

  it('renders Experience section', () => {
    render(<App />);
    expect(screen.getByText(/Runtime History/i)).toBeInTheDocument();
  });

  it('renders Footer/Contact section', () => {
    render(<App />);
    // Use getAllByText and check for the footer contact label
    const contactElements = screen.getAllByText(/Contact/i);
    expect(contactElements.length).toBeGreaterThan(0);
  });

  it('renders Footer with contact information', () => {
    render(<App />);
    expect(screen.getByText(/\+91 9958878296/i)).toBeInTheDocument();
    expect(screen.getByText(/lokeshverma0609@gmail.com/i)).toBeInTheDocument();
  });

  it('renders all main sections', () => {
    render(<App />);
    
    // Check for main sections
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});
