
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuth } from "@/contexts/AuthContext";
import { useTheme, type Theme } from "@/theme";

const createStyles = (colors: Theme["colors"]) =>
  StyleSheet.create({
    background: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
    },
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContent: {
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 25,
    },

    // Header
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 22,
    },
    headerButton: {
      width: 42,
      height: 42,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.lavender,
    },
    headerIcon: {
      fontSize: 22,
      color: colors.dark,
    },
    greeting: {
      fontSize: 23,
      fontWeight: "800",
      color: colors.dark,
      letterSpacing: -0.5,
    },
    subtitle: {
      color: colors.muted,
      fontSize: 14,
      marginTop: 5,
    },

    // Section
    section: {
      marginTop: 24,
    },
    sectionTitle: {
      fontSize: 17,
      fontWeight: "800",
      color: colors.dark,
      marginBottom: 13,
    },

    // Main stats
    mainStat: {
      borderRadius: 18,
      padding: 17,
      minHeight: 100,
      flexDirection: "row",
      alignItems: "center",
      overflow: "hidden",
    },
    statIconContainer: {
      width: 52,
      height: 52,
      borderRadius: 16,
      backgroundColor: "rgba(255,255,255,0.22)",
      alignItems: "center",
      justifyContent: "center",
      marginRight: 14,
    },
    statIcon: {
      color: colors.white,
      fontSize: 25,
    },
    statLabel: {
      color: "rgba(255,255,255,0.9)",
      fontSize: 13,
      fontWeight: "500",
    },
    statValue: {
      color: colors.white,
      fontSize: 25,
      fontWeight: "800",
      marginTop: 2,
    },
    statGrowth: {
      color: "#A9FFD0",
      fontSize: 12,
      fontWeight: "700",
      marginTop: 2,
    },
    chart: {
      flex: 1,
      alignItems: "flex-end",
      justifyContent: "center",
    },
    chartText: {
      color: "rgba(255,255,255,0.9)",
      fontSize: 34,
      fontWeight: "300",
    },

    // Secondary stats
    statsRow: {
      flexDirection: "row",
      gap: 12,
      marginTop: 12,
    },
    smallStat: {
      flex: 1,
      minHeight: 132,
      borderRadius: 18,
      padding: 14,
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.border,
    },
    smallStatIcon: {
      width: 36,
      height: 36,
      borderRadius: 12,
      backgroundColor: colors.lavender,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 10,
    },
    smallStatIconText: {
      color: colors.primary,
      fontSize: 19,
    },
    smallStatLabel: {
      color: colors.text,
      fontSize: 12,
      fontWeight: "600",
    },
    smallStatValue: {
      color: colors.dark,
      fontSize: 21,
      fontWeight: "800",
      marginTop: 2,
    },
    smallStatGrowth: {
      color: "#21966C",
      fontSize: 11,
      fontWeight: "700",
      marginTop: 5,
    },
    statFooter: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 5,
    },
    statTime: {
      color: colors.muted,
      fontSize: 10,
    },

    // Quick access
    quickGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 12,
    },
    quickCard: {
      width: "48%",
      flexGrow: 1,
      flexBasis: "45%",
      minHeight: 82,
      borderRadius: 17,
      alignItems: "center",
      justifyContent: "center",
      padding: 12,
      gap: 6,
    },
    quickIcon: {
      fontSize: 23,
      color: colors.primary,
    },
    quickLabel: {
      color: colors.dark,
      fontSize: 13,
      fontWeight: "700",
    },
    quickLavender: {
      backgroundColor: colors.lavender,
    },
    quickGreen: {
      backgroundColor: "#EAF5F0",
    },

    // Status
    statusCard: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#EAF5F0",
      borderRadius: 16,
      padding: 14,
      gap: 11,
    },
    statusIcon: {
      fontSize: 24,
    },
    statusContent: {
      flex: 1,
    },
    statusTitle: {
      color: "#263D35",
      fontWeight: "800",
      fontSize: 13,
    },
    statusDescription: {
      color: "#536B61",
      fontSize: 11,
      marginTop: 3,
    },
    statusCheck: {
      width: 23,
      height: 23,
      borderRadius: 12,
      backgroundColor: "#19AE70",
      alignItems: "center",
      justifyContent: "center",
    },
    statusCheckText: {
      color: "#FFFFFF",
      fontSize: 14,
      fontWeight: "800",
    },

    // Bottom navigation
    bottomNav: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-around",
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingTop: 10,
      paddingBottom: 5,
    },
    navItem: {
      flex: 1,
      alignItems: "center",
      gap: 4,
      paddingVertical: 5,
    },
    navIcon: {
      fontSize: 21,
      color: colors.muted,
    },
    navLabel: {
      fontSize: 10,
      color: colors.muted,
      fontWeight: "500",
    },
    navActive: {
      color: colors.primary,
      fontWeight: "800",
    },
  });

export default function DashboardScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { user, logout } = useAuth();

  const styles = createStyles(theme.colors);

  const firstName = user?.name?.trim().split(" ")[0] || "Bem-vindo";

  const openSection = (section: string) => {
    Alert.alert(section, "Esta seção estará disponível em breve.");
  };

  const handleLogout = async () => {
    try {
      await logout();
      router.replace("/login");
    } catch {
      Alert.alert("Erro", "Não foi possível encerrar a sessão.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <View style={styles.header}>
            <Pressable
              style={styles.headerButton}
              onPress={() => openSection("Menu")}
            >
              <Text style={styles.headerIcon}>☰</Text>
            </Pressable>

            <Pressable
              style={styles.headerButton}
              onPress={() => openSection("Notificações")}
            >
              <Text style={styles.headerIcon}>♟</Text>
            </Pressable>
          </View>

          {/* Greeting */}
          <View>
            <Text style={styles.greeting}>
              Olá, {firstName} 👋
            </Text>
            <Text style={styles.subtitle}>
              Aqui tens um resumo do teu negócio
            </Text>
          </View>

          {/* Main statistic */}
          <View style={styles.section}>
            <LinearGradient
              colors={theme.gradients.hero}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.mainStat}
            >
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>▣</Text>
              </View>

              <View>
                <Text style={styles.statLabel}>Chats totais</Text>
                <Text style={styles.statValue}>2.348</Text>
                <Text style={styles.statGrowth}>↑ 12%</Text>
              </View>

              <View style={styles.chart}>
                <Text style={styles.chartText}>⌁</Text>
              </View>
            </LinearGradient>
          </View>

          {/* Secondary statistics */}
          <View style={styles.statsRow}>
            <View style={styles.smallStat}>
              <View style={styles.smallStatIcon}>
                <Text style={styles.smallStatIconText}>▦</Text>
              </View>

              <Text style={styles.smallStatLabel}>Turnos hoy</Text>
              <Text style={styles.smallStatValue}>24</Text>
              <Text style={styles.smallStatGrowth}>↑ 8%</Text>
            </View>

            <View style={styles.smallStat}>
              <View style={styles.smallStatIcon}>
                <Text style={styles.smallStatIconText}>▣</Text>
              </View>

              <Text style={styles.smallStatLabel}>Vendas hoy</Text>
              <Text style={styles.smallStatValue}>$ 528.50</Text>

              <View style={styles.statFooter}>
                <Text style={styles.smallStatGrowth}>↑ 15%</Text>
                <Text style={styles.statTime}>08:42</Text>
              </View>
            </View>
          </View>

          {/* Quick access */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Accesos rápidos</Text>

            <View style={styles.quickGrid}>
              <Pressable
                style={[styles.quickCard, styles.quickLavender]}
                onPress={() => openSection("Turnos")}
              >
                <Text style={styles.quickIcon}>▦</Text>
                <Text style={styles.quickLabel}>Turnos</Text>
              </Pressable>

              <Pressable
                style={[styles.quickCard, styles.quickLavender]}
                onPress={() => openSection("Productos")}
              >
                <Text style={styles.quickIcon}>▣</Text>
                <Text style={styles.quickLabel}>Productos</Text>
              </Pressable>

              <Pressable
                style={[styles.quickCard, styles.quickGreen]}
                onPress={() => openSection("Configuración")}
              >
                <Text style={styles.quickIcon}>⚙</Text>
                <Text style={styles.quickLabel}>Configuración</Text>
              </Pressable>

              <Pressable
                style={[styles.quickCard, styles.quickGreen]}
                onPress={() => openSection("Estadísticas")}
              >
                <Text style={styles.quickIcon}>▥</Text>
                <Text style={styles.quickLabel}>Estadísticas</Text>
              </Pressable>
            </View>
          </View>

          {/* System status */}
          <View style={styles.section}>
            <View style={styles.statusCard}>
              <Text style={styles.statusIcon}>💡</Text>

              <View style={styles.statusContent}>
                <Text style={styles.statusTitle}>¡Todo en orden!</Text>
                <Text style={styles.statusDescription}>
                  Tu bot está activo y respondiendo correctamente.
                </Text>
              </View>

              <View style={styles.statusCheck}>
                <Text style={styles.statusCheckText}>✓</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Bottom navigation */}
        <View style={styles.bottomNav}>
          <Pressable style={styles.navItem}>
            <Text style={[styles.navIcon, styles.navActive]}>◆</Text>
            <Text style={[styles.navLabel, styles.navActive]}>Início</Text>
          </Pressable>

          <Pressable
            style={styles.navItem}
            onPress={() => openSection("Chats")}
          >
            <Text style={styles.navIcon}>▢</Text>
            <Text style={styles.navLabel}>Chats</Text>
          </Pressable>

          <Pressable
            style={styles.navItem}
            onPress={() => openSection("Negocio")}
          >
            <Text style={styles.navIcon}>▦</Text>
            <Text style={styles.navLabel}>Negocio</Text>
          </Pressable>

          <Pressable
            style={styles.navItem}
            onPress={() => openSection("Perfil")}
          >
            <Text style={styles.navIcon}>♙</Text>
            <Text style={styles.navLabel}>Perfil</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
