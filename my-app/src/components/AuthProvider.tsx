import { createContext, useContext, useState, type ReactNode, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  username: string;
  title?: string;
  bio?: string;
  location?: string;
  joinDate: string;
  verified: boolean;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (userData: { name: string; email: string; password: string; username: string }) => Promise<boolean>;
  signOut: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data - in real app this would come from your backend
const mockUser: User = {
  id: '1',
  name: 'Alex Chen',
  email: 'alex.chen@example.com',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  username: 'alex_ai',
  title: 'Senior AI Engineer & ML Researcher',
  bio: 'Passionate AI researcher with 5+ years of experience in deep learning, computer vision, and NLP.',
  location: 'San Francisco, CA',
  joinDate: 'March 2022',
  verified: true
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Automatically log in with dummy user every time
  useEffect(() => {
    const autoLogin = async () => {
      // Always clear any existing saved user data for fresh dummy login
      localStorage.removeItem('curible_user');

      // Wait a brief moment to simulate loading
      await new Promise(resolve => setTimeout(resolve, 500));

      // Automatically set the dummy user as logged in
      setUser(mockUser);
      localStorage.setItem('curible_user', JSON.stringify(mockUser));
      setLoading(false);
    };

    autoLogin();
  }, []);

  const signIn = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);

    // Mock authentication - in real app, this would be an API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call

      // For demo purposes, accept any email/password combination
      if (email && password) {
        setUser(mockUser);
        localStorage.setItem('curible_user', JSON.stringify(mockUser));
        setLoading(false);
        return true;
      } else {
        setLoading(false);
        return false;
      }
    } catch (error) {
      setLoading(false);
      return false;
    }
  };

  const signUp = async (userData: { name: string; email: string; password: string; username: string }): Promise<boolean> => {
    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call

      // Create new user object
      const newUser: User = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        username: userData.username,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.username}`,
        joinDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        verified: false
      };

      setUser(newUser);
      localStorage.setItem('curible_user', JSON.stringify(newUser));
      setLoading(false);
      return true;
    } catch (error) {
      setLoading(false);
      return false;
    }
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('curible_user');
  };

  { } return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      signIn,
      signUp,
      signOut,
      loading
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}