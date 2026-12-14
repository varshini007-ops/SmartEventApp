
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedUser = await AsyncStorage.getItem('eventora_user');
        const savedEvents = await AsyncStorage.getItem('eventora_events');

        if (savedUser) setUser(JSON.parse(savedUser));
        if (savedEvents) setRegisteredEvents(JSON.parse(savedEvents));
      } catch (error) {
        console.log('Data loading error:', error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const saveData = async () => {
      try {
        if (user) {
          await AsyncStorage.setItem('eventora_user', JSON.stringify(user));
        } else {
          await AsyncStorage.removeItem('eventora_user');
        }

        await AsyncStorage.setItem(
          'eventora_events',
          JSON.stringify(registeredEvents)
        );
      } catch (error) {
        console.log('Data saving error:', error);
      }
    };

    saveData();
  }, [user, registeredEvents, isLoaded]);

  const registerEvent = (event) => {
    setRegisteredEvents((previous) => {
      if (previous.some((item) => item.title === event.title)) {
        return previous;
      }
      return [...previous, event];
    });
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        registeredEvents,
        registerEvent,
        isLoaded,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
