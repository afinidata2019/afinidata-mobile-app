import React, { createContext, useState } from 'react';
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
} from '@expo-google-fonts/montserrat';

export const FontContext = createContext({} as any);

export const FontContextProvider = ({ children }: any) => {
  const [ready] = useState(false);

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  if (!fontsLoaded) return null;

  return <FontContext.Provider value={{ ready }}>{children}</FontContext.Provider>;
};
