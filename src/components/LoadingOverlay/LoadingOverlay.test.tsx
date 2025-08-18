import React from 'react';
import { render, screen } from '@testing-library/react';

import LoadingOverlay from './LoadingOverlay';

describe('LoadingOverlay', () => {
  it('does not render when loading is false', () => {
    render(<LoadingOverlay loading={false} />);
    const spinner = screen.queryByRole('status', { name: /loading/i });
    expect(spinner).toBeNull();
  });

  it('renders spinner when loading is true', () => {
    render(<LoadingOverlay loading={true} />);
    const spinner = screen.getByRole('status', { name: /loading/i });
    expect(spinner).toBeInTheDocument();
  });
});
