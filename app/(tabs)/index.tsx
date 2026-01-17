import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch,
  Vibration,
  TouchableOpacity,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Audio } from "expo-av";

/* 🎨 Theme Colors */
const COLORS = ["#FFD700", "#00E5FF", "#FF5252", "#69F0AE", "#B388FF"];

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [flashOn, setFlashOn] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [themeColor, setThemeColor] = useState<string>(COLORS[0]);

  if (!permission) return <View />;

  if (!permission.granted) {
    requestPermission();
    return (
      <View style={styles(darkMode, themeColor).container}>
        <Text style={styles(darkMode, themeColor).text}>
          Requesting permission…
        </Text>
      </View>
    );
  }

  /* 🔊 Play sound */
  const playSound = async (type: "on" | "off") => {
    if (!soundOn) return;

    const { sound } = await Audio.Sound.createAsync(
      type === "on"
        ? require("../.././assets/sounds/on.mp3")
        : require("../.././assets/sounds/off.mp3")
    );
    await sound.playAsync();
  };

  /* 🔦 Flashlight toggle */
  const onFlashToggle = async (value: boolean) => {
    setFlashOn(value);
    Vibration.vibrate(80);
    await playSound(value ? "on" : "off");
  };

  return (
    <View style={styles(darkMode, themeColor).container}>
      {/* 🔦 Hidden camera for torch only */}
      <CameraView enableTorch={flashOn} style={{ width: 0, height: 0 }} />

      <Text style={styles(darkMode, themeColor).title}>FLASHLIGHT</Text>

      {/* Flashlight Toggle */}
      <Text style={styles(darkMode, themeColor).label}>Flashlight</Text>
      <Switch
        value={flashOn}
        onValueChange={onFlashToggle}
        trackColor={{ false: "#777", true: themeColor }}
        thumbColor={flashOn ? "#000" : "#fff"}
      />

      <Text style={styles(darkMode, themeColor).status}>
        {flashOn ? "ON 🔦" : "OFF"}
      </Text>

      {/* Sound Toggle */}
      <View style={styles(darkMode, themeColor).divider} />
      <Text style={styles(darkMode, themeColor).label}>Sound Effect 🎵</Text>
      <Switch value={soundOn} onValueChange={setSoundOn} />

      {/* Theme Toggle */}
      <View style={styles(darkMode, themeColor).divider} />
      <Text style={styles(darkMode, themeColor).label}>
        {darkMode ? "Dark Mode 🌙" : "Light Mode ☀️"}
      </Text>
      <Switch value={darkMode} onValueChange={setDarkMode} />

      {/* 🎨 Theme Color Picker */}
      <View style={styles(darkMode, themeColor).colorRow}>
        {COLORS.map(color => (
          <TouchableOpacity
            key={color}
            style={[
              styles(darkMode, themeColor).colorDot,
              { backgroundColor: color },
              themeColor === color && styles(darkMode, themeColor).activeDot,
            ]}
            onPress={() => setThemeColor(color)}
          />
        ))}
      </View>
    </View>
  );
}

/* 🎨 Dynamic Styles */
const styles = (dark: boolean, color: string) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: dark ? "#000" : "#fff",
      alignItems: "center",
      justifyContent: "center",
    },
    title: {
      fontSize: 26,
      letterSpacing: 3,
      color: dark ? "#fff" : "#000",
      marginBottom: 30,
      fontWeight: "bold",
    },
    label: {
      fontSize: 16,
      color: dark ? "#aaa" : "#555",
      marginBottom: 8,
    },
    status: {
      marginTop: 15,
      fontSize: 18,
      color: color,
    },
    divider: {
      width: 220,
      height: 1,
      backgroundColor: dark ? "#333" : "#ddd",
      marginVertical: 20,
    },
    text: {
      color: dark ? "#fff" : "#000",
      fontSize: 16,
    },
    colorRow: {
      flexDirection: "row",
      marginTop: 20,
    },
    colorDot: {
      width: 32,
      height: 32,
      borderRadius: 16,
      marginHorizontal: 6,
    },
    activeDot: {
      borderWidth: 3,
      borderColor: color,
    },
  });
