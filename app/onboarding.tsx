import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const onboardingPages = [
  {
    title: "Encuentros que\nimportan",
    description:
      "Reserva citas y experiencias con personas verificadas. Tú decides cómo, cuándo y con quién.",
    icon: "sparkles-outline" as const,
    gradient: ["#6E7DFF", "#B368E8"] as const,
  },
  {
    title: "Perfiles 100% verificados",
    description:
      "Identidad validada, reseñas reales y privacidad protegida. Tu seguridad es nuestra prioridad.",
    icon: "shield-checkmark-outline" as const,
    gradient: ["#B85FE7", "#E85AA3"] as const,
  },
  {
    title: "Negociación\ntransparente",
    description:
      "Define tu presupuesto, recibe ofertas y elige la mejor. Sin sorpresas, sin intermediarios.",
    icon: "chatbubble-ellipses-outline" as const,
    gradient: ["#B85FE7", "#7C68EA"] as const,
  },
];

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();

  const [currentPage, setCurrentPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const page = onboardingPages[currentPage];
  const isFirstPage = currentPage === 0;
  const isLastPage = currentPage === onboardingPages.length - 1;

  const topOpacity = useRef(new Animated.Value(0)).current;
  const topTranslateY = useRef(new Animated.Value(-12)).current;

  const iconOpacity = useRef(new Animated.Value(0)).current;
  const iconTranslateY = useRef(new Animated.Value(32)).current;
  const iconScale = useRef(new Animated.Value(0.88)).current;

  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleTranslateY = useRef(new Animated.Value(24)).current;

  const descriptionOpacity = useRef(new Animated.Value(0)).current;
  const descriptionTranslateY = useRef(new Animated.Value(18)).current;

  const bottomOpacity = useRef(new Animated.Value(0)).current;
  const bottomTranslateY = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    animateIn();
  }, []);

  function resetAnimationValues() {
    topOpacity.setValue(0);
    topTranslateY.setValue(-12);

    iconOpacity.setValue(0);
    iconTranslateY.setValue(32);
    iconScale.setValue(0.88);

    titleOpacity.setValue(0);
    titleTranslateY.setValue(24);

    descriptionOpacity.setValue(0);
    descriptionTranslateY.setValue(18);

    bottomOpacity.setValue(0);
    bottomTranslateY.setValue(18);
  }

  function animateIn() {
    resetAnimationValues();

    Animated.sequence([
      Animated.parallel([
        Animated.timing(topOpacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(topTranslateY, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]),

      Animated.parallel([
        Animated.timing(iconOpacity, {
          toValue: 1,
          duration: 360,
          useNativeDriver: true,
        }),
        Animated.spring(iconTranslateY, {
          toValue: 0,
          friction: 7,
          tension: 70,
          useNativeDriver: true,
        }),
        Animated.spring(iconScale, {
          toValue: 1,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }),
      ]),

      Animated.stagger(90, [
        Animated.parallel([
          Animated.timing(titleOpacity, {
            toValue: 1,
            duration: 320,
            useNativeDriver: true,
          }),
          Animated.timing(titleTranslateY, {
            toValue: 0,
            duration: 320,
            useNativeDriver: true,
          }),
        ]),

        Animated.parallel([
          Animated.timing(descriptionOpacity, {
            toValue: 1,
            duration: 320,
            useNativeDriver: true,
          }),
          Animated.timing(descriptionTranslateY, {
            toValue: 0,
            duration: 320,
            useNativeDriver: true,
          }),
        ]),

        Animated.parallel([
          Animated.timing(bottomOpacity, {
            toValue: 1,
            duration: 320,
            useNativeDriver: true,
          }),
          Animated.timing(bottomTranslateY, {
            toValue: 0,
            duration: 320,
            useNativeDriver: true,
          }),
        ]),
      ]),
    ]).start();
  }

  function animateOut(onFinished: () => void) {
    setIsAnimating(true);

    Animated.parallel([
      Animated.timing(iconOpacity, {
        toValue: 0,
        duration: 170,
        useNativeDriver: true,
      }),
      Animated.timing(iconTranslateY, {
        toValue: -18,
        duration: 170,
        useNativeDriver: true,
      }),
      Animated.timing(iconScale, {
        toValue: 0.96,
        duration: 170,
        useNativeDriver: true,
      }),
      Animated.timing(titleOpacity, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(titleTranslateY, {
        toValue: -14,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(descriptionOpacity, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(descriptionTranslateY, {
        toValue: -12,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(bottomOpacity, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(bottomTranslateY, {
        toValue: 12,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onFinished();

      requestAnimationFrame(() => {
        animateIn();
        setIsAnimating(false);
      });
    });
  }

  function changePage(nextPage: number) {
    if (isAnimating) return;

    animateOut(() => {
      setCurrentPage(nextPage);
    });
  }

  function goToLogin() {
    if (isAnimating) return;

    router.replace("/auth/login");
  }

  function handleNext() {
    if (isLastPage) {
      goToLogin();
      return;
    }

    changePage(currentPage + 1);
  }

  function handleBack() {
    if (!isFirstPage) {
      changePage(currentPage - 1);
    }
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
        style={[
          styles.container,
          {
            paddingTop: insets.top + 12,
            paddingBottom: insets.bottom + 24,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.topRow,
            {
              opacity: topOpacity,
              transform: [{ translateY: topTranslateY }],
            },
          ]}
        >
          <Image
            source={require("../assets/images/kdate-logo.png")}
            style={styles.topLogo}
            resizeMode="cover"
          />

          <TouchableOpacity onPress={goToLogin} disabled={isAnimating}>
            <Text style={styles.skipText}>Saltar</Text>
          </TouchableOpacity>
        </Animated.View>

        <View style={styles.content}>
          <Animated.View
            style={{
              opacity: iconOpacity,
              transform: [
                { translateY: iconTranslateY },
                { scale: iconScale },
              ],
            }}
          >
            <LinearGradient
              colors={page.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.iconCard}
            >
              <Ionicons name={page.icon} size={74} color="#FFFFFF" />
            </LinearGradient>
          </Animated.View>

          <Animated.Text
            style={[
              styles.title,
              {
                opacity: titleOpacity,
                transform: [{ translateY: titleTranslateY }],
              },
            ]}
          >
            {page.title}
          </Animated.Text>

          <Animated.Text
            style={[
              styles.description,
              {
                opacity: descriptionOpacity,
                transform: [{ translateY: descriptionTranslateY }],
              },
            ]}
          >
            {page.description}
          </Animated.Text>
        </View>

        <Animated.View
          style={[
            styles.bottomSection,
            {
              opacity: bottomOpacity,
              transform: [{ translateY: bottomTranslateY }],
            },
          ]}
        >
          <View style={styles.pagination}>
            {onboardingPages.map((_, index) => {
              const active = index === currentPage;

              return active ? (
                <LinearGradient
                  key={index}
                  colors={["#6E8BFF", "#F05BA8"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.activeDot}
                />
              ) : (
                <View key={index} style={styles.inactiveDot} />
              );
            })}
          </View>

          {isFirstPage ? (
            <Pressable
              disabled={isAnimating}
              onPress={handleNext}
              style={({ pressed }) => [
                styles.fullButtonWrapper,
                pressed && styles.pressed,
              ]}
            >
              <LinearGradient
                colors={["#5E73F2", "#E26AB2"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.fullButton}
              >
                <Text style={styles.primaryButtonText}>Continuar</Text>
              </LinearGradient>
            </Pressable>
          ) : (
            <View style={styles.buttonRow}>
              <Pressable
                disabled={isAnimating}
                onPress={handleBack}
                style={({ pressed }) => [
                  styles.backButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.backButtonText}>Atrás</Text>
              </Pressable>

              <Pressable
                disabled={isAnimating}
                onPress={handleNext}
                style={({ pressed }) => [
                  styles.nextButtonWrapper,
                  pressed && styles.pressed,
                ]}
              >
                <LinearGradient
                  colors={["#5E73F2", "#E26AB2"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.nextButton}
                >
                  <Text style={styles.primaryButtonText}>
                    {isLastPage ? "Comenzar" : "Continuar"}
                  </Text>
                </LinearGradient>
              </Pressable>
            </View>
          )}
        </Animated.View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F3EEF7",
  },
  container: {
    flex: 1,
    paddingHorizontal: 28,
    justifyContent: "space-between",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  topLogo: {
    width: 28,
    height: 28,
    borderRadius: 7,
  },
  skipText: {
    fontSize: 18,
    color: "#6E6280",
    fontWeight: "500",
  },
  content: {
    alignItems: "center",
    marginTop: 20,
  },
  iconCard: {
    width: 176,
    height: 176,
    borderRadius: 52,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#A855F7",
    shadowOpacity: 0.22,
    shadowRadius: 28,
    shadowOffset: {
      width: 0,
      height: 14,
    },
    elevation: 8,
    marginBottom: 42,
  },
  title: {
    fontSize: 30,
    lineHeight: 38,
    fontWeight: "900",
    color: "#17123B",
    textAlign: "center",
    marginBottom: 18,
  },
  description: {
    fontSize: 16,
    lineHeight: 26,
    color: "#5B5D84",
    textAlign: "center",
    paddingHorizontal: 10,
  },
  bottomSection: {
    alignItems: "center",
  },
  pagination: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 32,
  },
  activeDot: {
    width: 32,
    height: 6,
    borderRadius: 99,
    marginHorizontal: 4,
  },
  inactiveDot: {
    width: 6,
    height: 6,
    borderRadius: 99,
    backgroundColor: "#DDE0EC",
    marginHorizontal: 4,
  },
  fullButtonWrapper: {
    width: "100%",
  },
  fullButton: {
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#D946EF",
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 5,
  },
  buttonRow: {
    width: "100%",
    flexDirection: "row",
    gap: 14,
  },
  backButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.82)",
    borderWidth: 1,
    borderColor: "rgba(230,230,240,0.9)",
    alignItems: "center",
    justifyContent: "center",
  },
  backButtonText: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "700",
  },
  nextButtonWrapper: {
    flex: 1,
  },
  nextButton: {
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#D946EF",
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 5,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800",
  },
  pressed: {
    opacity: 0.86,
    transform: [{ scale: 0.98 }],
  },
});