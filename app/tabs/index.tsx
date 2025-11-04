import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Stack } from "expo-router";
import * as Haptics from "expo-haptics";
import { useHydration } from "@/contexts/HydrationContext";
import {WaterGlass} from "../../components/WaterGlass"
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  const { data, progress, isOverflow, addWater, resetDay } = useHydration();
  const [currentTime, setCurrentTime] = useState("");
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      setCurrentTime(`${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`);

      if (hours < 12) {
        setGreeting("Günaydın");
      } else if (hours < 18) {
        setGreeting("İyi günler");
      } else {
        setGreeting("İyi akşamlar");
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleAddWater = async (amount: number) => {
    if (Platform.OS !== "web") {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    await addWater(amount);
  };

  const handleReset = async () => {
    if (Platform.OS !== "web") {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    await resetDay();
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <LinearGradient colors={["#7CE8FF", "#4C8CFF"]} style={styles.gradient}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <View style={styles.greetingRow}>
                <Text style={styles.greeting}>{greeting}, Faruk</Text>
                <View style={styles.dropletGlow}>
                  <Ionicons name="water" size={20} color="#7CE8FF" />
                </View>
              </View>
              <Text style={styles.time}>{currentTime}</Text>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.progressSection}>
              <Text style={styles.label}>Bugün içtiğin su</Text>
              <Text style={styles.amount}>
                {data.currentIntake} <Text style={styles.unit}>/ {data.dailyGoal} ml</Text>
              </Text>

              <View style={styles.glassWrapper}>
                <WaterGlass progress={progress} isOverflow={isOverflow} />
              </View>

              <View style={styles.percentageContainer}>
                <Text style={styles.percentage}>%{Math.round(progress)}</Text>
                <Text style={styles.percentageLabel}>Günlük hedefin</Text>
              </View>
            </View>

            <View style={styles.quickActions}>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => handleAddWater(200)}
                activeOpacity={0.7}
              >
                <LinearGradient
                  colors={["#7CE8FF", "#4C8CFF"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.addButtonGradient}
                >
                  <View style={styles.buttonContent}>
                    <Ionicons name="water" size={18} color="#FFF" />
                    <Text style={styles.addButtonText}>+200ml</Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.addButton}
                onPress={() => handleAddWater(300)}
                activeOpacity={0.7}
              >
                <LinearGradient
                  colors={["#7CE8FF", "#4C8CFF"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.addButtonGradient}
                >
                  <View style={styles.buttonContent}>
                    <Ionicons name="water" size={18} color="#FFF" />
                    <Text style={styles.addButtonText}>+300ml</Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.addButton}
                onPress={() => handleAddWater(500)}
                activeOpacity={0.7}
              >
                <LinearGradient
                  colors={["#7CE8FF", "#4C8CFF"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.addButtonGradient}
                >
                  <View style={styles.buttonContent}>
                    <Ionicons name="water" size={18} color="#FFF" />
                    <Text style={styles.addButtonText}>+500ml</Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            <View style={styles.achievementsPreview}>
              <View style={styles.achievementsTitleRow}>
                <Text style={styles.achievementsTitle}>Rozetlerim</Text>
                <View style={styles.goldBadgeIcon}>
                  <LinearGradient
                    colors={["#FFD700", "#FFA500"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.badgeIconGradient}
                  >
                    <Ionicons name="trophy" size={16} color="#FFF" />
                  </LinearGradient>
                </View>
              </View>
              <View style={styles.badges}>
                {data.achievements.includes("PERFECT_DAY") && (
                  <View style={styles.badge}>
                    <Ionicons name="checkmark-circle" size={24} color="#4C8CFF" />
                  </View>
                )}
                {data.achievements.includes("GOAL_EXCEEDED") && (
                  <View style={styles.badge}>
                    <Ionicons name="trophy" size={24} color="#FFD700" />
                  </View>
                )}
                {data.achievements.includes("THREE_DAYS") && (
                  <View style={styles.badge}>
                    <Ionicons name="trophy" size={24} color="#FF6B6B" />
                  </View>
                )}
              </View>
            </View>
          </View>

          <View style={styles.motivationCard}>
            <Text style={styles.motivationText}>
              {progress >= 100
                ? "Harika gidiyorsun!"
                : progress >= 60
                ? `Günün %${Math.round(100 - progress)}'ını tamamladın.`
                : "Su molası zamanı!"}
            </Text>
            <Text style={styles.motivationDate}>
              {new Date().toLocaleDateString("tr-TR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.resetButton}
            onPress={handleReset}
            activeOpacity={0.7}
          >
            <Ionicons name="refresh" size={20} color="#4C8CFF" />
            <Text style={styles.resetButtonText}>Yeni güne başla</Text>
          </TouchableOpacity>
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
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 24,
  },
  headerContent: {
    gap: 6,
  },
  greetingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  greeting: {
    fontSize: 28,
    fontWeight: "700" as const,
    color: "#FFF",
    letterSpacing: -0.5,
  },
  dropletGlow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#7CE8FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 6,
  },
  time: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.85)",
    fontWeight: "500" as const,
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 32,
    padding: 28,
    marginBottom: 16,
    shadowColor: "#4C8CFF",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 10,
  },
  progressSection: {
    alignItems: "center",
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    color: "#8E9AA8",
    marginBottom: 8,
    fontWeight: "600" as const,
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },
  amount: {
    fontSize: 34,
    fontWeight: "800" as const,
    color: "#1A2332",
    marginBottom: 24,
    letterSpacing: -1,
  },
  unit: {
    fontSize: 18,
    fontWeight: "600" as const,
    color: "#A8B4C4",
  },
  glassWrapper: {
    marginVertical: 24,
  },
  percentageContainer: {
    alignItems: "center",
    marginTop: 16,
  },
  percentage: {
    fontSize: 24,
    fontWeight: "700" as const,
    color: "#4C8CFF",
  },
  percentageLabel: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  quickActions: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 24,
  },
  addButton: {
    flex: 1,
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#4C8CFF",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
  addButtonGradient: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 18,
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  addButtonText: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "700" as const,
    letterSpacing: 0.3,
  },
  achievementsPreview: {
    borderTopWidth: 1,
    borderTopColor: "#F0F3F7",
    paddingTop: 20,
  },
  achievementsTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },
  achievementsTitle: {
    fontSize: 16,
    fontWeight: "700" as const,
    color: "#1A2332",
    letterSpacing: 0.2,
  },
  goldBadgeIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#FFD700",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  badgeIconGradient: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  badges: {
    flexDirection: "row",
    gap: 12,
  },
  badge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#F9FBFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2.5,
    borderColor: "#E8F0FE",
    shadowColor: "#4C8CFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  motivationCard: {
    backgroundColor: "rgba(255, 255, 255, 0.96)",
    borderRadius: 22,
    padding: 22,
    marginBottom: 16,
    alignItems: "center",
    shadowColor: "#4C8CFF",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  motivationText: {
    fontSize: 17,
    fontWeight: "600" as const,
    color: "#1A2332",
    textAlign: "center",
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  motivationDate: {
    fontSize: 13,
    color: "#8E9AA8",
    fontWeight: "500" as const,
  },
  resetButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.96)",
    paddingVertical: 16,
    borderRadius: 18,
    gap: 8,
    borderWidth: 1.5,
    borderColor: "rgba(76, 140, 255, 0.2)",
    shadowColor: "#4C8CFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  resetButtonText: {
    color: "#4C8CFF",
    fontSize: 15,
    fontWeight: "700" as const,
    letterSpacing: 0.3,
  },
});
