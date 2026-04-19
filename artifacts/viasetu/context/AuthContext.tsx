import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  email?: string;
  savedAddresses?: SavedAddress[];
}

export interface SavedAddress {
  id: string;
  label: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (phone: string) => Promise<void>;
  verifyOtp: (phone: string, otp: string) => Promise<boolean>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  addAddress: (address: Omit<SavedAddress, "id">) => Promise<void>;
  removeAddress: (id: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "@viasetu_user";
const MOCK_OTP = "123456";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (_e) {
    } finally {
      setIsLoading(false);
    }
  };

  const saveUser = async (u: UserProfile) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    setUser(u);
  };

  const login = useCallback(async (_phone: string) => {
    await new Promise((r) => setTimeout(r, 800));
  }, []);

  const verifyOtp = useCallback(
    async (phone: string, otp: string): Promise<boolean> => {
      await new Promise((r) => setTimeout(r, 1000));
      if (otp === MOCK_OTP) {
        const existingData = await AsyncStorage.getItem(STORAGE_KEY);
        if (existingData) {
          const existing = JSON.parse(existingData) as UserProfile;
          if (existing.phone === phone) {
            setUser(existing);
            return true;
          }
        }
        const newUser: UserProfile = {
          id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
          name: "",
          phone,
          email: "",
          savedAddresses: [],
        };
        await saveUser(newUser);
        return true;
      }
      return false;
    },
    []
  );

  const logout = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  const updateProfile = useCallback(
    async (data: Partial<UserProfile>) => {
      if (!user) return;
      const updated = { ...user, ...data };
      await saveUser(updated);
    },
    [user]
  );

  const addAddress = useCallback(
    async (address: Omit<SavedAddress, "id">) => {
      if (!user) return;
      const newAddr: SavedAddress = {
        id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
        ...address,
      };
      const updated = {
        ...user,
        savedAddresses: [...(user.savedAddresses ?? []), newAddr],
      };
      await saveUser(updated);
    },
    [user]
  );

  const removeAddress = useCallback(
    async (id: string) => {
      if (!user) return;
      const updated = {
        ...user,
        savedAddresses: (user.savedAddresses ?? []).filter((a) => a.id !== id),
      };
      await saveUser(updated);
    },
    [user]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        verifyOtp,
        logout,
        updateProfile,
        addAddress,
        removeAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
