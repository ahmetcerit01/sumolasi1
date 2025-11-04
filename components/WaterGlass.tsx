import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, Easing } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

interface WaterGlassProps {
  progress: number;
  isOverflow: boolean;
}

export const WaterGlass: React.FC<WaterGlassProps> = ({ progress, isOverflow }) => {
  const fillHeight = useRef(new Animated.Value(0)).current;
  const overflowAnim = useRef(new Animated.Value(0)).current;
  const waveAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(fillHeight, {
      toValue: progress,
      useNativeDriver: false,
      tension: 20,
      friction: 7,
    }).start();

    if (isOverflow) {
      Animated.sequence([
        Animated.timing(overflowAnim, {
          toValue: 1,
          duration: 300,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(overflowAnim, {
          toValue: 0,
          duration: 300,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [progress, isOverflow, fillHeight, overflowAnim]);

  useEffect(() => {
    Animated.loop(
      Animated.timing(waveAnim, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, [waveAnim]);

  const fillHeightInterpolated = fillHeight.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  const waveTranslate = waveAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -20],
  });

  const overflowScale = overflowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.15],
  });

  const overflowOpacity = overflowAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0.6, 0],
  });

  return (
    <View style={styles.container}>
      <View style={styles.glassContainer}>
        <View style={styles.glass}>
          <Animated.View
            style={[
              styles.waterFill,
              {
                height: fillHeightInterpolated,
              },
            ]}
          >
            <LinearGradient
              colors={["#7CE8FF", "#4C8CFF"]}
              style={StyleSheet.absoluteFill}
            />
            <Animated.View
              style={[
                styles.wave,
                {
                  transform: [{ translateY: waveTranslate }],
                },
              ]}
            />
          </Animated.View>
        </View>

        {isOverflow && (
          <Animated.View
            style={[
              styles.overflowSplash,
              {
                transform: [{ scale: overflowScale }],
                opacity: overflowOpacity,
              },
            ]}
          >
            <View style={styles.splash} />
          </Animated.View>
        )}
      </View>

      <View style={styles.progressRing}>
        <Animated.View
          style={[
            styles.progressArc,
            {
              transform: [
                {
                  rotate: fillHeight.interpolate({
                    inputRange: [0, 100],
                    outputRange: ["0deg", "360deg"],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.arcSegment} />
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 200,
    height: 200,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  progressRing: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 5,
    borderColor: "rgba(124, 232, 255, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#7CE8FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  progressArc: {
    position: "absolute",
    width: 190,
    height: 190,
  },
  arcSegment: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 5,
    borderColor: "#4C8CFF",
    borderRightColor: "transparent",
    borderBottomColor: "transparent",
    shadowColor: "#4C8CFF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  glassContainer: {
    width: 130,
    height: 170,
    position: "relative",
    overflow: "hidden",
    borderRadius: 26,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderWidth: 3,
    borderColor: "rgba(124, 232, 255, 0.25)",
    shadowColor: "#4C8CFF",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  glass: {
    flex: 1,
    position: "relative",
    overflow: "hidden",
  },
  waterFill: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    borderRadius: 24,
  },
  wave: {
    position: "absolute",
    top: -12,
    left: -25,
    right: -25,
    height: 24,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    borderRadius: 50,
  },
  overflowSplash: {
    position: "absolute",
    top: -20,
    left: -10,
    right: -10,
    height: 40,
  },
  splash: {
    width: "100%",
    height: "100%",
    backgroundColor: "#7CE8FF",
    borderRadius: 20,
    opacity: 0.5,
  },
});
