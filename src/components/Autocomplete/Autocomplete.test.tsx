import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';

import Autocomplete from './Autocomplete';
import { Station } from '../../pages/calendar-view/CalendarView.models';

const mockStore = configureStore([]);

describe('Autocomplete', () => {
  let store: any;

  beforeEach(() => {
    store = mockStore({ stations: { results: [] } });
    store.dispatch = jest.fn();
  });

  it('renders input and allows typing', () => {
    render(
      <Provider store={store}>
        <Autocomplete />
      </Provider>
    );

    const input = screen.getByPlaceholderText(/search station/i);
    fireEvent.change(input, { target: { value: 'Test' } });
    expect(input).toHaveValue('Test');
  });

  it('shows dropdown when there are results', async () => {
    const stations: Station[] = [{ id: '1', name: 'Station 1' }];
    store = mockStore({ stations: { results: stations } });

    render(
      <Provider store={store}>
        <Autocomplete />
      </Provider>
    );

    const input = screen.getByPlaceholderText(/search station/i);
    fireEvent.change(input, { target: { value: 'S' } });

    await waitFor(() => {
      expect(screen.getByText('Station 1')).toBeInTheDocument();
    });
  });

  it('calls onSelect when a station is clicked', async () => {
    const stations: Station[] = [{ id: '1', name: 'Station 1' }];
    const onSelect = jest.fn();
    store = mockStore({ stations: { results: stations } });

    render(
      <Provider store={store}>
        <Autocomplete onSelect={onSelect} />
      </Provider>
    );

    const input = screen.getByPlaceholderText(/search station/i);
    fireEvent.change(input, { target: { value: 'Station' } });

    const item = await screen.findByText('Station 1');
    fireEvent.click(item);

    expect(onSelect).toHaveBeenCalledWith(stations[0]);
    expect(input).toHaveValue('Station 1');
  });
});
