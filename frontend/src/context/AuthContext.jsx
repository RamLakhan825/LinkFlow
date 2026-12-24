import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api('/auth/me').then(setUser).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const submit = async (mode, form) => setUser(await api(`/auth/${mode}`, 'POST', form));
  const logout = async () => {
    try{
        await api('/auth/logout', 'POST');
    }finally{
        setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, submit, logout }}>
      {children}
    </AuthContext.Provider>
  );
}