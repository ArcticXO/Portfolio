import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import IntroTab from './IntroTab';

describe('IntroTab Component', () => {
  it('renders minimalistic bio and CTA buttons', () => {
    render(<IntroTab />);

    expect(
      screen.getByText(/An Automation & Software Engineer specializing in test automation/i)
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /email me/i })).toHaveAttribute(
      'href',
      'mailto:Ali@AliAB.me'
    );
    expect(screen.getByRole('link', { name: /view cv/i })).toHaveAttribute(
      'href',
      '/assets/cv.pdf'
    );
  });

  it('renders all social and contact links with correct URLs', () => {
    render(<IntroTab />);

    const githubLink = screen.getByRole('link', { name: /github/i });
    expect(githubLink).toHaveAttribute('href', 'https://github.com/arcticxo');

    const linkedinLink = screen.getByRole('link', { name: /linkedin/i });
    expect(linkedinLink).toHaveAttribute(
      'href',
      'https://linkedin.com/in/ali-al-abdullah-1b4352212'
    );

    const emailLink = screen.getByRole('link', { name: /^email$/i });
    expect(emailLink).toHaveAttribute('href', 'mailto:Ali@AliAB.me');

    const mediumLink = screen.getByRole('link', { name: /medium/i });
    expect(mediumLink).toHaveAttribute('href', 'https://medium.com/@alabdullah.ali');
  });

  it('navigates to Experience, Work, and Education from bento tiles', () => {
    const onNavigateTab = vi.fn();
    render(<IntroTab onNavigateTab={onNavigateTab} />);

    fireEvent.click(screen.getByRole('button', { name: /explore experience/i }));
    expect(onNavigateTab).toHaveBeenCalledWith('Experience');

    fireEvent.click(screen.getByRole('button', { name: /core focus/i }));
    expect(onNavigateTab).toHaveBeenCalledWith('Work');

    fireEvent.click(screen.getByRole('button', { name: /education/i }));
    expect(onNavigateTab).toHaveBeenCalledWith('Education');
  });
});
