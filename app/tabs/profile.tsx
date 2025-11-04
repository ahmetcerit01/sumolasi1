import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Switch,
  Platform,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useHydration } from "../../contexts/HydrationContext";
import * as Haptics from "expo-haptics";

export default function ProfileScreen() {
  const { data, setDailyGoal, toggleDarkMode } = useHydration();
  const [goalInput, setGoalInput] = useState(data.dailyGoal.toString());
  const [isEditingGoal, setIsEditingGoal] = useState(false);

  const handleSaveGoal = async () => {
    const newGoal = parseInt(goalInput, 10);
    if (isNaN(newGoal) || newGoal < 500 || newGoal > 10000) {
      Alert.alert("Geçersiz Değer", "Lütfen 500-10000 ml arasında bir değer girin.");
      setGoalInput(data.dailyGoal.toString());
      return;
    }

    if (Platform.OS !== "web") {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }

    await setDailyGoal(newGoal);
    setIsEditingGoal(false);
  };

  const handleToggleDarkMode = async () => {
    if (Platform.OS !== "web") {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    await toggleDarkMode();
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: "Profil",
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
          <View style={styles.profileHeader}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={48} color="#FFF" />
            </View>
            <Text style={styles.name}>Faruk</Text>
            <Text style={styles.subtitle}>Su içme yolculuğunda!</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.settingItem}>
            <View style={styles.settingHeader}>
                <Ionicons name="flag" size={24} color="#4C8CFF" />
                <Text style={styles.settingTitle}>Günlük Hedef</Text>
              </View>

              {isEditingGoal ? (
                <View style={styles.goalEditContainer}>
                  <TextInput
                    style={styles.goalInput}
                    value={goalInput}
                    onChangeText={setGoalInput}
                    keyboardType="numeric"
                    placeholder="2500"
                    placeholderTextColor="#999"
                  />
                  <Text style={styles.unit}>ml</Text>
                  <TouchableOpacity
                    style={styles.saveButton}
                    onPress={handleSaveGoal}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="checkmark" size={20} color="#FFF" />
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.goalValue}
                  onPress={() => setIsEditingGoal(true)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.goalText}>{data.dailyGoal} ml</Text>
                  <Text style={styles.editText}>Düzenle</Text>
                </TouchableOpacity>
              )}

              <Text style={styles.settingDescription}>
                Önerilen: 2000-3000 ml arası
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.settingItem}>
            <View style={styles.settingHeader}>
                <Ionicons name="moon" size={24} color="#4C8CFF" />
                <Text style={styles.settingTitle}>Karanlık Mod</Text>
              </View>
              <Switch
                value={data.isDarkMode}
                onValueChange={handleToggleDarkMode}
                trackColor={{ false: "#ddd", true: "#7CE8FF" }}
                thumbColor={data.isDarkMode ? "#4C8CFF" : "#f4f3f4"}
              />
              <Text style={styles.settingDescription}>
                Gece kullanımı için koyu tema
              </Text>
            </View>
          </View>

          <View style={styles.statsCard}>
            <Text style={styles.statsTitle}>İstatistikler</Text>
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{data.currentIntake}</Text>
                <Text style={styles.statLabel}>Bugün (ml)</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{data.achievements.length}</Text>
                <Text style={styles.statLabel}>Rozet</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>
                  {Math.round((data.currentIntake / data.dailyGoal) * 100)}%
                </Text>
                <Text style={styles.statLabel}>İlerleme</Text>
              </View>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>💧 Su İçmenin Faydaları</Text>
            <View style={styles.benefitsList}>
              <Text style={styles.benefit}>• Enerji seviyesini artırır</Text>
              <Text style={styles.benefit}>• Cildi nemlendirir</Text>
              <Text style={styles.benefit}>• Metabolizmayı hızlandırır</Text>
              <Text style={styles.benefit}>• Toksinleri atılmasına yardımcı olur</Text>
            </View>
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
  profileHeader: {
    alignItems: "center",
    marginBottom: 24,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    borderWidth: 3,
    borderColor: "#FFF",
  },
  name: {
    fontSize: 28,
    fontWeight: "800" as const,
    color: "#FFF",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: "rgba(255, 255, 255, 0.9)",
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
  settingItem: {
    marginBottom: 20,
  },
  settingHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  settingTitle: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: "#1a1a1a",
  },
  goalEditContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  goalInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: "600" as const,
    color: "#1a1a1a",
    backgroundColor: "#f9fbff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#4C8CFF",
  },
  unit: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: "#666",
  },
  saveButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#4C8CFF",
    alignItems: "center",
    justifyContent: "center",
  },
  goalValue: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#f9fbff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  goalText: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: "#1a1a1a",
  },
  editText: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: "#4C8CFF",
  },
  settingDescription: {
    fontSize: 13,
    color: "#999",
    marginTop: 8,
  },
  divider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginVertical: 20,
  },
  statsCard: {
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
  statsTitle: {
    fontSize: 20,
    fontWeight: "800" as const,
    color: "#1a1a1a",
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#f9fbff",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "800" as const,
    color: "#4C8CFF",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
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
    marginBottom: 12,
  },
  benefitsList: {
    gap: 8,
  },
  benefit: {
    fontSize: 15,
    color: "#666",
    lineHeight: 22,
  },
});
