import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Stack } from "expo-router";
import { useHydration } from "../../contexts/HydrationContext";
import { Ionicons } from "@expo/vector-icons";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CHART_WIDTH = SCREEN_WIDTH - 80;
const BAR_WIDTH = (CHART_WIDTH - 40) / 5;
const MAX_BAR_HEIGHT = 200;

const WEEKDAY_LABELS: { [key: number]: string } = {
  0: "Paz",
  1: "Pzt",
  2: "Sal",
  3: "Çar",
  4: "Per",
  5: "Cum",
  6: "Cmt",
};

export default function HistoryScreen() {
  const { history, data } = useHydration();

  const getLast5Days = () => {
    const today = new Date();
    const last5Days = [];

    for (let i = 4; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateString = date.toDateString();
      const dayOfWeek = date.getDay();

      const historyRecord = history.find((h) => h.date === dateString);

      if (i === 0) {
        last5Days.push({
          label: WEEKDAY_LABELS[dayOfWeek],
          value: data.currentIntake,
          goal: data.dailyGoal,
          date: dateString,
          isToday: true,
        });
      } else {
        last5Days.push({
          label: WEEKDAY_LABELS[dayOfWeek],
          value: historyRecord?.intake || 0,
          goal: historyRecord?.goal || data.dailyGoal,
          date: dateString,
          isToday: false,
        });
      }
    }

    return last5Days;
  };

  const chartData = getLast5Days();
  const maxValue = Math.max(...chartData.map((d) => Math.max(d.value, d.goal)));
  const average = Math.round(
    chartData.reduce((sum, d) => sum + d.value, 0) / chartData.length
  );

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
            <Text style={styles.title}>Geçmiş 💧</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Son 5 Gün</Text>
              <TouchableOpacity style={styles.infoButton}>
                <Ionicons name="information-circle-outline" size={20} color="#666" />
              </TouchableOpacity>
            </View>

            <View style={styles.chartContainer}>
              <View style={styles.chart}>
                {chartData.map((item, index) => {
                  const barHeight =
                    (item.value / maxValue) * MAX_BAR_HEIGHT || 10;
                  const isToday = item.isToday;

                  return (
                    <View key={index} style={styles.barWrapper}>
                      <View style={styles.barContainer}>
                        <LinearGradient
                          colors={
                            isToday
                              ? ["#AEEFFF", "#4C8CFF"]
                              : ["#C8F1FF", "#7CE8FF"]
                          }
                          style={[
                            styles.bar,
                            { height: barHeight },
                            isToday && styles.todayBar,
                          ]}
                        >
                          <Text style={styles.barValue}>
                            {Math.round(item.value)}
                          </Text>
                        </LinearGradient>
                      </View>
                      <Text
                        style={[
                          styles.barLabel,
                          isToday && styles.todayLabel,
                        ]}
                      >
                        {item.label}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>

            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Ortalama</Text>
                <Text style={styles.statValue}>{average} ml / gün</Text>
              </View>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Haftalık Özet</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Bugün</Text>
              <Text style={styles.infoValue}>{data.currentIntake} ml</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Günlük Hedef</Text>
              <Text style={styles.infoValue}>{data.dailyGoal} ml</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Ortalama</Text>
              <Text style={styles.infoValue}>{average} ml</Text>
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
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "800" as const,
    color: "#FFF",
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 32,
    padding: 24,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: "#1a1a1a",
  },
  infoButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#f9fbff",
    alignItems: "center",
    justifyContent: "center",
  },
  chartContainer: {
    marginBottom: 24,
  },
  chart: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: MAX_BAR_HEIGHT + 40,
    paddingHorizontal: 8,
  },
  barWrapper: {
    alignItems: "center",
    flex: 1,
  },
  barContainer: {
    width: BAR_WIDTH,
    alignItems: "center",
    justifyContent: "flex-end",
    height: MAX_BAR_HEIGHT,
  },
  bar: {
    width: BAR_WIDTH - 8,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 8,
    shadowColor: "#4C8CFF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  todayBar: {
    shadowColor: "#4C8CFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  barValue: {
    fontSize: 12,
    fontWeight: "700" as const,
    color: "#FFF",
  },
  barLabel: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: "600" as const,
    color: "#999",
  },
  todayLabel: {
    color: "#4C8CFF",
    fontWeight: "800" as const,
  },
  statsContainer: {
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    paddingTop: 20,
  },
  statItem: {
    alignItems: "center",
  },
  statLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
    fontWeight: "500" as const,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700" as const,
    color: "#4C8CFF",
  },
  infoCard: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 20,
    padding: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "700" as const,
    color: "#1a1a1a",
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  infoLabel: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500" as const,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "700" as const,
    color: "#1a1a1a",
  },
});
