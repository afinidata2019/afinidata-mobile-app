import React, { createContext, useState } from 'react';

export const ArticleContext = createContext({} as any);

export const ArticleContextProvider = ({ children }: any) => {
  const [searchText, setSearchText] = useState('');

  return (
    <ArticleContext.Provider
      value={{
        searchText,
        setSearchText,
      }}>
      {children}
    </ArticleContext.Provider>
  );
};
