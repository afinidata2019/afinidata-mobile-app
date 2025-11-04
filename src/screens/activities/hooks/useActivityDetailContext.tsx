import { useContext } from 'react';
import { ActivityDetailContext } from '../context/ActivityDetailContext';

export const useActivityDetailContext = () => {
  const context = useContext(ActivityDetailContext);

  return context;
};
