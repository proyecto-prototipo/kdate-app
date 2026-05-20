import { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function SplashScreen() {
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.72)).current;
  const logoTranslateY = useRef(new Animated.Value(24)).current;

  const brandOpacity = useRef(new Animated.Value(0)).current;
  const brandTranslateY = useRef(new Animated.Value(18)).current;

  const subtitleOpacity = useRef(new Animated.Value(0)).current;
  const subtitleTranslateY = useRef(new Animated.Value(14)).current;

  const footerOpacity = useRef(new Animated.Value(0)).current;
  const footerTranslateY = useRef(new Animated.Value(18)).current;

  const loadingProgress = useRef(new Animated.Value(0)).current;
  const heartScale = useRef(new Animated.Value(1)).current;
  const glowScale = useRef(new Animated.Value(0.72)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;

  const blueMove = useRef(new Animated.Value(0)).current;
  const pinkMove = useRef(new Animated.Value(0)).current;
  const lilacMove = useRef(new Animated.Value(0)).current;

  useEffect(() => {
  let shouldNavigate = true;

  Animated.loop(
    Animated.sequence([
      Animated.timing(heartScale, {
        toValue: 1.16,
        duration: 620,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(heartScale, {
        toValue: 1,
        duration: 620,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ])
  ).start();

  Animated.loop(
    Animated.sequence([
      Animated.timing(blueMove, {
        toValue: 1,
        duration: 2600,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(blueMove, {
        toValue: 0,
        duration: 2600,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ])
  ).start();

  Animated.loop(
    Animated.sequence([
      Animated.timing(pinkMove, {
        toValue: 1,
        duration: 3000,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(pinkMove, {
        toValue: 0,
        duration: 3000,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ])
  ).start();

  Animated.loop(
    Animated.sequence([
      Animated.timing(lilacMove, {
        toValue: 1,
        duration: 2800,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(lilacMove, {
        toValue: 0,
        duration: 2800,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ])
  ).start();

  Animated.sequence([
    Animated.parallel([
      Animated.timing(glowOpacity, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }),
      Animated.spring(glowScale, {
        toValue: 1,
        friction: 5,
        tension: 75,
        useNativeDriver: true,
      }),
    ]),

    Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 520,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 5,
        tension: 85,
        useNativeDriver: true,
      }),
      Animated.timing(logoTranslateY, {
        toValue: 0,
        duration: 520,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]),

    Animated.parallel([
      Animated.timing(brandOpacity, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }),
      Animated.timing(brandTranslateY, {
        toValue: 0,
        duration: 420,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]),

    Animated.parallel([
      Animated.timing(subtitleOpacity, {
        toValue: 1,
        duration: 360,
        useNativeDriver: true,
      }),
      Animated.timing(subtitleTranslateY, {
        toValue: 0,
        duration: 360,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]),

    Animated.parallel([
      Animated.timing(footerOpacity, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),
      Animated.timing(footerTranslateY, {
        toValue: 0,
        duration: 350,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]),

    Animated.timing(loadingProgress, {
      toValue: 1,
      duration: 2000,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }),
  ]).start(() => {
    setTimeout(() => {
      if (shouldNavigate) {
        router.replace("/onboarding");
      }
    }, 250);
  });

  return () => {
    shouldNavigate = false;
  };
}, [
  blueMove,
  pinkMove,
  lilacMove,
  glowOpacity,
  glowScale,
  logoOpacity,
  logoScale,
  logoTranslateY,
  brandOpacity,
  brandTranslateY,
  subtitleOpacity,
  subtitleTranslateY,
  footerOpacity,
  footerTranslateY,
  loadingProgress,
  heartScale,
]);


  const loadingWidth = loadingProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  const blueTranslateY = blueMove.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 22],
  });

  const pinkTranslateY = pinkMove.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -24],
  });

  const lilacTranslateX = lilacMove.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -18],
  });

  return (
    <View style={styles.screen}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <LinearGradient
        colors={["#EEF1FF", "#F8F4FF", "#FFF1F8", "#F7C1DD"]}
        locations={[0, 0.38, 0.68, 1]}
        start={{ x: 0.05, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <Animated.View
          style={[
            styles.blurCircleBlue,
            {
              transform: [{ translateY: blueTranslateY }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.blurCirclePink,
            {
              transform: [{ translateY: pinkTranslateY }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.blurCircleLilac,
            {
              transform: [{ translateX: lilacTranslateX }],
            },
          ]}
        />

        <View style={styles.centerContent}>
          <Animated.View
            style={[
              styles.logoGlow,
              {
                opacity: glowOpacity,
                transform: [{ scale: glowScale }],
              },
            ]}
          />

          <Animated.View
            style={[
              styles.logoShadow,
              {
                opacity: logoOpacity,
                transform: [
                  { scale: logoScale },
                  { translateY: logoTranslateY },
                ],
              },
            ]}
          >
            <Image
              source={require("../assets/images/kdate-logo.png")}
              style={styles.logo}
              resizeMode="cover"
            />
          </Animated.View>

          <Animated.Text
            style={[
              styles.brand,
              {
                opacity: brandOpacity,
                transform: [{ translateY: brandTranslateY }],
              },
            ]}
          >
            Kdate
          </Animated.Text>

          <Animated.Text
            style={[
              styles.subtitle,
              {
                opacity: subtitleOpacity,
                transform: [{ translateY: subtitleTranslateY }],
              },
            ]}
          >
            CITAS PREMIUM
          </Animated.Text>
        </View>

        <Animated.View
          style={[
            styles.footer,
            {
              opacity: footerOpacity,
              transform: [{ translateY: footerTranslateY }],
            },
          ]}
        >
          <View style={styles.loadingInfo}>
            <Animated.View
              style={[
                styles.heartCircle,
                {
                  transform: [{ scale: heartScale }],
                },
              ]}
            >
              <Ionicons name="heart" size={13} color="#FFFFFF" />
            </Animated.View>

            <Text style={styles.loadingText}>Preparando conexiones</Text>
          </View>

          <View style={styles.loadingTrack}>
            <Animated.View style={[styles.loadingFill, { width: loadingWidth }]}>
              <LinearGradient
                colors={["#6E8BFF", "#9B6BFF", "#F05BA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.loadingBar}
              />
            </Animated.View>
          </View>

          <Text style={styles.footerText}>CONEXIONES REALES</Text>
        </Animated.View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F8F4FF",
  },
  gradient: {
    flex: 1,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  blurCircleBlue: {
    position: "absolute",
    width: 380,
    height: 380,
    borderRadius: 190,
    backgroundColor: "rgba(112, 148, 255, 0.24)",
    top: 30,
    left: -130,
  },
  blurCirclePink: {
    position: "absolute",
    width: 420,
    height: 420,
    borderRadius: 210,
    backgroundColor: "rgba(244, 105, 169, 0.26)",
    bottom: -80,
    right: -120,
  },
  blurCircleLilac: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "rgba(172, 122, 255, 0.16)",
    top: 230,
    right: -90,
  },
  centerContent: {
    alignItems: "center",
    marginTop: 40,
  },
  logoGlow: {
    position: "absolute",
    top: -12,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "rgba(190, 103, 232, 0.20)",
    shadowColor: "#C25CE7",
    shadowOpacity: 0.28,
    shadowRadius: 36,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    elevation: 10,
  },
  logoShadow: {
    width: 206,
    height: 206,
    borderRadius: 42,
    shadowColor: "#8B5CF6",
    shadowOpacity: 0.26,
    shadowRadius: 34,
    shadowOffset: {
      width: 0,
      height: 18,
    },
    elevation: 10,
    marginBottom: 42,
  },
  logo: {
    width: 206,
    height: 206,
    borderRadius: 42,
  },
  brand: {
    fontSize: 54,
    fontWeight: "900",
    color: "#B368E8",
    letterSpacing: -1,
    textShadowColor: "rgba(255,255,255,0.8)",
    textShadowOffset: {
      width: 0,
      height: 1,
    },
    textShadowRadius: 8,
  },
  subtitle: {
    marginTop: 14,
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 6,
    color: "#6F6D82",
  },
  footer: {
    position: "absolute",
    bottom: 42,
    alignItems: "center",
    width: "100%",
  },
  loadingInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  heartCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#E85CA8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
    shadowColor: "#E85CA8",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 4,
  },
  loadingText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#6F6D82",
  },
  loadingTrack: {
    width: 122,
    height: 4,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.72)",
    overflow: "hidden",
    marginBottom: 26,
  },
  loadingFill: {
    height: "100%",
    borderRadius: 999,
    overflow: "hidden",
  },
  loadingBar: {
    width: 122,
    height: 4,
    borderRadius: 999,
  },
  footerText: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 5,
    color: "#6F6D82",
  },
});