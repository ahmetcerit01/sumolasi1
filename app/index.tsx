import React from "react";
import { View, Text, Pressable } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24 }}>
      <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 12 }}>SuMolası</Text>
      <Text style={{ color: "#666", marginBottom: 16 }}>
        Başlangıç ekranı. Tabs’e gitmek için tıkla.
      </Text>
      <Link href="/tabs" asChild>
        <Pressable style={{ paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10, backgroundColor: "#7CE8FF" }}>
          <Text style={{ color: "#003355", fontWeight: "700" }}>Tabs’e Git</Text>
        </Pressable>
      </Link>
    </View>
  );
}