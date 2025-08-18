import React, { useState, ChangeEvent, useCallback, memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import debounce from 'lodash/debounce';

import { RootState, AppDispatch } from '../../state/store';
import { fetchStations, clearStations } from '../../state/feautures/stations/stationsSlice';

import { sanitizeInput } from '../../utils/functions';

import './Autocomplete.scss';
import { Station } from '../../pages/calendar-view/CalendarView.models';

interface AutocompleteProps {
  onSelect?: (station: Station) => void;
}

const Autocomplete: React.FC<AutocompleteProps> = ({ onSelect }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { results } = useSelector((state: RootState) => state.stations);
  const [query, setQuery] = useState('');

  // Debounced fetch
  const debouncedFetch = useCallback(
    debounce((search: string) => {
      if (!search) {
        dispatch(clearStations());
      } else {
        dispatch(fetchStations(search));
      }
    }, 300),
    [dispatch]
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const sanitizedValue = sanitizeInput(value)
    setQuery(sanitizedValue);
    debouncedFetch(sanitizedValue);
  };

  const handleSelect = (station: Station) => {
    setQuery(station.name);
    dispatch(clearStations());
    onSelect && onSelect(station);
  };

  // Only show dropdown if there are results from the backend
  const showDropdown = Array.isArray(results) && results.length > 0;

  return (
    <div className="autocomplete">
      <input
        className="autocomplete__input"
        type="text"
        placeholder="Search station..."
        value={query}
        onChange={handleChange}
      />
      {showDropdown && (
        <ul className="autocomplete__list">
          {results.map((station) => (
            <li
              key={station.id}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleSelect(station)}
              className="autocomplete__item"
            >
              {station.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default memo(Autocomplete);
