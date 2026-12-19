
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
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
import { useAuth } from "@/contexts/AuthContext";
import { useTheme, type Theme } from "@/theme";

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
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 24,
      paddingVertical: 30,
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
      marginBottom: 35,
    },

    backText: {
      color: colors.primary,
      fontSize: 26,
      fontWeight: "500",
    },

    branding: {
      alignItems: "center",
      marginBottom: 38,
    },

    logo: {
      width: 75,
      height: 75,
      marginBottom: 10,
    },

    logoText: {
      fontSize: 38,
      fontWeight: "800",
      color: colors.dark,
      letterSpacing: -1,
    },

    subtitle: {
      fontSize: 17,
      color: colors.muted,
      marginTop: 8,
      textAlign: "center",
    },

    form: {
      gap: 16,
    },

    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.background,
      borderRadius: 16,
      minHeight: 58,
      paddingHorizontal: 16,
    },

    inputIcon: {
      fontSize: 21,
      color: colors.muted,
      width: 30,
    },

    input: {
      flex: 1,
      color: colors.text,
      fontSize: 16,
      paddingVertical: 14,
    },

    passwordToggle: {
      padding: 5,
    },

    options: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 12,
      marginTop: 3,
      marginBottom: 10,
    },

    rememberContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },

    checkbox: {
      width: 21,
      height: 21,
      borderRadius: 6,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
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

    optionText: {
      fontSize: 13,
      color: colors.text,
    },

    linkText: {
      color: colors.primary,
      fontSize: 13,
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

    dividerContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      marginVertical: 25,
    },

    divider: {
      flex: 1,
      height: 1,
      backgroundColor: colors.border,
    },

    dividerText: {
      color: colors.muted,
      fontSize: 14,
    },

    googleButton: {
      minHeight: 56,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "row",
      gap: 12,
      backgroundColor: colors.background,
    },

    googleIcon: {
      fontSize: 20,
      fontWeight: "800",
      color: colors.primary,
    },

    googleText: {
      color: colors.text,
      fontSize: 15,
      fontWeight: "600",
    },

    registerContainer: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 6,
      marginTop: 32,
    },

    registerText: {
      color: colors.text,
      fontSize: 14,
    },

    registerLink: {
      color: colors.primary,
      fontSize: 14,
      fontWeight: "700",
    },
  });

export default function LoginScreen() { 
  const router = useRouter();
  const { theme } = useTheme();
  const { login, isLoading } = useAuth();

  const styles = createStyles(theme.colors);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleLogin() {  
    if (!email.trim() || !password) {
      Alert.alert(
        "Campos obrigatórios",
        "Preencha seu email e sua senha para continuar."
      );
      return;
    }

    try {
      setIsSubmitting(true);
      console.log("submiting: ", isSubmitting);
      await login({
        email: email.trim(),
        password,
      });

      router.replace("/(auth)");
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        "Não foi possível realizar o login. Verifique suas credenciais e tente novamente.";

      Alert.alert("Falha no login", message);
    } finally {
      setIsSubmitting(false);
    }
  }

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
                  Bem-vindo de volta
                </Text>
              </View>

              <View style={styles.form}>
                <View style={styles.inputContainer}>
                  <Text style={styles.inputIcon}>✉</Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Email ou usuário"
                    placeholderTextColor={theme.colors.muted}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    editable={!isSubmitting}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.inputIcon}>♙</Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Senha"
                    placeholderTextColor={theme.colors.muted}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    editable={!isSubmitting}
                  />

                  <Pressable
                    onPress={() => setShowPassword((v) => !v)}
                    style={styles.passwordToggle}
                    disabled={isSubmitting}
                  >
                    <Text style={styles.inputIcon}>
                      {showPassword ? "◉" : "◎"}
                    </Text>
                  </Pressable>
                </View>

                <View style={styles.options}>
                  <Pressable
                    onPress={() => setRemember((v) => !v)}
                    style={styles.rememberContainer}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        remember && styles.checkboxActive,
                      ]}
                    >
                      {remember && (
                        <Text style={styles.checkmark}>✓</Text>
                      )}
                    </View>

                    <Text style={styles.optionText}>Lembrar-me</Text>
                  </Pressable>

                  <Pressable
                    onPress={() =>
                      Alert.alert(
                        "Recuperar senha",
                        "A recuperação de senha estará disponível em breve."
                      )
                    }
                  >
                    <Text style={styles.linkText}>
                      Esqueceu sua senha?
                    </Text>
                  </Pressable>
                </View>

                <Pressable
                  onPress={handleLogin}
                  disabled={isSubmitting || isLoading}
                  style={{ opacity: isSubmitting ? 0.7 : 1 }}
                >
                  <LinearGradient
                    colors={theme.gradients.hero}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.submitButton}
                  >
                    {isSubmitting ? (
                      <ActivityIndicator color={theme.colors.white} />
                    ) : (
                      <Text style={styles.submitText}>Entrar</Text>
                    )}
                  </LinearGradient>
                </Pressable>
              </View>

              <View style={styles.dividerContainer}>
                <View style={styles.divider} />

                <Text style={styles.dividerText}>ou</Text>

                <View style={styles.divider} />
              </View>

              <Pressable
                style={styles.googleButton}
                onPress={() =>
                  Alert.alert(
                    "Google",
                    "O login com Google ainda não está configurado."
                  )
                }
              >
                <Text style={styles.googleIcon}>G</Text>

                <Text style={styles.googleText}>
                  Continuar com Google
                </Text>
              </Pressable>

              <View style={styles.registerContainer}>
                <Text style={styles.registerText}>
                  Não tem uma conta?
                </Text>

                <Pressable onPress={() => router.push("/register")}>
                  <Text style={styles.registerLink}>Cadastre-se</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}
