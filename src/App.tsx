import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import MainContainer from './components/MainContainer';
import { SmoothScrollProvider } from './components/SmoothScrollContext';
import { LoadingProvider } from './context/LoadingProvider';
import { ThemeProvider } from './context/ThemeProvider';

const HeroPortraitStage = lazy(() => import('./components/HeroPortraitStage'));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <SmoothScrollProvider>
          <LoadingProvider>
            <Suspense fallback={null}>
              <MainContainer>
                <HeroPortraitStage />
              </MainContainer>
            </Suspense>
          </LoadingProvider>
        </SmoothScrollProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
