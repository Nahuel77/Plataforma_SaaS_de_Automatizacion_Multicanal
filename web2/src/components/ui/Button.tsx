import { LinearGradient } from "expo-linear-gradient";
import type { ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
} from "react-native";

import { useTheme, type Theme } from "@/theme";

type ButtonVariant = "hero" | "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = Omit<PressableProps, "style" | "children"> & {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

const createStyles = (colors: Theme["colors"]) =>
  StyleSheet.create({
    base: {
      borderRadius: 14,
      overflow: "hidden",
    },
    sm: {
      minHeight: 36,
      paddingHorizontal: 14,
    },
    md: {
      minHeight: 48,
      paddingHorizontal: 20,
    },
    lg: {
      minHeight: 58,
      paddingHorizontal: 26,
    },
    fullWidth: {
      alignSelf: "stretch",
    },
    primary: {
      backgroundColor: colors.primary,
    },
    secondary: {
      backgroundColor: colors.lavender,
      borderWidth: 1,
      borderColor: colors.border,
    },
    ghost: {
      backgroundColor: "transparent",
    },
    gradient: {
      flex: 1,
      minHeight: 58,
      borderRadius: 14,
      overflow: "hidden",
      paddingHorizontal: 26,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
    },
    content: {
      flex: 1,
      minHeight: 48,
      borderRadius: 14,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
    },
    label: {
      fontSize: 15,
      fontWeight: "600",
    },
    heroLabel: {
      color: colors.white,
      fontSize: 18,
      fontWeight: "700",
    },
    primaryLabel: {
      color: colors.white,
    },
    secondaryLabel: {
      color: colors.primary,
    },
    ghostLabel: {
      color: colors.primary,
    },
    disabled: {
      opacity: 0.5,
    },
    pressed: {
      opacity: 0.8,
    },
  });

export function Button({
  label,
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled,
  leftIcon,
  rightIcon,
  ...rest
}: ButtonProps) {
  const { theme } = useTheme();
  const colors = theme.colors;

  const styles = createStyles(colors);

  const isDisabled = disabled || loading;

  const content = (
    <>
      {loading ? (
        <ActivityIndicator
          color={variant === "secondary" ? colors.primary : colors.white}
        />
      ) : (
        <>
          {leftIcon}
          <Text style={[styles.label, styles[`${variant}Label`]]}>{label}</Text>
          {rightIcon}
        </>
      )}
    </>
  );

  return (
    <Pressable
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        styles[size],
        fullWidth && styles.fullWidth,
        variant === "primary" && styles.primary,
        variant === "secondary" && styles.secondary,
        variant === "ghost" && styles.ghost,
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed,
      ]}
      {...rest}
    >
      {variant === "hero" ? (
        <LinearGradient
          colors={[colors.primary, colors.dark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          {content}
        </LinearGradient>
      ) : (
        <View style={styles.content}>{content}</View>
      )}
    </Pressable>
  );
}
