// ChildContext.tsx
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type AgeRange = '0-5' | '6-11' | '12-17' | '18-23' | '24-29' | '30-35';

type Milestone = {
  completed: boolean;
  area: number;
};

type MilestonesByRange = {
  [K in AgeRange]?: Milestone[];
};

type Child = {
  id: string;
  name: string;
  bDay: string;
  milestones: MilestonesByRange;
};
type ChildContextType = {
  children: Child[];
  activeChild: Child | null;
  setChildren: (children: Child[]) => void;
  setActiveChild: (id: string) => void;
  addChild: (child: Child) => void;
  removeChild: (id: string) => void;
  activeChildMonths: () => number;
  updateChild: (child: Child) => void;
  clearChildrenData: () => void;
  updateMilestones: (newMilestones: Milestone[]) => void;
  getCurrentMilestones: () => Milestone[];
};

const ChildrenContext = createContext<ChildContextType | undefined>(undefined);

const STORAGE_KEY = 'CHILDREN_DATA';

function monthsPassed(dateStr: string) {
  const inputDate = new Date(dateStr);
  const today = new Date();

  // Calculate difference in years and months
  let years = today.getFullYear() - inputDate.getFullYear();
  let months = today.getMonth() - inputDate.getMonth();

  let totalMonths = years * 12 + months;

  // If the current day is less than the input day, subtract one month
  if (today.getDate() < inputDate.getDate()) {
    totalMonths -= 1;
  }

  return totalMonths >= 0 ? totalMonths : 0; // Ensure it's not negative
}

function getAgeRange(months: number): AgeRange {
  if (months <= 5) return '0-5';
  if (months <= 11) return '6-11';
  if (months <= 17) return '12-17';
  if (months <= 23) return '18-23';
  if (months <= 29) return '24-29';
  return '30-35';
}

export const ChildrenContextProvider = ({ children }: { children: ReactNode }) => {
  const [childList, setChildList] = useState<Child[]>([]);
  const [activeChildId, setActiveChildId] = useState<string | null>(null);

  // Load from storage on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) {
          const parsed = JSON.parse(json);
          setChildList(parsed.children || []);
          setActiveChildId(parsed.activeChildId || null);
        }
      } catch (e) {
        console.error('Failed to load children', e);
      }
    };
    loadData();
  }, []);

  // Save to storage whenever data changes
  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ children: childList, activeChildId })
        );
      } catch (e) {
        console.error('Failed to save children', e);
      }
    };
    saveData();
  }, [childList, activeChildId]);

  const addChild = (child: Child) => {
    setChildList((prev) => [...prev, child]);
    setActiveChildId(child.id); // added child as active
  };

  const removeChild = (id: string) => {
    setChildList((prev) => {
      if (prev.length <= 1) {
        // Can't remove if it's the only child
        return prev;
      }

      const newList = prev.filter((c) => c.id !== id);

      if (id === activeChildId) {
        // If active child is removed, set another one as active
        const newActive = newList[0]; // pick the first remaining child
        setActiveChildId(newActive.id);
      }

      return newList;
    });
  };

  const setActiveChild = (id: string) => {
    setActiveChildId(id);
  };

  const activeChildMonths = () => {
    let activeChild = childList.find((c) => c.id === activeChildId)?.bDay;
    if (activeChild === undefined) return 0;
    return monthsPassed(activeChild);
  };

  const updateChild = (child: any) => {
    let exists = childList.find((c) => c.id === child.id);

    let updated;
    if (exists) {
      // Modify existing child
      updated = childList.map((c) => (c.id === child.id ? { ...c, ...child } : c));
      setChildList(updated);
    }
  };

  function updateMilestones(newMilestones: Milestone[]): void {
    const child = childList.find((c) => c.id === activeChildId) || null;
    if (child === null) return;
    const months = monthsPassed(child.bDay);
    const range = getAgeRange(months);
    updateChild({
      ...child,
      milestones: {
        ...child.milestones,
        [range]: newMilestones,
      },
    });
  }

  function getCurrentMilestones(): Milestone[] {
    const child = childList.find((c) => c.id === activeChildId) || null;
    if (child === null) return [];
    const months = monthsPassed(child.bDay);
    const range = getAgeRange(months);
    return child.milestones[range] || [];
  }

  const clearChildrenData = async () => {
    setChildList([]);
    setActiveChildId(null);
    await AsyncStorage.setItem(STORAGE_KEY, '{}');
  };

  const value: ChildContextType = {
    children: childList,
    activeChild: childList.find((c) => c.id === activeChildId) || null,
    setChildren: setChildList,
    setActiveChild,
    addChild,
    removeChild,
    activeChildMonths,
    updateChild,
    clearChildrenData,
    updateMilestones,
    getCurrentMilestones,
  };

  return <ChildrenContext.Provider value={value}>{children}</ChildrenContext.Provider>;
};

export const useChildren = () => {
  const ctx = useContext(ChildrenContext);
  if (!ctx) {
    throw new Error('useChildren must be used within a ChildProvider');
  }
  return ctx;
};
