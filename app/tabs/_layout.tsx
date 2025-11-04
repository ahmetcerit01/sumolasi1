import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#FFF",
        tabBarInactiveTintColor: "#7E8A99",
        headerShown: true,
        tabBarStyle: {
          backgroundColor: "#FFF",
          borderTopWidth: 0,
          elevation: 12,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.12,
          shadowRadius: 12,
          height: 85,
          paddingBottom: 22,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600" as const,
          marginTop: 4,
        },
        tabBarItemStyle: {
          paddingVertical: 6,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused, size }) => (
            focused ? (
              <View style={styles.activeTabWrapper}>
                <LinearGradient
                  colors={["#7CE8FF", "#4C8CFF"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.activeTabGradient}
                >
                  <Ionicons name="home" color="#FFF" size={size - 2} />
                </LinearGradient>
              </View>
            ) : (
              <Ionicons name="home" color="#7E8A99" size={size} />
            )
          ),
        }}
      />
      <Tabs.Screen
        name="reminders"
        options={{
          title: "Reminders",
          tabBarIcon: ({ focused, size }) => (
            focused ? (
              <View style={styles.activeTabWrapper}>
                <LinearGradient
                  colors={["#7CE8FF", "#4C8CFF"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.activeTabGradient}
                >
                  <Ionicons name="notifications" color="#FFF" size={size - 2} />
                </LinearGradient>
              </View>
            ) : (
              <Ionicons name="notifications" color="#7E8A99" size={size} />
            )
          ),
        }}
      />
      <Tabs.Screen
        name="achievements"
        options={{
          title: "Badges",
          tabBarIcon: ({ focused, size }) => (
            focused ? (
              <View style={styles.activeTabWrapper}>
                <LinearGradient
                  colors={["#7CE8FF", "#4C8CFF"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.activeTabGradient}
                >
                  <Ionicons name="trophy" color="#FFF" size={size - 2} />
                </LinearGradient>
              </View>
            ) : (
              <Ionicons name="trophy" color="#7E8A99" size={size} />
            )
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: "Geçmiş",
          headerShown: false,
          tabBarIcon: ({ focused, size }) => (
            focused ? (
              <View style={styles.activeTabWrapper}>
                <LinearGradient
                  colors={["#7CE8FF", "#4C8CFF"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.activeTabGradient}
                >
                  <Ionicons name="bar-chart" color="#FFF" size={size - 2} />
                </LinearGradient>
              </View>
            ) : (
              <Ionicons name="bar-chart" color="#7E8A99" size={size} />
            )
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused, size }) => (
            focused ? (
              <View style={styles.activeTabWrapper}>
                <LinearGradient
                  colors={["#7CE8FF", "#4C8CFF"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.activeTabGradient}
                >
                  <Ionicons name="person" color="#FFF" size={size - 2} />
                </LinearGradient>
              </View>
            ) : (
              <Ionicons name="person" color="#7E8A99" size={size} />
            )
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  activeTabWrapper: {
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#4C8CFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  activeTabGradient: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 18,
  },
});
