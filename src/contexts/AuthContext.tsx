import React, { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { request } from '../lib/api';
import type { ClinicUser } from '../types';

export interface AuthContextType {
  user: ClinicUser | null;
  clinicName: string;
  clinicId: number | null;
  isLoading: boolean;
  error: string | null;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  clinicName: '',
  clinicId: null,
  isLoading: true,
  error: null,
  logout: () => {},
  refreshUser: async () => {},
});

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<ClinicUser | null>(null);
  const [clinicName, setClinicName] = useState<string>('');
  const [clinicId, setClinicId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUser = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await request<{
        clinic_id: number;
        clinic_name: string;
        user: ClinicUser;
      }>('/husada/v1/clinic/me');
      
      setUser(data.user);
      setClinicName(data.clinic_name);
      setClinicId(data.clinic_id);
    } catch (err: any) {
      setError(err.message || 'Failed to authenticate user');
      // For development fallback if not logged in WP
      setUser({
        ID: 1,
        display_name: 'Dr. John Doe (Demo)',
        user_email: 'vet@demo.com',
        roles: ['manage_clinic']
      });
      setClinicName('Klinik Husada Utama');
      setClinicId(1);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const logout = () => {
    // Redirect to WP logout page
    window.location.href = '/wp-login.php?action=logout';
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        clinicName,
        clinicId,
        isLoading,
        error,
        logout,
        refreshUser: fetchUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
