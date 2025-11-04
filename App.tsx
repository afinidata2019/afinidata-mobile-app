import 'react-native-gesture-handler';
import AfiniApp from './AfiniApp';
import theme from './src/theme/app';
import { Provider as PaperProvider } from 'react-native-paper';
import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TipContextProvider } from './src/context/TipContext';
import { FontContextProvider } from './src/context/FontContext';
import { AppVersionProvider } from './src/context/AppVersionContext';
import { PushContextProvider } from './src/context/HandlePushContext';
import { ArticleContextProvider } from './src/context/ArticleContext';
import OfflineScreenProvider from './src/context/OfflineScreenContext';
import { ActitiviesOfflineProvider } from './src/context/ActitiviesOfflineContext';
import './global';
import { UserContextProvider } from './src/context/UserContext';
import { ChildrenContextProvider } from './src/context/ChildrenContext';

const AppState = ({ children }: any) => {
  return (
  <UserContextProvider>
    <ChildrenContextProvider>
      <ActitiviesOfflineProvider>
        <OfflineScreenProvider>
          <PushContextProvider>
            <TipContextProvider>
              <AppVersionProvider>
                <FontContextProvider>
                  <ArticleContextProvider>
                    {children}
                  </ArticleContextProvider>
                </FontContextProvider>
              </AppVersionProvider>
            </TipContextProvider>
          </PushContextProvider>
        </OfflineScreenProvider>
      </ActitiviesOfflineProvider>
    </ChildrenContextProvider>
  </UserContextProvider>
  );
};

const App = () => {
  return (
    <>
      {/* @ts-ignore */}
      <PaperProvider theme={theme}>
          <SafeAreaProvider>
            <AppState>
              <AfiniApp />
            </AppState>
          </SafeAreaProvider>
      </PaperProvider>
    </>
  );
};

export default App;
