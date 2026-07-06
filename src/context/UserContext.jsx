import { createContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');

  // Aplicar o remover la clase 'dark' en el elemento HTML para Tailwind v4
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const login = (email) => {
    // Simulación de usuario ficticio basado en los requerimientos y referencias visuales
    
    if(email ==='casjora@gmail.com'){

    
    setUser({
      name: 'Alex Johnson',
      email: email,
      role: 'Admin Account',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' // Avatar de muestra
    });
    return true
}
return false
  };

  const logout = () => {
    setUser(null);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const updateUserProfile = (updatedFields) => {
    setUser((prev) => ({ ...prev, ...updatedFields }));
  };

  return (
    <UserContext.Provider value={{ user, theme, login, logout, toggleTheme, updateUserProfile }}>
      {children}
    </UserContext.Provider>
  );
};