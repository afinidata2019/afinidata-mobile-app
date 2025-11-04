import React from 'react';
import ActivityDetailProvider from './context/ActivityDetailContext';
import ActivityDetail from './components/ActivityDetail';

const ActivityDetailScreen = ({ route }: any) => {
  const { item, backTo } = route.params;

  return (
    <ActivityDetailProvider item={item}>
      <ActivityDetail backTo={backTo} />
    </ActivityDetailProvider>
  );
};

export default ActivityDetailScreen;
