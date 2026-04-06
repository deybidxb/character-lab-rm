import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import CharacterCard from './CharacterCard';
import favoritesReducer from '@/features/favorites/store/favoritesSlice';
import { Character } from '@/types/character';

const renderWithProviders = (
  ui: React.ReactElement,
  {
    preloadedState = { favorites: { items: [], status: 'idle', error: null } },
    store = configureStore({
      reducer: { favorites: favoritesReducer },
      preloadedState,
    }),
    ...renderOptions
  }: any = {}
) => {
  const Wrapper = ({ children }: any) => <Provider store={store}>{children}</Provider>;
  return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) };
};

const mockCharacter: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Earth', url: '' },
  image: '/mock-image.png',
  episode: [],
  url: '',
  created: ''
};

describe('CharacterCard Component', () => {
  it('renders character name', () => {
    renderWithProviders(<CharacterCard character={mockCharacter} onClick={jest.fn()} />);
    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
  });

  it('calls onClick when clicking the card', () => {
    const handleClick = jest.fn();
    renderWithProviders(<CharacterCard character={mockCharacter} onClick={handleClick} />);
    
    // Using test-id or alt text
    const image = screen.getByAltText('Rick Sanchez');
    fireEvent.click(image.parentElement!);
    
    expect(handleClick).toHaveBeenCalledWith(mockCharacter);
  });
});
