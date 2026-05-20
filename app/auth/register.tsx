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
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

type Gender = "Mujer" | "Hombre" | "Prefiero no decirlo";

const genders: Gender[] = ["Mujer", "Hombre", "Prefiero no decirlo"];

export default function RegisterScreen() {
  const insets = useSafeAreaInsets();

  const [selectedGender, setSelectedGender] = useState<Gender>("Mujer");
  const [acceptTerms, setAcceptTerms] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(26)).current;
  const logoScale = useRef(new Animated.Value(0.92)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 650,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 650,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 5,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim, logoScale]);

  function handleCreateAccount() {
    if (!acceptTerms) return;

    router.replace("/mode");
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right", "bottom"]}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <LinearGradient
        colors={["#EEF1FF", "#F8F4FF", "#F8D9E6"]}
        locations={[0, 0.48, 1]}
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
                styles.container,
                {
                  paddingTop: insets.top + 12,
                  opacity: fadeAnim,
                  transform: [{ translateY: translateAnim }],
                },
              ]}
            >
              <View style={styles.topRow}>
                <PressableScale onPress={() => router.back()}>
                  <View style={styles.backCircle}>
                    <Ionicons name="chevron-back" size={24} color="#17123B" />
                  </View>
                </PressableScale>

                <Animated.View style={{ transform: [{ scale: logoScale }] }}>
                  <Image
                    source={require("../../assets/images/kdate-logo.png")}
                    style={styles.logo}
                    resizeMode="cover"
                  />
                </Animated.View>

                <View style={styles.placeholder} />
              </View>

              <View style={styles.header}>
                <Text style={styles.title}>Crea tu cuenta</Text>
                <Text style={styles.subtitle}>
                  Únete a la experiencia premium.
                </Text>
              </View>

              <View style={styles.form}>
                <View style={styles.nameRow}>
                  <View style={[styles.inputContainer, styles.nameInput]}>
                    <Ionicons
                      name="person-outline"
                      size={22}
                      color="#6F6D91"
                      style={styles.inputIcon}
                    />
                    <TextInput
                      placeholder="Camila"
                      placeholderTextColor="#2F2A4A"
                      style={styles.input}
                    />
                  </View>

                  <View style={[styles.inputContainer, styles.nameInput]}>
                    <TextInput
                      placeholder="Pérez"
                      placeholderTextColor="#2F2A4A"
                      style={styles.input}
                    />
                  </View>
                </View>

                <View style={styles.inputContainer}>
                  <Ionicons
                    name="mail-outline"
                    size={22}
                    color="#6F6D91"
                    style={styles.inputIcon}
                  />
                  <TextInput
                    placeholder="camila@kdate.app"
                    placeholderTextColor="#2F2A4A"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={styles.input}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Ionicons
                    name="calendar-outline"
                    size={22}
                    color="#6F6D91"
                    style={styles.inputIcon}
                  />
                  <TextInput
                    placeholder="14/06/1998"
                    placeholderTextColor="#2F2A4A"
                    keyboardType="numbers-and-punctuation"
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
                    secureTextEntry
                    style={styles.input}
                  />
                </View>

                <View style={styles.genderSection}>
                  <Text style={styles.genderTitle}>Género</Text>

                  <View style={styles.genderRow}>
                    {genders.map((gender) => {
                      const active = selectedGender === gender;
                      const isLong = gender === "Prefiero no decirlo";

                      return (
                        <PressableScale
                          key={gender}
                          onPress={() => setSelectedGender(gender)}
                          style={[
                            styles.genderButtonWrapper,
                            isLong && styles.genderButtonWrapperLong,
                          ]}
                        >
                          {active ? (
                            <LinearGradient
                              colors={["#6E7DFF", "#E85CA8"]}
                              start={{ x: 0, y: 0 }}
                              end={{ x: 1, y: 0 }}
                              style={styles.genderButtonActive}
                            >
                              <Text
                                numberOfLines={1}
                                adjustsFontSizeToFit
                                minimumFontScale={0.72}
                                style={styles.genderTextActive}
                              >
                                {gender}
                              </Text>
                            </LinearGradient>
                          ) : (
                            <View style={styles.genderButton}>
                              <Text
                                numberOfLines={1}
                                adjustsFontSizeToFit
                                minimumFontScale={0.72}
                                style={styles.genderText}
                              >
                                {gender}
                              </Text>
                            </View>
                          )}
                        </PressableScale>
                      );
                    })}
                  </View>
                </View>

                <Pressable
                  onPress={() => setAcceptTerms((value) => !value)}
                  style={styles.termsRow}
                >
                  <View
                    style={[
                      styles.termsCheckbox,
                      acceptTerms && styles.termsCheckboxActive,
                    ]}
                  >
                    {acceptTerms ? (
                      <Ionicons name="checkmark" size={13} color="#FFFFFF" />
                    ) : null}
                  </View>

                  <Text style={styles.termsText}>
                    Acepto los <Text style={styles.termsStrong}>Términos</Text>{" "}
                    y la{" "}
                    <Text style={styles.termsStrong}>
                      Política de Privacidad.
                    </Text>
                  </Text>
                </Pressable>

                <GradientButton
                  title="Crear cuenta"
                  onPress={handleCreateAccount}
                  disabled={!acceptTerms}
                />
              </View>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function GradientButton({
  title,
  onPress,
  disabled = false,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  function pressIn() {
    if (disabled) return;

    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 30,
      bounciness: 4,
    }).start();
  }

  function pressOut() {
    if (disabled) return;

    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 30,
      bounciness: 6,
    }).start();
  }

  return (
    <Animated.View
      style={[
        styles.createButtonWrapper,
        disabled && styles.buttonDisabled,
        { transform: [{ scale }] },
      ]}
    >
      <Pressable
        disabled={disabled}
        onPress={onPress}
        onPressIn={pressIn}
        onPressOut={pressOut}
      >
        <LinearGradient
          colors={["#5E73F2", "#E85CA8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.createButton}
        >
          <Text style={styles.createButtonText}>{title}</Text>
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
        {children}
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
    paddingHorizontal: 28,
    paddingTop: 18,
    paddingBottom: 28,
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingBottom: 20,
  },
  topRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  backCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.72)",
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 34,
    height: 34,
    borderRadius: 9,
    shadowColor: "#A855F7",
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 6,
    },
  },
  placeholder: {
    width: 44,
    height: 44,
  },
  header: {
    marginBottom: 28,
  },
  title: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "900",
    color: "#17123B",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#6F6D91",
    fontWeight: "500",
  },
  form: {
    gap: 14,
  },
  nameRow: {
    flexDirection: "row",
    gap: 14,
  },
  nameInput: {
    flex: 1,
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
  genderSection: {
    marginTop: 2,
    gap: 10,
  },
  genderTitle: {
    fontSize: 15,
    color: "#17123B",
    fontWeight: "800",
  },
  genderRow: {
    flexDirection: "row",
    gap: 8,
  },
  genderButtonWrapper: {
    flex: 1,
  },
  genderButtonWrapperLong: {
    flex: 1.35,
  },
  genderButtonActive: {
    height: 42,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  genderButton: {
    height: 42,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 1,
    borderColor: "rgba(230,230,240,0.9)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  genderTextActive: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
    textAlign: "center",
  },
  genderText: {
    color: "#5F5B7C",
    fontSize: 12,
    fontWeight: "800",
    textAlign: "center",
  },
  termsRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginTop: 2,
  },
  termsCheckbox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#C084FC",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  termsCheckboxActive: {
    backgroundColor: "#C06BEA",
    borderColor: "#C06BEA",
  },
  termsText: {
    flex: 1,
    color: "#6F6D91",
    fontSize: 13,
    lineHeight: 19,
  },
  termsStrong: {
    color: "#17123B",
    fontWeight: "800",
  },
  createButtonWrapper: {
    width: "100%",
    marginTop: 2,
  },
  createButton: {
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
  createButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "900",
  },
  buttonDisabled: {
    opacity: 0.45,
  },
});