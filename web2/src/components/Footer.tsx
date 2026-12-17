import { useTheme, type Theme } from "@/theme";
import { StyleSheet, Text } from "react-native";

const createStyles = (colors: Theme["colors"]) =>
  StyleSheet.create({
    copyright: {
      textAlign: "center",
      padding: 20,
      color: colors.muted,
      fontSize: 11,
    },
  });

export function Footer() {
  const { theme } = useTheme();

  const styles = createStyles(theme.colors);

  return (
    <Text style={styles.copyright}>© SaLem · Todos os direitos reservados</Text>
  );
}
