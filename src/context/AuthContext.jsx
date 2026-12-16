import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);
const NAME_KEY = 'kr5-user-name';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const name = localStorage.getItem(NAME_KEY);
    return name ? { name } : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem(NAME_KEY, user.name);
    else localStorage.removeItem(NAME_KEY);
  }, [user]);

  const login = (name) => setUser({ name });
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);