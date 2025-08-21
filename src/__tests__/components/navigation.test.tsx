import { render, screen } from '@testing-library/react';
import { SessionProvider } from 'next-auth/react';
import { Navigation } from '@/components/navigation';

// Mock next-auth
jest.mock('next-auth/react', () => ({
  useSession: () => ({
    data: null,
    status: 'unauthenticated',
  }),
  SessionProvider: ({ children }: { children: React.ReactNode }) => children,
  signIn: jest.fn(),
  signOut: jest.fn(),
}));

// Mock next-themes
jest.mock('next-themes', () => ({
  useTheme: () => ({
    theme: 'light',
    setTheme: jest.fn(),
  }),
}));

describe('Navigation', () => {
  it('renders navigation with all links', () => {
    render(
      <SessionProvider session={null}>
        <Navigation />
      </SessionProvider>
    );

    expect(screen.getByText('Clay Gendron')).toBeInTheDocument();
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Resume')).toBeInTheDocument();
    expect(screen.getByText('Blog')).toBeInTheDocument();
    expect(screen.getByText('GitHub')).toBeInTheDocument();
  });

  it('has proper navigation structure', () => {
    render(
      <SessionProvider session={null}>
        <Navigation />
      </SessionProvider>
    );

    const nav = screen.getByRole('navigation');
    expect(nav).toBeInTheDocument();
  });

  it('contains GitHub external link', () => {
    render(
      <SessionProvider session={null}>
        <Navigation />
      </SessionProvider>
    );

    const githubLink = screen.getByRole('link', { name: /github/i });
    expect(githubLink).toHaveAttribute('href', 'https://github.com/ClayGendron');
    expect(githubLink).toHaveAttribute('target', '_blank');
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
  });
});