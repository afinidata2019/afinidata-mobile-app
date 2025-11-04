import * as SQLite from 'expo-sqlite';
import NetInfo from '@react-native-community/netinfo';
import React, { createContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ActitiviesOfflineContext = createContext({} as any);

const db = SQLite.openDatabaseSync('db.afiniDB');

interface ActivityI {
  id: number;
  title: string;
  body: string;
  image: string;
  created_at: string;
  post_id: any;
  user_id: any;
  type_entry: 'user' | 'generic';
}

const storeSavedActivities = async (activities: any) => {
  let raw = JSON.stringify(activities);
  await AsyncStorage.setItem('@savedActivities', raw);
  return activities;
};

export interface ActivityOfflinePayloadI {
  title: string;
  body: string;
  image: string;
  post_id: any;
  type: 'user' | 'generic';
}

export const ActitiviesOfflineProvider = ({ children }: any) => {
  const [activities, setActivities] = useState<any>({});
  const [activity, setActivity] = useState<ActivityI>({
    id: 0,
    title: '',
    body: '',
    image: '',
    created_at: '',
    post_id: 0,
    user_id: undefined,
    type_entry: 'user',
  });
  const [totalRows, setTotalRows] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      loadSavedActivities();
    })();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('@savedActivities', JSON.stringify(activities));
      } catch (e) {
        console.error('Failed to save children', e);
      }
    };
    saveData();
  }, [activities]);

  const loadSavedActivities = async () => {
    let raw = await AsyncStorage.getItem('@savedActivities');
    if (raw) {
      let parsed = JSON.parse(raw);
      console.log('loaded activis');
      console.log(raw);
      setActivities(parsed);
    } else {
      setActivities({});
    }
  };

  const getActivities = async (type?: 'user' | 'generic'): Promise<any> => {
    return activities;
  };

  const getActivityById = (id: any) => {
    console.log(id);
    console.log(Object.keys(activities));
    console.log(activities[id]);
    setActivity(activities[id]);
    return activities[id];
  };

  const getActivityByAfinidataPostId = (id: any) => {
    return activities[id];
  };

  const addActivity = (payload: any) => {
    const typeEntry = payload.type || 'user';
    console.log('saving', payload);
    setActivities((prev: any) => ({
      ...prev,
      [payload.post_id]: payload,
    }));
  };

  const deleteActivity = (id: any) => {
    setActivities((prev: any) => {
      const newData = { ...prev };
      delete newData[id];
      return newData;
    });
  };

  return (
    <ActitiviesOfflineContext.Provider
      value={{
        activities,
        activity,
        loading,
        totalRows,
        getActivities,
        getActivityById,
        addActivity,
        deleteActivity,
        getActivityByAfinidataPostId,
      }}>
      {children}
    </ActitiviesOfflineContext.Provider>
  );
};
