// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CodeChallengeAI title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CodeChallengeAI/i);
    expect(titleElement).toBeInTheDocument();
});
