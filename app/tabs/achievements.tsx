import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Stack } from "expo-router";
import { Trophy, CheckCircle, Star, Flame, Award, Sunrise, Moon, Crown, Target, Zap, Shield, Calendar, Coffee, Sun } from "lucide-react-native";
import { useHydration } from "@/contexts/HydrationContext";
import type { Achievement } from "@/contexts/HydrationContext";

interface AchievementCard {
  id: Achievement;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ACHIEVEMENTS: AchievementCard[] = [
  {
    id: "FIRST_DAY",
    title: "İlk Gün Tamam!",
    description: "İlk günü başarıyla tamamladın 🎉",
    icon: <CheckCircle size={32} color="#FFD700" fill="#FFD700" />,
  },
  {
    id: "THREE_DAYS",
    title: "3 Günlük Seri",
    description: "3 gün üst üste hedefine ulaştın 🔥",
    icon: <Flame size={32} color="#FF6B35" />,
  },
  {
    id: "WEEK_STREAK",
    title: "Haftalık Şampiyon",
    description: "7 gün boyunca hedefini tutturdun! 🏆",
    icon: <Trophy size={32} color="#FFD700" />,
  },
  {
    id: "MONTH_CHAMPION",
    title: "Aylık Efsane",
    description: "30 gün boyunca hedefini tutturdun! 🎖️",
    icon: <Calendar size={32} color="#FF1493" />,
  },
  {
    id: "GOAL_EXCEEDED",
    title: "Hedefi Geçtin!",
    description: "Günlük hedefini aştın, harika! ⭐",
    icon: <Star size={32} color="#FFD700" fill="#FFD700" />,
  },
  {
    id: "PERFECT_DAY",
    title: "Mükemmel Gün",
    description: "Hedefini tam olarak tutturdun! 💎",
    icon: <Award size={32} color="#4C8CFF" />,
  },
  {
    id: "EARLY_BIRD",
    title: "Erken Kuş",
    description: "Sabah 9'dan önce ilk suyunu içtin! 🌅",
    icon: <Sunrise size={32} color="#FF8C42" />,
  },
  {
    id: "NIGHT_OWL",
    title: "Gece Kuşu",
    description: "Gece 11'den sonra su içtin! 🦉",
    icon: <Moon size={32} color="#7B68EE" />,
  },
  {
    id: "HYDRATION_MASTER",
    title: "Hidrasyon Ustası",
    description: "5 gün üst üste hedefin üstüne çıktın! 💪",
    icon: <Crown size={32} color="#FFD700" fill="#FFD700" />,
  },
  {
    id: "CONSISTENCY_KING",
    title: "İstikrar Kralı",
    description: "14 gün boyunca hedefini tutturdun! 👑",
    icon: <Crown size={32} color="#9932CC" />,
  },
  {
    id: "OVERACHIEVER",
    title: "Hedef Aşan",
    description: "Hedefinin 2 katını içtin! 🚀",
    icon: <Target size={32} color="#FF4500" />,
  },
  {
    id: "WATER_WARRIOR",
    title: "Su Savaşçısı",
    description: "Toplam 50 litre su içtin! ⚔️",
    icon: <Shield size={32} color="#4169E1" />,
  },
  {
    id: "SPEED_DRINKER",
    title: "Hızlı İçici",
    description: "5 dakikada 500ml su içtin! ⚡",
    icon: <Zap size={32} color="#FFD700" />,
  },
  {
    id: "STEADY_SIPPER",
    title: "Düzenli İçici",
    description: "Gün içinde 8 kez su içtin! ☕",
    icon: <Coffee size={32} color="#8B4513" />,
  },
  {
    id: "WEEKEND_WARRIOR",
    title: "Hafta Sonu Kahramanı",
    description: "Hafta sonu da hedefini tutturdun! 🌞",
    icon: <Sun size={32} color="#FFA500" />,
  },
];

export default function AchievementsScreen() {
  const { data, streak } = useHydration();

  const isUnlocked = (id: Achievement): boolean => {
    return data.achievements.includes(id);
  };

  const unlockedCount = data.achievements.length;
  const totalCount = ACHIEVEMENTS.length;

  return (
    <>
      <Stack.Screen
        options={{
          title: "Rozetler",
          headerStyle: {
            backgroundColor: "#7CE8FF",
          },
          headerTintColor: "#FFF",
          headerTitleStyle: {
            fontWeight: "700" as const,
          },
        }}
      />
      <LinearGradient colors={["#7CE8FF", "#4C8CFF"]} style={styles.gradient}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.statsCard}>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{unlockedCount}/{totalCount}</Text>
                <Text style={styles.statLabel}>Rozet</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{streak}</Text>
                <Text style={styles.statLabel}>Günlük Seri</Text>
              </View>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Rozetlerin</Text>

          <View style={styles.achievementsGrid}>
            {ACHIEVEMENTS.map((achievement) => {
              const unlocked = isUnlocked(achievement.id);
              return (
                <View
                  key={achievement.id}
                  style={[
                    styles.achievementCard,
                    !unlocked && styles.achievementCardLocked,
                  ]}
                >
                  <View
                    style={[
                      styles.iconContainer,
                      !unlocked && styles.iconContainerLocked,
                    ]}
                  >
                    {unlocked ? achievement.icon : <Trophy size={32} color="#ccc" />}
                  </View>
                  <Text
                    style={[
                      styles.achievementTitle,
                      !unlocked && styles.textLocked,
                    ]}
                  >
                    {achievement.title}
                  </Text>
                  <Text
                    style={[
                      styles.achievementDescription,
                      !unlocked && styles.textLocked,
                    ]}
                  >
                    {achievement.description}
                  </Text>
                  {!unlocked && (
                    <View style={styles.lockedBadge}>
                      <Text style={styles.lockedText}>🔒</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>

          {unlockedCount === totalCount && (
            <View style={styles.congratsCard}>
              <Text style={styles.congratsTitle}>🎊 Tebrikler!</Text>
              <Text style={styles.congratsText}>
                Tüm rozetleri açtın! Harika bir iş çıkardın!
              </Text>
            </View>
          )}
        </ScrollView>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  statsCard: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    fontSize: 32,
    fontWeight: "800" as const,
    color: "#4C8CFF",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500" as const,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: "#e0e0e0",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700" as const,
    color: "#FFF",
    marginBottom: 16,
  },
  achievementsGrid: {
    gap: 16,
  },
  achievementCard: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    position: "relative",
  },
  achievementCardLocked: {
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#f9fbff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  iconContainerLocked: {
    backgroundColor: "#f5f5f5",
  },
  achievementTitle: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: "#1a1a1a",
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  textLocked: {
    color: "#aaa",
  },
  lockedBadge: {
    position: "absolute",
    top: 16,
    right: 16,
  },
  lockedText: {
    fontSize: 20,
  },
  congratsCard: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 20,
    padding: 24,
    marginTop: 8,
    alignItems: "center",
  },
  congratsTitle: {
    fontSize: 24,
    fontWeight: "800" as const,
    color: "#1a1a1a",
    marginBottom: 8,
  },
  congratsText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 22,
  },
});
