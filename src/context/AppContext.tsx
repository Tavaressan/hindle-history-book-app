import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Theme = 'light' | 'dark';

interface AppContextProps {
  favorites: string[];
  theme: Theme;
  fontSize: number;
  lastReadBookId: string | null;
  readingProgress: Record<string, number>;
  toggleFavorite: (bookId: string) => void;
  toggleTheme: () => void;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  saveReadingProgress: (bookId: string, progress: number) => void;
  setLastReadBook: (bookId: string) => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

const STORAGE_KEYS = {
  FAVORITES: '@hindle_favorites',
  THEME: '@hindle_theme',
  FONT_SIZE: '@hindle_font_size',
  LAST_READ: '@hindle_last_read',
  PROGRESS: '@hindle_progress',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [theme, setTheme] = useState<Theme>('light');
  const [fontSize, setFontSize] = useState<number>(18);
  const [lastReadBookId, setLastReadBookId] = useState<string | null>(null);
  const [readingProgress, setReadingProgress] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Load state on mount
  useEffect(() => {
    const loadState = async () => {
      try {
        const storedFavs = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES);
        const storedTheme = await AsyncStorage.getItem(STORAGE_KEYS.THEME);
        const storedFontSize = await AsyncStorage.getItem(STORAGE_KEYS.FONT_SIZE);
        const storedLastRead = await AsyncStorage.getItem(STORAGE_KEYS.LAST_READ);
        const storedProgress = await AsyncStorage.getItem(STORAGE_KEYS.PROGRESS);

        if (storedFavs) setFavorites(JSON.parse(storedFavs));
        if (storedTheme) setTheme(storedTheme as Theme);
        if (storedFontSize) setFontSize(Number(storedFontSize));
        if (storedLastRead) setLastReadBookId(storedLastRead);
        if (storedProgress) setReadingProgress(JSON.parse(storedProgress));
      } catch (error) {
        console.error('Failed to load AppContext state', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadState();
  }, []);

  const toggleFavorite = async (bookId: string) => {
    try {
      const updated = favorites.includes(bookId)
        ? favorites.filter((id) => id !== bookId)
        : [...favorites, bookId];
      setFavorites(updated);
      await AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to save favorites', error);
    }
  };

  const toggleTheme = async () => {
    try {
      const newTheme = theme === 'light' ? 'dark' : 'light';
      setTheme(newTheme);
      await AsyncStorage.setItem(STORAGE_KEYS.THEME, newTheme);
    } catch (error) {
      console.error('Failed to save theme', error);
    }
  };

  const increaseFontSize = async () => {
    if (fontSize < 32) {
      const newSize = fontSize + 2;
      setFontSize(newSize);
      try {
        await AsyncStorage.setItem(STORAGE_KEYS.FONT_SIZE, String(newSize));
      } catch (error) {
        console.error('Failed to save font size', error);
      }
    }
  };

  const decreaseFontSize = async () => {
    if (fontSize > 12) {
      const newSize = fontSize - 2;
      setFontSize(newSize);
      try {
        await AsyncStorage.setItem(STORAGE_KEYS.FONT_SIZE, String(newSize));
      } catch (error) {
        console.error('Failed to save font size', error);
      }
    }
  };

  const saveReadingProgress = async (bookId: string, progress: number) => {
    const updated = { ...readingProgress, [bookId]: progress };
    setReadingProgress(updated);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to save reading progress', error);
    }
  };

  const setLastReadBook = async (bookId: string) => {
    setLastReadBookId(bookId);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.LAST_READ, bookId);
    } catch (error) {
      console.error('Failed to save last read book', error);
    }
  };

  return (
    <AppContext.Provider
      value={{
        favorites,
        theme,
        fontSize,
        lastReadBookId,
        readingProgress,
        toggleFavorite,
        toggleTheme,
        increaseFontSize,
        decreaseFontSize,
        saveReadingProgress,
        setLastReadBook,
        isLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
