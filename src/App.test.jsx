import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, test, vi } from 'vitest';
import App from './App';
import Contact from './sections/Contact/Contact';
import { profile } from './data';

vi.mock('lib/smoothScroll', () => ({
  initSmoothScroll: () => () => {},
  lockScroll: vi.fn(),
}));

beforeEach(() => {
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
  vi.stubGlobal('IntersectionObserver', undefined);
});

test('renders sections and tracks the active link without IntersectionObserver', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'The Screening Room' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /my resume .*pdf/i })).toHaveAttribute('href', '/Yashwant.pdf');
  expect(screen.getByRole('link', { name: /resume .*docx/i })).toHaveAttribute(
    'href', '/Yashwant_Choudhary_Resume.docx'
  );
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/yashwant choudhary/i);
  expect(screen.getByRole('heading', { name: /featured projects/i })).toBeInTheDocument();
  document.getElementById('contact').getBoundingClientRect = () => ({ top: 2000 });
  fireEvent.scroll(window);
  expect(screen.getAllByRole('link', { name: 'Experience' })[0]).toHaveAttribute('aria-current', 'true');
});

test('menu allows native scrolling and restores focus and background on Escape', async () => {
  const user = userEvent.setup();
  render(<App />);
  const toggle = screen.getByRole('button', { name: 'Open menu' });
  await user.click(toggle);
  expect(screen.getByRole('navigation', { name: 'Primary' })).toHaveAttribute('data-lenis-prevent');
  expect(screen.getByRole('main').inert).toBe(true);
  await user.keyboard('{Escape}');
  expect(toggle).toHaveFocus();
  expect(screen.getByRole('main').inert).toBe(false);
});

test('persists the selected theme', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: /switch to light/i }));
  expect(document.documentElement.dataset.theme).toBe('light');
  expect(localStorage.getItem('portfolio-theme')).toBe('light');
});

test('filters projects and restores the full list', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: 'Website' }));
  expect(screen.queryByRole('heading', { name: 'Movie & TV Search' })).toBeNull();
  expect(screen.getByRole('heading', { name: 'Developer Portfolio' })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'All' }));
  expect(screen.getByRole('heading', { name: 'Movie & TV Search' })).toBeInTheDocument();
});

test('keeps the first role when motion is reduced', () => {
  vi.useFakeTimers();
  vi.stubGlobal('matchMedia', query => ({ matches: query.includes('reduced-motion') }));
  render(<App />);
  act(() => vi.advanceTimersByTime(2700));
  expect(screen.getByText(profile.roles[0])).toBeInTheDocument();
});

test.each([true, false])('contact submission with response.ok=%s', async (ok) => {
  const endpoint = 'https://example.invalid/contact';
  const send = vi.fn().mockResolvedValue({ ok });
  vi.stubGlobal('fetch', send);
  render(<Contact endpoint={endpoint} />);
  const form = { name: 'Test', email: 'test@example.org', message: 'Hello' };
  for (const [id, value] of Object.entries(form)) {
    fireEvent.change(document.getElementById(id), { target: { value } });
  }
  await userEvent.click(screen.getByRole('button', { name: 'Send message' }));
  expect(send).toHaveBeenCalledWith(endpoint, expect.objectContaining({
    method: 'POST', body: JSON.stringify(form),
  }));
  expect(screen.getByRole('status')).toHaveTextContent(ok ? /submitted/ : /could not be confirmed/);
  expect(screen.getByLabelText('Your message')).toHaveValue(ok ? '' : form.message);
});

test('labels the unconfigured email fallback accurately', () => {
  render(<Contact endpoint="" />);
  expect(screen.getByRole('button', { name: 'Open email draft' })).toBeInTheDocument();
});
