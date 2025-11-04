import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { HydrationProvider } from "@/contexts/HydrationContext";
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useHydration } from "@/contexts/HydrationContext";
import * as Haptics from "expo-haptics";

const INTERVALS = [
  { value: 30, label: "30 dakika" },
  { value: 60, label: "1 saat" },
  { value: 90, label: "1.5 saat" },
  { value: 120, label: "2 saat" },
];

function RemindersScreenLegacy() {
  const { data, setReminders } = useHydration();
  const [enabled, setEnabled] = useState(data.remindersEnabled);
  const [selectedInterval, setSelectedInterval] = useState(data.intervalMinutes);

  const handleToggle = async (value: boolean) => {
    if (Platform.OS !== "web") {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    
    if (value && Platform.OS === "web") {
      if (Notification.permission === "denied") {
        Alert.alert(
          "Bildirimler Engellendi",
          "Tarayıcı ayarlarından bildirimlere izin vermeniz gerekiyor.",
        );
        return;
      }
      
      if (Notification.permission === "default") {
        const permission = await Notification.requestPermission();
        if (permission !== "granted") {
          return;
        }
      }
    }
    
    setEnabled(value);
    await setReminders(value, selectedInterval);
  };

  const handleIntervalSelect = async (interval: number) => {
    if (Platform.OS !== "web") {
      await Haptics.selectionAsync();
    }
    setSelectedInterval(interval);
    await setReminders(enabled, interval);
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: "Hatırlatıcılar",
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
          <View style={styles.card}>
            <View style={styles.iconContainer}>
              <Ionicons name="notifications" size={32} color="#4C8CFF" />
            </View>

            <Text style={styles.title}>Hatırlatıcılar</Text>
            <Text style={styles.subtitle}>
              Düzenli su içmeyi unutma! Hatırlatıcıları ayarlayarak sağlıklı kalabilirsin.
            </Text>

            <View style={styles.toggleContainer}>
              <View>
                <Text style={styles.toggleLabel}>Hatırlatıcıları Aç</Text>
                <Text style={styles.toggleSubtext}>
                  Belirli aralıklarla bildirim al
                </Text>
              </View>
              <Switch
                value={enabled}
                onValueChange={handleToggle}
                trackColor={{ false: "#ddd", true: "#7CE8FF" }}
                thumbColor={enabled ? "#4C8CFF" : "#f4f3f4"}
              />
            </View>

            {enabled && (
              <View style={styles.intervalSection}>
                <View style={styles.intervalHeader}>
                  <Ionicons name="time" size={20} color="#666" />
                  <Text style={styles.intervalTitle}>Hatırlatma Aralığı</Text>
                </View>

                <View style={styles.intervals}>
                  {INTERVALS.map((interval) => (
                    <TouchableOpacity
                      key={interval.value}
                      style={[
                        styles.intervalButton,
                        selectedInterval === interval.value && styles.intervalButtonActive,
                      ]}
                      onPress={() => handleIntervalSelect(interval.value)}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.intervalButtonText,
                          selectedInterval === interval.value && styles.intervalButtonTextActive,
                        ]}
                      >
                        {interval.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>💡 İpucu</Text>
            <Text style={styles.infoText}>
              Günde 8-10 bardak su içmek genel tavsiyedir. Hatırlatıcılar sayesinde su içmeyi asla
              unutmazsın!
            </Text>
          </View>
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
  card: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#f9fbff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "800" as const,
    color: "#1a1a1a",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#666",
    lineHeight: 22,
    marginBottom: 24,
  },
  toggleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  toggleLabel: {
    fontSize: 17,
    fontWeight: "600" as const,
    color: "#1a1a1a",
    marginBottom: 4,
  },
  toggleSubtext: {
    fontSize: 13,
    color: "#999",
  },
  intervalSection: {
    marginTop: 24,
  },
  intervalHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  intervalTitle: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: "#1a1a1a",
  },
  intervals: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  intervalButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#f9fbff",
    borderWidth: 2,
    borderColor: "#e0e0e0",
  },
  intervalButtonActive: {
    backgroundColor: "#7CE8FF",
    borderColor: "#4C8CFF",
  },
  intervalButtonText: {
    fontSize: 15,
    fontWeight: "600" as const,
    color: "#666",
  },
  intervalButtonTextActive: {
    color: "#FFF",
  },
  infoCard: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 20,
    padding: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: "#1a1a1a",
    marginBottom: 8,
  },
  infoText: {
    fontSize: 15,
    color: "#666",
    lineHeight: 22,
  },
});

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <HydrationProvider>
          <Stack screenOptions={{ headerShown: false }} />
          <StatusBar style="light" />
        </HydrationProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}