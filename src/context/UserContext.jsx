import { createContext, useContext, useState, useMemo } from 'react';

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({ name: '', email: '' });

  // useMemo stabilises the context value — without this, every render creates a
  // new object reference and forces ALL consumers to re-render unnecessarily.
  const value = useMemo(() => ({ user, setUser }), [user]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

// Import this hook in any component that needs to read or update user data
export const useUser = () => useContext(UserContext);
