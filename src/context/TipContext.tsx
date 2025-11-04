import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useEffect, useState } from 'react';
import { Tip } from '../interfaces/activities.interface';
import { getUserTip } from '../services/content-manager.services';
import { RootState } from '../store';
import { useChildren } from './ChildrenContext';
import i18n from '../helpers/i18n';

export const TipContext = createContext({} as any);

export const TipContextProvider = ({ children }: any) => {
  const { activeChild } = useChildren();
  const [tip, setTip] = useState<Tip>({} as any);
  const [instanceName, setInstanceName] = useState('');
  const [isReadyTip, setIsReadyTip] = useState(false);

  const getTip = useCallback(async () => {
    if (activeChild) {
      try {
        setIsReadyTip(false);
        setInstanceName(activeChild.name);
        const response = await getUserTip(150342, 31233, i18n.currentLocale());
        const { id, title = '', text = '', articles = [], posts = [] } = response.data;

        const newTips: Tip[] = [];
        const newTip: Tip = {
          id: id,
          title: title,
          text: text,
          user_id: 123,
          instance: activeChild.id,
          articles: articles,
          activities: posts,
        };
        newTips.push(newTip);
        AsyncStorage.setItem('@tip', JSON.stringify(newTips));
        setTip(newTip);
        setIsReadyTip(true);
      } catch (e: any) {
        console.error('error en TipContext ' + e.response);
        setIsReadyTip(true);
      }
    }
  }, [activeChild]);

  useEffect(() => {
    getTip();
  }, [getTip]);

  return (
    <TipContext.Provider
      value={{
        tip,
        instanceName,
        isReadyTip,
        setTip,
        getTip,
      }}>
      {children}
    </TipContext.Provider>
  );
};
