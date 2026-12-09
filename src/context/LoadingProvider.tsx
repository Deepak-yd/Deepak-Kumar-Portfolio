import { createContext, PropsWithChildren, useContext, useEffect, useState } from 'react';
import Loading from '../components/Loading';

interface LoadingType {
  isLoading: boolean;
  setIsLoading: (state: boolean) => void;
  setLoading: (percent: number) => void;
}

export const LoadingContext = createContext<LoadingType>({
  isLoading: true,
  setIsLoading: () => {},
  setLoading: () => {},
});

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loading, setLoading] = useState<number>(0);

  useEffect(() => {
    // Safety fallback so loading screen never traps a visitor if 3D asset takes long
    const fallback = window.setTimeout(() => {
      setLoading(100);
    }, 2800);
    return () => window.clearTimeout(fallback);
  }, []);

  return (
    <LoadingContext.Provider value={{ isLoading, setIsLoading, setLoading }}>
      {isLoading && <Loading percent={loading} />}
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within a LoadingProvider');
  }
  return context;
};
