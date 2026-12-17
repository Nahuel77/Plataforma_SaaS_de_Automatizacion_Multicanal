import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useTheme, type Theme } from "@/theme";

const createStyles = (colors: Theme["colors"]) =>
  StyleSheet.create({
    container: {
      position: "relative",
      zIndex: 100,
    },

    menuButton: {
      width: 46,
      height: 46,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 14,
      backgroundColor: colors.lavender,
    },

    menuIcon: {
      fontSize: 25,
      color: colors.primary,
      fontWeight: "600",
    },

    dropdown: {
      position: "absolute",
      top: 54,
      right: 0,
      width: 190,
      backgroundColor: colors.background,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 8,

      shadowColor: "#000",
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 8,
    },

    item: {
      paddingVertical: 13,
      paddingHorizontal: 14,
      borderRadius: 10,
    },

    itemPressed: {
      backgroundColor: colors.lavender,
    },

    itemText: {
      color: colors.text,
      fontSize: 15,
      fontWeight: "500",
    },

    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: 5,
    },
  });

export function NavigationMenu() {
  const [visible, setVisible] = useState(false);

  const router = useRouter();
  const { theme, mode, toggleTheme } = useTheme();

  const styles = createStyles(theme.colors);

  const navigate = (path: "/login" | "/register" | "/faqs") => {
    setVisible(false);

    switch (path) {
      case "/login":
        router.push("/login");
        break;

      case "/register":
        router.push("/register");
        break;

      case "/faqs":
        router.push("/faqs");
        break;
    }
  };

  const changeTheme = () => {
    toggleTheme();
    setVisible(false);
  };

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => setVisible((current) => !current)}
        style={({ pressed }) => [
          styles.menuButton,
          pressed && styles.itemPressed,
        ]}
      >
        <Text style={styles.menuIcon}>{visible ? "✕" : "☰"}</Text>
      </Pressable>

      {visible && (
        <View style={styles.dropdown}>
          <Pressable
            onPress={() => navigate("/login")}
            style={({ pressed }) => [
              styles.item,
              pressed && styles.itemPressed,
            ]}
          >
            <Text style={styles.itemText}>LogIn</Text>
          </Pressable>

          <Pressable
            onPress={() => navigate("/register")}
            style={({ pressed }) => [
              styles.item,
              pressed && styles.itemPressed,
            ]}
          >
            <Text style={styles.itemText}>SignIn</Text>
          </Pressable>

          <Pressable
            onPress={() => navigate("/faqs")}
            style={({ pressed }) => [
              styles.item,
              pressed && styles.itemPressed,
            ]}
          >
            <Text style={styles.itemText}>FAQs</Text>
          </Pressable>

          <View style={styles.divider} />

          <Pressable
            onPress={changeTheme}
            style={({ pressed }) => [
              styles.item,
              pressed && styles.itemPressed,
            ]}
          >
            <Text style={styles.itemText}>
              {mode === "light" ? "☾ Dark Theme" : "☀ Light Theme"}
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}
