import React, { ReactNode, createContext, useState } from 'react';

interface Activity {
  slug: string;
  post: {
    thumbnail: string;
    id: any;
  };
  title: string;
  img_link: string | null;
  default_img: string | null;
}

interface ActivityDetailContextI {
  activity: Activity;
  updateCurrenActivity: (item: Activity) => void;
}

export const ActivityDetailContext = createContext({} as ActivityDetailContextI);

interface Params {
  item: Activity;
  children: ReactNode;
}

const ActivityDetailProvider = ({ item, children }: Params) => {
  const [activity, setActivity] = useState<Activity>(item);

  const updateCurrenActivity = (item: Activity) => setActivity(item);

  return (
    <ActivityDetailContext.Provider value={{ activity, updateCurrenActivity }}>
      {children}
    </ActivityDetailContext.Provider>
  );
};

export default ActivityDetailProvider;
