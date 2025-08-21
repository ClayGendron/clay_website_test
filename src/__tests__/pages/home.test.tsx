import { render, screen } from '@testing-library/react';
import Home from '@/app/page';

// Mock the Navigation component
jest.mock('@/components/navigation', () => ({
  Navigation: () => <nav data-testid="navigation">Navigation</nav>,
}));

describe('Home Page', () => {
  it('renders the main heading', () => {
    render(<Home />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent(/Hi, I'm Clay!/);
  });

  it('renders the hero section', () => {
    render(<Home />);
    
    const heroSection = screen.getByLabelText(/hero section/i);
    expect(heroSection).toBeInTheDocument();
  });

  it('has proper main content structure', () => {
    render(<Home />);
    
    const mainContent = screen.getByRole('main');
    expect(mainContent).toBeInTheDocument();
  });

  it('renders profile image placeholder', () => {
    render(<Home />);
    
    const profileImage = screen.getByRole('img', { name: /profile photo placeholder/i });
    expect(profileImage).toBeInTheDocument();
  });

  it('contains navigation to other pages', () => {
    render(<Home />);
    
    const resumeLink = screen.getByRole('link', { name: /view my resume/i });
    const blogLink = screen.getByRole('link', { name: /read my blog/i });
    
    expect(resumeLink).toHaveAttribute('href', '/resume');
    expect(blogLink).toHaveAttribute('href', '/blog');
  });

  it('renders what I do section', () => {
    render(<Home />);
    
    expect(screen.getByText('What I Do')).toBeInTheDocument();
    expect(screen.getByText('Business Intelligence')).toBeInTheDocument();
    expect(screen.getByText('Data Science')).toBeInTheDocument();
    expect(screen.getByText('Teaching & Mentoring')).toBeInTheDocument();
  });
});