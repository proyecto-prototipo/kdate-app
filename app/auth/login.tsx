import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { LinearGradient } from "expo-linear-gradient";
import { router, Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

type LoginMode = "email" | "phone";

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  
  const [mode, setMode] = useState<LoginMode>("email");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;
  const scaleLogo = useRef(new Animated.Value(0.92)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.spring(scaleLogo, {
        toValue: 1,
        friction: 5,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim, scaleLogo]);

  function handleLogin() {
    router.replace("/mode");
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <LinearGradient
        colors={["#EEF1FF", "#F8F4FF", "#F8D9E6"]}
        locations={[0, 0.5, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}
          >
            <Animated.View
              style={[
                styles.card,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: translateAnim }],
                },
              ]}
            >
              <Animated.View
                style={[
                  styles.logoWrapper,
                  {
                    transform: [{ scale: scaleLogo }],
                  },
                ]}
              >
                <Image
                  source={require("../../assets/images/kdate-logo.png")}
                  style={styles.logo}
                  resizeMode="cover"
                />
              </Animated.View>

              <Text style={styles.title}>Bienvenido</Text>
              <Text style={styles.subtitle}>Inicia sesión para continuar</Text>

              <View style={styles.tabsContainer}>
                <Pressable
                  onPress={() => setMode("email")}
                  style={styles.tabButton}
                >
                  {mode === "email" ? (
                    <LinearGradient
                      colors={["#6B6EF6", "#E85CA8"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.activeTab}
                    >
                      <Text style={styles.activeTabText}>Email</Text>
                    </LinearGradient>
                  ) : (
                    <Text style={styles.inactiveTabText}>Email</Text>
                  )}
                </Pressable>

                <Pressable
                  onPress={() => setMode("phone")}
                  style={styles.tabButton}
                >
                  {mode === "phone" ? (
                    <LinearGradient
                      colors={["#6B6EF6", "#E85CA8"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.activeTab}
                    >
                      <Text style={styles.activeTabText}>Celular</Text>
                    </LinearGradient>
                  ) : (
                    <Text style={styles.inactiveTabText}>Celular</Text>
                  )}
                </Pressable>
              </View>

              <View style={styles.form}>
                <View style={styles.inputContainer}>
                  <Ionicons
                    name={mode === "email" ? "mail-outline" : "call-outline"}
                    size={22}
                    color="#6F6D91"
                    style={styles.inputIcon}
                  />

                  <TextInput
                    placeholder={
                      mode === "email" ? "tucorreo@kdate.app" : "+51 999 999 999"
                    }
                    placeholderTextColor="#2F2A4A"
                    keyboardType={
                      mode === "email" ? "email-address" : "phone-pad"
                    }
                    autoCapitalize="none"
                    style={styles.input}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={22}
                    color="#6F6D91"
                    style={styles.inputIcon}
                  />

                  <TextInput
                    placeholder="••••••••"
                    placeholderTextColor="#2F2A4A"
                    secureTextEntry={!showPassword}
                    style={styles.input}
                  />

                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => setShowPassword((value) => !value)}
                  >
                    <Ionicons
                      name={showPassword ? "eye-off-outline" : "eye-outline"}
                      size={22}
                      color="#6F6D91"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.optionsRow}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setRememberMe((value) => !value)}
                  style={styles.rememberRow}
                >
                  <View
                    style={[
                      styles.checkbox,
                      rememberMe && styles.checkboxActive,
                    ]}
                  >
                    {rememberMe ? (
                      <Ionicons name="checkmark" size={13} color="#FFFFFF" />
                    ) : null}
                  </View>

                  <Text style={styles.rememberText}>Recordarme</Text>
                </TouchableOpacity>

                <Link href="/auth/forgot-password" style={styles.forgotText}>
                  ¿Olvidaste tu clave?
                </Link>
              </View>

              <AnimatedButton onPress={handleLogin} />

              <View style={styles.dividerRow}>
                <View style={styles.divider} />
                <Text style={styles.dividerText}>o continúa con</Text>
                <View style={styles.divider} />
              </View>

              <View style={styles.socialRow}>
                <PressableScale style={styles.socialButton} onPress={() => {}}>
                  <Text style={styles.googleIcon}>G</Text>
                  <Text style={styles.socialText}>Google</Text>
                </PressableScale>

                <PressableScale style={styles.socialButton} onPress={() => {}}>
                  <Ionicons name="logo-apple" size={18} color="#17123B" />
                  <Text style={styles.socialText}>Apple</Text>
                </PressableScale>
              </View>

              <View style={styles.createAccountRow}>
                <Text style={styles.createText}>¿Nuevo en Kdate?</Text>
                <Link href="/auth/register" style={styles.createLink}>
                  Crear cuenta
                </Link>
              </View>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function AnimatedButton({ onPress }: { onPress: () => void }) {
  const scale = useRef(new Animated.Value(1)).current;

  function pressIn() {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 30,
      bounciness: 4,
    }).start();
  }

  function pressOut() {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 30,
      bounciness: 6,
    }).start();
  }

  return (
    <Animated.View
      style={{
        width: "100%",
        transform: [{ scale }],
      }}
    >
      <Pressable
        onPress={onPress}
        onPressIn={pressIn}
        onPressOut={pressOut}
        style={styles.loginButtonWrapper}
      >
        <LinearGradient
          colors={["#5E73F2", "#E85CA8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.loginButton}
        >
          <Text style={styles.loginButtonText}>Iniciar sesión</Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

function PressableScale({
  children,
  style,
  onPress,
}: {
  children: React.ReactNode;
  style?: object;
  onPress?: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  function pressIn() {
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 30,
      bounciness: 4,
    }).start();
  }

  function pressOut() {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 30,
      bounciness: 6,
    }).start();
  }

  return (
    <Animated.View style={[style, { transform: [{ scale }] }]}>
      <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut}>
        <View style={styles.socialButtonInner}>{children}</View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F4FF",
  },
  gradient: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingVertical: 24,
  },
  card: {
    width: "100%",
    alignItems: "center",
  },
  logoWrapper: {
    width: 74,
    height: 74,
    borderRadius: 20,
    marginBottom: 24,
    shadowColor: "#A855F7",
    shadowOpacity: 0.24,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 7,
  },
  logo: {
    width: 74,
    height: 74,
    borderRadius: 20,
  },
  title: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "900",
    color: "#21183E",
    textAlign: "center",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: "#6F6D91",
    textAlign: "center",
    marginBottom: 34,
  },
  tabsContainer: {
    width: "100%",
    height: 54,
    backgroundColor: "rgba(255,255,255,0.74)",
    borderRadius: 28,
    flexDirection: "row",
    padding: 4,
    marginBottom: 26,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.9)",
  },
  tabButton: {
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  activeTab: {
    width: "100%",
    height: "100%",
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  activeTabText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  inactiveTabText: {
    color: "#5F5B7C",
    fontSize: 15,
    fontWeight: "700",
  },
  form: {
    width: "100%",
    gap: 14,
  },
  inputContainer: {
    width: "100%",
    height: 58,
    backgroundColor: "rgba(255,255,255,0.94)",
    borderRadius: 29,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: "#21183E",
    fontSize: 15,
    fontWeight: "500",
  },
  optionsRow: {
    width: "100%",
    marginTop: 16,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rememberRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  checkbox: {
    width: 14,
    height: 14,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: "#C084FC",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxActive: {
    backgroundColor: "#C06BEA",
    borderColor: "#C06BEA",
  },
  rememberText: {
    color: "#6F6D91",
    fontSize: 14,
    fontWeight: "600",
  },
  forgotText: {
    color: "#C25CE7",
    fontSize: 14,
    fontWeight: "700",
  },
  loginButtonWrapper: {
    width: "100%",
  },
  loginButton: {
    width: "100%",
    height: 58,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#D946EF",
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 6,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "900",
  },
  dividerRow: {
    width: "100%",
    marginTop: 28,
    marginBottom: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(210,210,225,0.8)",
  },
  dividerText: {
    color: "#8A84A4",
    fontSize: 13,
    fontWeight: "500",
  },
  socialRow: {
    width: "100%",
    flexDirection: "row",
    gap: 14,
  },
  socialButton: {
    flex: 1,
  },
  socialButtonInner: {
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.86)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 9,
  },
  googleIcon: {
    fontSize: 18,
    fontWeight: "900",
    color: "#4285F4",
  },
  socialText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2F2A4A",
  },
  createAccountRow: {
    marginTop: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  createText: {
    color: "#6F6D91",
    fontSize: 14,
    fontWeight: "500",
  },
  createLink: {
    color: "#C25CE7",
    fontSize: 14,
    fontWeight: "700",
},
});