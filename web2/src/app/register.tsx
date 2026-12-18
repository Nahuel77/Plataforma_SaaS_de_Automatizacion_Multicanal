import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SalemIcon } from "@/components/ui/SalemIcon";
import { useTheme, type Theme } from "@/theme";

type BusinessType = "Beleza" | "Saúde" | "Comércio" | "Serviços" | "Outro";

const BUSINESS_TYPES: BusinessType[] = [
  "Beleza",
  "Saúde",
  "Comércio",
  "Serviços",
  "Outro",
];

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
      flexGrow: 1,
      alignItems: "center",
      paddingHorizontal: 24,
      paddingVertical: 25,
    },

    container: {
      width: "100%",
      maxWidth: 440,
    },

    backButton: {
      alignSelf: "flex-start",
      width: 44,
      height: 44,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 14,
      backgroundColor: colors.lavender,
      marginBottom: 25,
    },

    backText: {
      color: colors.primary,
      fontSize: 26,
      fontWeight: "500",
    },

    branding: {
      alignItems: "center",
      marginBottom: 30,
    },

    logo: {
      width: 60,
      height: 60,
      marginBottom: 8,
    },

    logoText: {
      fontSize: 32,
      fontWeight: "800",
      color: colors.dark,
      letterSpacing: -1,
    },

    subtitle: {
      fontSize: 16,
      color: colors.muted,
      marginTop: 8,
      textAlign: "center",
    },

    form: {
      gap: 15,
    },

    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.background,
      borderRadius: 16,
      minHeight: 56,
      paddingHorizontal: 16,
    },

    inputIcon: {
      fontSize: 20,
      color: colors.muted,
      width: 30,
    },

    input: {
      flex: 1,
      color: colors.text,
      fontSize: 15,
      paddingVertical: 14,
    },

    passwordToggle: {
      padding: 5,
    },

    sectionLabel: {
      color: colors.text,
      fontSize: 14,
      fontWeight: "600",
      marginBottom: 10,
      marginTop: 3,
    },

    businessTypes: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
    },

    businessChip: {
      paddingVertical: 10,
      paddingHorizontal: 15,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.background,
    },

    businessChipActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },

    businessChipText: {
      fontSize: 13,
      color: colors.text,
      fontWeight: "500",
    },

    businessChipTextActive: {
      color: colors.white,
    },

    termsContainer: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 10,
      marginTop: 5,
      marginBottom: 5,
    },

    checkbox: {
      width: 21,
      height: 21,
      borderRadius: 6,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
      marginTop: 1,
    },

    checkboxActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },

    checkmark: {
      color: colors.white,
      fontSize: 14,
      fontWeight: "800",
    },

    termsText: {
      flex: 1,
      fontSize: 13,
      lineHeight: 20,
      color: colors.muted,
    },

    termsLink: {
      color: colors.primary,
      fontWeight: "600",
    },

    submitButton: {
      minHeight: 58,
      borderRadius: 16,
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      marginTop: 5,
    },

    submitText: {
      color: colors.white,
      fontSize: 17,
      fontWeight: "700",
    },

    loginContainer: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 6,
      marginTop: 28,
      marginBottom: 10,
    },

    loginText: {
      color: colors.text,
      fontSize: 14,
    },

    loginLink: {
      color: colors.primary,
      fontSize: 14,
      fontWeight: "700",
    },
  });

export default function RegisterScreen() {
  const router = useRouter();
  const { theme } = useTheme();

  const styles = createStyles(theme.colors);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [businessType, setBusinessType] = useState<BusinessType | null>(null);

  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = () => {
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert(
        "Campos obrigatórios",
        "Preencha todos os campos para continuar.",
      );
      return;
    }

    if (!email.includes("@")) {
      Alert.alert("Email inválido", "Informe um endereço de email válido.");
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        "Senha muito curta",
        "Sua senha deve ter pelo menos 8 caracteres.",
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Senhas diferentes", "As senhas informadas não coincidem.");
      return;
    }

    if (!businessType) {
      Alert.alert("Tipo de negócio", "Selecione o tipo do seu negócio.");
      return;
    }

    if (!acceptedTerms) {
      Alert.alert(
        "Termos de uso",
        "Você precisa aceitar os termos para continuar.",
      );
      return;
    }

    Alert.alert("Cadastro", "O registro ainda não está conectado ao servidor.");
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
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.container}>
              <Pressable
                onPress={() => router.replace("/")}
                style={styles.backButton}
              >
                <Text style={styles.backText}>‹</Text>
              </Pressable>

              <View style={styles.branding}>
                <SalemIcon style={styles.logo} resizeMode="contain" />

                <Text style={styles.logoText}>SaLem</Text>

                <Text style={styles.subtitle}>
                  Crie sua conta e automatize seu negócio
                </Text>
              </View>

              <View style={styles.form}>
                <View style={styles.inputContainer}>
                  <Text style={styles.inputIcon}>♙</Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Nome completo"
                    placeholderTextColor={theme.colors.muted}
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.inputIcon}>✉</Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor={theme.colors.muted}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.inputIcon}>♙</Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Senha (mínimo 8 caracteres)"
                    placeholderTextColor={theme.colors.muted}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                  />

                  <Pressable
                    onPress={() => setShowPassword((v) => !v)}
                    style={styles.passwordToggle}
                  >
                    <Text style={styles.inputIcon}>
                      {showPassword ? "◉" : "◎"}
                    </Text>
                  </Pressable>
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.inputIcon}>♙</Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Confirmar senha"
                    placeholderTextColor={theme.colors.muted}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry={!showConfirmPassword}
                    autoCapitalize="none"
                  />

                  <Pressable
                    onPress={() => setShowConfirmPassword((v) => !v)}
                    style={styles.passwordToggle}
                  >
                    <Text style={styles.inputIcon}>
                      {showConfirmPassword ? "◉" : "◎"}
                    </Text>
                  </Pressable>
                </View>

                <View>
                  <Text style={styles.sectionLabel}>Tipo de negócio</Text>

                  <View style={styles.businessTypes}>
                    {BUSINESS_TYPES.map((type) => {
                      const selected = businessType === type;

                      return (
                        <Pressable
                          key={type}
                          onPress={() => setBusinessType(type)}
                          style={[
                            styles.businessChip,
                            selected && styles.businessChipActive,
                          ]}
                        >
                          <Text
                            style={[
                              styles.businessChipText,
                              selected && styles.businessChipTextActive,
                            ]}
                          >
                            {type}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>

                <Pressable
                  onPress={() => setAcceptedTerms((v) => !v)}
                  style={styles.termsContainer}
                >
                  <View
                    style={[
                      styles.checkbox,
                      acceptedTerms && styles.checkboxActive,
                    ]}
                  >
                    {acceptedTerms && <Text style={styles.checkmark}>✓</Text>}
                  </View>

                  <Text style={styles.termsText}>
                    Aceito os termos de uso e a política de privacidade da
                    SaLem.
                  </Text>
                </Pressable>

                <Pressable onPress={handleRegister}>
                  <LinearGradient
                    colors={theme.gradients.hero}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.submitButton}
                  >
                    <Text style={styles.submitText}>Criar conta</Text>
                  </LinearGradient>
                </Pressable>
              </View>

              <View style={styles.loginContainer}>
                <Text style={styles.loginText}>Já tem uma conta?</Text>

                <Pressable onPress={() => router.push("/login")}>
                  <Text style={styles.loginLink}>Entrar</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}
