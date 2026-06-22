// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TrustLedger title', () => {
    render(<App />);
    const titleElement = screen.getByText(/TrustLedger/i);
    expect(titleElement).toBeInTheDocument();
});
