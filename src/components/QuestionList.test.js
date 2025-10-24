// src/components/QuestionList.test.js
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import QuestionList from './QuestionList';

// Mock the fetch function
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve([
      {
        id: 1,
        question: 'What is React?',
        answer: 'React is a JavaScript library for building user interfaces.',
      },
    ]),
  })
);

test('renders loading state', () => {
  render(<QuestionList />);
  expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
});

test('renders questions after fetching data', async () => {
  render(<QuestionList />);
  await waitFor(() => expect(screen.getByText(/What is React?/i)).toBeInTheDocument());
  expect(screen.getByText(/React is a JavaScript library for building user interfaces./i)).toBeInTheDocument();
});

test('renders error state when fetch fails', async () => {
  global.fetch.mockImplementationOnce(() => Promise.reject('Failed to fetch data'));
  render(<QuestionList />);
  await waitFor(() => expect(screen.getByText(/Error: Failed to load data/i)).toBeInTheDocument());
});

test('renders empty state when no data is available', async () => {
  global.fetch.mockImplementationOnce(() => Promise.resolve({ json: () => Promise.resolve([]) }));
  render(<QuestionList />);
  await waitFor(() => expect(screen.getByText(/No questions available/i)).toBeInTheDocument());
});
