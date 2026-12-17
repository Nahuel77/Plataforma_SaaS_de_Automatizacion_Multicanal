import { LinearGradient } from "expo-linear-gradient";
import { useRef, type ComponentRef } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { NavigationMenu } from "@/components/ui/NavigationMenu";
import { SalemIcon } from "@/components/ui/SalemIcon";
import { useTheme, type Theme } from "@/theme";

const features = [
  {
    icon: "▦",
    title: "Turnos e Agendas",
    description: "Permita que seus clientes marquem consultas facilmente.",
  },
  {
    icon: "▣",
    title: "Catálogo de produtos",
    description: "Mostre seus produtos e serviços com imagens e preços.",
  },
  {
    icon: "🤖",
    title: "Bot personalizável",
    description: "Adapte respostas e fluxos às necessidades do seu negócio.",
  },
  {
    icon: "↗",
    title: "Mais vendas",
    description: "Melhore o serviço e faça seu negócio crescer.",
  },
];

export default function HomeScreen() {
  const { theme, mode, toggleTheme } = useTheme();
  const { width } = useWindowDimensions();
  const scrollRef = useRef<ComponentRef<typeof ScrollView> | null>(null);
  const isWide = width >= 700;
  const styles = createStyles(theme.colors);
  const scrollToFeatures = () => {
    scrollRef.current?.scrollTo({ y: 650, animated: true });
  };

  return (
    <LinearGradient
      colors={theme.gradients.background}
      locations={[0, 0.5, 1]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 1, y: 1.4 }}
      style={styles.background}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* HEADER */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <SalemIcon
                style={{ width: 45, height: 45 }}
                resizeMode="contain"
              />
              <Text style={styles.logoText}>SaLem</Text>
            </View>

            <NavigationMenu />
          </View>

          {/* HERO */}
          <View style={[styles.hero, isWide && styles.heroWide]}>
            <View style={styles.heroContent}>
              <Text style={styles.heroTitle}>
                Automatize{"\n"}
                seu negócio com{"\n"}
                um{" "}
                <Text style={styles.highlight}>
                  assistente{"\n"}inteligente
                </Text>
              </Text>

              <Text style={styles.heroDescription}>
                Gerencie turnos, mostre seu catálogo de produtos e serviços e
                responda aos seus clientes no WhatsApp e Instagram de uma forma
                automático e personalizado.
              </Text>

              <View style={styles.heroActions}>
                <Button
                  label="Comece agora"
                  variant="hero"
                  size="lg"
                  fullWidth
                  rightIcon={<Text style={styles.arrow}>›</Text>}
                  onPress={() => {}}
                />

                <Pressable onPress={scrollToFeatures} style={styles.learnMore}>
                  <Text style={styles.learnMoreText}>Saiba mais ⌄</Text>
                </Pressable>
              </View>
            </View>

            {/* CHAT PREVIEW */}
            <View style={styles.previewContainer}>
              <View style={styles.phone}>
                <View style={styles.phoneHeader}>
                  <View style={styles.storeAvatar}>
                    <Text style={styles.avatarText}>B</Text>
                  </View>

                  <View>
                    <Text style={styles.storeName}>seu negócio</Text>
                    <Text style={styles.online}>● online</Text>
                  </View>
                </View>

                <View style={styles.chatBody}>
                  <View style={styles.botMessage}>
                    <Text style={styles.messageText}>
                      Olá! 👋{"\n"}
                      Como posso ajudar você?
                    </Text>
                  </View>

                  <View style={styles.chatOption}>
                    <Text style={styles.optionIcon}>▦</Text>
                    <Text style={styles.optionText}>Turno de reserva</Text>
                  </View>

                  <View style={styles.chatOption}>
                    <Text style={styles.optionIcon}>▣</Text>
                    <Text style={styles.optionText}>Ver produtos</Text>
                  </View>

                  <View style={styles.chatOption}>
                    <Text style={styles.optionIcon}>?</Text>
                    <Text style={styles.optionText}>Mais informações</Text>
                  </View>
                </View>

                <View style={styles.chatInput}>
                  <Text style={styles.inputPlaceholder}>
                    Eu escrevi uma mensagem...
                  </Text>
                  <View style={styles.sendButton}>
                    <Text style={styles.sendText}>➤</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* FEATURES */}
          <View style={styles.featuresSection}>
            <View style={styles.featuresHeader}>
              <Text style={styles.sectionTitle}>
                Tudo o que sua empresa precisa
              </Text>
              <Text style={styles.sectionDescription}>
                Uma plataforma para gerenciar, automatizar e crescer.
              </Text>
            </View>

            <View style={styles.featuresGrid}>
              {features.map((feature, index) => (
                <View
                  key={index}
                  style={[styles.featureCard, isWide && styles.featureCardWide]}
                >
                  <View style={styles.featureIconContainer}>
                    <Text style={styles.featureIcon}>{feature.icon}</Text>
                  </View>

                  <Text style={styles.featureTitle}>{feature.title}</Text>

                  <Text style={styles.featureDescription}>
                    {feature.description}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* FOOTER CTA */}
          <LinearGradient
            colors={theme.gradients.hero}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.footer}
          >
            <Text style={styles.footerIcon}>🚀</Text>

            <View style={styles.footerContent}>
              <Text style={styles.footerTitle}>
                Seu negócio, sempre conectado
              </Text>

              <Text style={styles.footerDescription}>
                A qualquer hora. De qualquer lugar.
              </Text>
            </View>
          </LinearGradient>

          <Footer />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const createStyles = (colors: Theme["colors"]) =>
  StyleSheet.create({
    background: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
      backgroundColor: "transparent",
    },

    scrollContent: {
      paddingBottom: 24,
    },

    // HEADER

    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 24,
      paddingVertical: 12,
    },

    logoContainer: {
      display: "flex",
      // width: "100%",
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },

    logoText: {
      fontSize: 29,
      fontWeight: "800",
      color: colors.dark,
    },

    logoAccent: {
      color: colors.primary,
    },

    menuButton: {
      padding: 10,
    },

    menuIcon: {
      fontSize: 27,
      color: colors.dark,
    },

    // HERO

    hero: {
      paddingHorizontal: 24,
      paddingTop: 35,
      paddingBottom: 45,
      gap: 40,
    },

    heroWide: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 50,
      paddingTop: 65,
      gap: 35,
    },

    heroContent: {
      flex: 1,
      gap: 24,
    },

    heroTitle: {
      fontSize: 38,
      lineHeight: 46,
      fontWeight: "800",
      color: colors.dark,
    },

    highlight: {
      color: colors.primary,
    },

    heroDescription: {
      fontSize: 16,
      lineHeight: 26,
      color: colors.text,
    },

    heroActions: {
      gap: 18,
      alignItems: "flex-start",
    },

    arrow: {
      fontSize: 30,
      color: colors.white,
      lineHeight: 32,
    },

    learnMore: {
      paddingVertical: 8,
    },

    learnMoreText: {
      color: colors.primary,
      fontSize: 16,
      fontWeight: "600",
    },

    // CHAT PREVIEW

    previewContainer: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 10,
    },

    phone: {
      width: "100%",
      maxWidth: 310,
      backgroundColor: colors.lavender,
      borderRadius: 30,
      padding: 18,
      borderWidth: 5,
      borderColor: "#292D46",
      elevation: 12,
      shadowColor: "#36b54b",
      shadowOpacity: 0.2,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 10 },
    },

    phoneHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      paddingBottom: 20,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },

    storeAvatar: {
      width: 42,
      height: 42,
      borderRadius: 21,
      backgroundColor: colors.white,
      alignItems: "center",
      justifyContent: "center",
    },

    avatarText: {
      color: colors.primary,
      fontSize: 20,
      fontWeight: "800",
    },

    storeName: {
      color: colors.dark,
      fontWeight: "700",
      fontSize: 15,
    },

    online: {
      color: "#3cae20",
      fontSize: 11,
      marginTop: 3,
    },

    chatBody: {
      paddingVertical: 20,
      gap: 14,
    },

    botMessage: {
      alignSelf: "flex-start",
      backgroundColor: colors.background,
      padding: 15,
      borderRadius: 18,
      maxWidth: "95%",
    },

    messageText: {
      fontSize: 14,
      color: colors.dark,
      lineHeight: 23,
    },

    chatOption: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
      padding: 13,
      borderRadius: 25,
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.border,
    },

    optionIcon: {
      color: colors.primary,
      fontSize: 19,
      fontWeight: "700",
    },

    optionText: {
      color: colors.dark,
      fontWeight: "600",
      fontSize: 13,
    },

    chatInput: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: 8,
      borderRadius: 25,
      backgroundColor: colors.background,
    },

    inputPlaceholder: {
      fontSize: 11,
      color: colors.muted,
      marginLeft: 8,
    },

    sendButton: {
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
    },

    sendText: {
      color: colors.white,
      fontSize: 17,
    },

    // FEATURES

    featuresSection: {
      paddingHorizontal: 24,
      paddingTop: 25,
      gap: 25,
    },

    featuresHeader: {
      gap: 8,
    },

    sectionTitle: {
      fontSize: 25,
      fontWeight: "800",
      color: colors.dark,
    },

    sectionDescription: {
      fontSize: 14,
      color: colors.muted,
      lineHeight: 22,
    },

    featuresGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      gap: 14,
    },

    featureCard: {
      width: "48%",
      flexGrow: 1,
      flexBasis: "45%",
      backgroundColor: colors.lavender,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 24,
      padding: 17,
      gap: 10,
    },

    featureCardWide: {
      flexBasis: "45%",
    },

    featureIconContainer: {
      width: 55,
      height: 55,
      borderRadius: 28,
      backgroundColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
    },

    featureIcon: {
      fontSize: 25,
      color: colors.background,
    },

    featureTitle: {
      fontSize: 15,
      fontWeight: "800",
      color: colors.dark,
    },

    featureDescription: {
      fontSize: 13,
      lineHeight: 20,
      color: colors.text,
    },

    // FOOTER

    footer: {
      marginTop: 45,
      marginHorizontal: 0,
      paddingHorizontal: 28,
      paddingVertical: 35,
      flexDirection: "row",
      alignItems: "center",
      gap: 20,
    },

    footerIcon: {
      fontSize: 42,
    },

    footerContent: {
      flex: 1,
      gap: 8,
    },

    footerTitle: {
      fontSize: 20,
      fontWeight: "800",
      color: colors.white,
    },

    footerDescription: {
      fontSize: 13,
      color: "#F1EDFF",
      lineHeight: 20,
    },
  });
