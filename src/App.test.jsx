import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Kevin Bell link', () => {
  render(<App />);
  const linkElement = screen.getByRole('link', { name: /kevin bell/i });
  expect(linkElement).toBeInTheDocument();
  expect(linkElement).toHaveAttribute('href', 'https://bell-kevin.github.io/');
});
