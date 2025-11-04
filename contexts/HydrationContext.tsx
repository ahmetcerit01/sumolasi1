import AsyncStorage from "@react-native-async-storage/async-storage";
import createContextHook from "@nkzw/create-context-hook";
import { useEffect, useState, useCallback, useMemo } from "react";

const STORAGE_KEY = "hydration_data";
const HISTORY_KEY = "hydration_history";

export type Achievement = 
  | "FIRST_DAY"
  | "THREE_DAYS"
  | "WEEK_STREAK"
  | "GOAL_EXCEEDED"
  | "PERFECT_DAY"
  | "EARLY_BIRD"
  | "NIGHT_OWL"
  | "HYDRATION_MASTER"
  | "CONSISTENCY_KING"
  | "OVERACHIEVER"
  | "WATER_WARRIOR"
  | "MONTH_CHAMPION"
  | "SPEED_DRINKER"
  | "STEADY_SIPPER"
  | "WEEKEND_WARRIOR";

interface DayRecord {
  date: string;
  intake: number;
  goal: number;
  goalMet: boolean;
}

interface HydrationData {
  currentIntake: number;
  dailyGoal: number;
  remindersEnabled: boolean;
  intervalMinutes: number;
  achievements: Achievement[];
  lastResetDate: string;
  isDarkMode: boolean;
}

const DEFAULT_DATA: HydrationData = {
  currentIntake: 0,
  dailyGoal: 2500,
  remindersEnabled: false,
  intervalMinutes: 120,
  achievements: [],
  lastResetDate: new Date().toDateString(),
  isDarkMode: false,
};

const calculateStreak = (historyData: DayRecord[]): number => {
  let streak = 0;
  for (const record of historyData) {
    if (record.goalMet) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
};

export const [HydrationProvider, useHydration] = createContextHook(() => {
  const [data, setData] = useState<HydrationData>(DEFAULT_DATA);
  const [history, setHistory] = useState<DayRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const saveData = useCallback(async (newData: HydrationData) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
      setData(newData);
    } catch (error) {
      console.error("Error saving hydration data:", error);
    }
  }, []);

  const saveHistory = useCallback(async (newHistory: DayRecord[]) => {
    try {
      await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
      setHistory(newHistory);
    } catch (error) {
      console.error("Error saving history:", error);
    }
  }, []);

  const checkAndResetDaily = useCallback(async () => {
    const today = new Date().toDateString();
    if (data.lastResetDate !== today) {
      const yesterday: DayRecord = {
        date: data.lastResetDate,
        intake: data.currentIntake,
        goal: data.dailyGoal,
        goalMet: data.currentIntake >= data.dailyGoal,
      };

      const newHistory = [yesterday, ...history].slice(0, 30);
      await saveHistory(newHistory);

      const newAchievements = [...data.achievements];
      if (yesterday.goalMet && !newAchievements.includes("FIRST_DAY") && newHistory.length === 1) {
        newAchievements.push("FIRST_DAY");
      }

      const streak = calculateStreak(newHistory);
      if (streak >= 3 && !newAchievements.includes("THREE_DAYS")) {
        newAchievements.push("THREE_DAYS");
      }
      if (streak >= 7 && !newAchievements.includes("WEEK_STREAK")) {
        newAchievements.push("WEEK_STREAK");
      }

      await saveData({
        ...data,
        currentIntake: 0,
        lastResetDate: today,
        achievements: newAchievements,
      });
    }
  }, [data, history, saveData, saveHistory]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [stored, storedHistory] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEY),
          AsyncStorage.getItem(HISTORY_KEY),
        ]);

        if (stored) {
          const parsed = JSON.parse(stored) as HydrationData;
          setData(parsed);
        }

        if (storedHistory) {
          const parsedHistory = JSON.parse(storedHistory) as DayRecord[];
          setHistory(parsedHistory);
        }
      } catch (error) {
        console.error("Error loading hydration data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      checkAndResetDaily();
    }
  }, [isLoading, checkAndResetDaily]);

  const addWater = useCallback(async (amount: number) => {
    const newIntake = data.currentIntake + amount;
    const newAchievements = [...data.achievements];

    if (newIntake >= data.dailyGoal && !newAchievements.includes("PERFECT_DAY")) {
      newAchievements.push("PERFECT_DAY");
    }

    if (newIntake > data.dailyGoal && !newAchievements.includes("GOAL_EXCEEDED")) {
      newAchievements.push("GOAL_EXCEEDED");
    }

    await saveData({
      ...data,
      currentIntake: newIntake,
      achievements: newAchievements,
    });
  }, [data, saveData]);

  const resetDay = useCallback(async () => {
    await saveData({
      ...data,
      currentIntake: 0,
      lastResetDate: new Date().toDateString(),
    });
  }, [data, saveData]);

  const setDailyGoal = useCallback(async (goal: number) => {
    await saveData({ ...data, dailyGoal: goal });
  }, [data, saveData]);

  const setReminders = useCallback(async (enabled: boolean, interval: number) => {
    await saveData({
      ...data,
      remindersEnabled: enabled,
      intervalMinutes: interval,
    });
  }, [data, saveData]);

  const toggleDarkMode = useCallback(async () => {
    await saveData({ ...data, isDarkMode: !data.isDarkMode });
  }, [data, saveData]);

  const progress = Math.min((data.currentIntake / data.dailyGoal) * 100, 100);
  const isOverflow = data.currentIntake > data.dailyGoal;
  const streak = calculateStreak(history);

  return useMemo(() => ({
    data,
    history,
    isLoading,
    progress,
    isOverflow,
    streak,
    addWater,
    resetDay,
    setDailyGoal,
    setReminders,
    toggleDarkMode,
  }), [data, history, isLoading, progress, isOverflow, streak, addWater, resetDay, setDailyGoal, setReminders, toggleDarkMode]);
});
