import { useEffect, useRef } from "react";
import {
  Animated,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function DateActiveScreen() {
  const insets = useSafeAreaInsets();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;
  const cardScale = useRef(new Animated.Value(0.96)).current;
  const pulseScale = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(cardScale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseScale, {
          toValue: 1.08,
          duration: 850,
          useNativeDriver: true,
        }),
        Animated.timing(pulseScale, {
          toValue: 1,
          duration: 850,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: false,
    }).start();
  }, [fadeAnim, translateAnim, cardScale, pulseScale, progressAnim]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "68%"],
  });

  function handleConfirmArrival() {
    router.push("/invite/checkin");
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <LinearGradient
        colors={["#EEF1FF", "#F9F4FF", "#F8CFE1"]}
        locations={[0, 0.48, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Animated.View
            style={[
              styles.container,
              {
                opacity: fadeAnim,
                transform: [{ translateY: translateAnim }],
              },
            ]}
          >
            <View style={styles.topBar}>
              <PressableScale onPress={() => router.back()}>
                <View style={styles.backButton}>
                  <Ionicons name="chevron-back" size={24} color="#17123B" />
                </View>
              </PressableScale>

              <Text style={styles.topTitle}>Cita activa</Text>

              <View style={styles.topPlaceholder} />
            </View>

            <Animated.View style={{ transform: [{ scale: cardScale }] }}>
              <LinearGradient
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.heroCard}
              >
                <View style={styles.heroBadge}>
                  <Ionicons name="sparkles-outline" size={14} color="#FFFFFF" />
                  <Text style={styles.heroBadgeText}>ENCUENTRO CONFIRMADO</Text>
                </View>

                <Text style={styles.heroTitle}>Todo listo para tu cita</Text>

                <Text style={styles.heroSubtitle}>
                  Confirma tu llegada cuando estés en el lugar acordado para
                  activar el check-in del encuentro.
                </Text>

                <View style={styles.progressTrack}>
                  <Animated.View
                    style={[
                      styles.progressFill,
                      {
                        width: progressWidth,
                      },
                    ]}
                  />
                </View>

                <View style={styles.progressLabels}>
                  <Text style={styles.progressLabelActive}>Reserva</Text>
                  <Text style={styles.progressLabelActive}>Chat</Text>
                  <Text style={styles.progressLabelActive}>Llegada</Text>
                  <Text style={styles.progressLabel}>Encuentro</Text>
                </View>
              </LinearGradient>
            </Animated.View>

            <View style={styles.infoCard}>
              <View style={styles.statusRow}>
                <Animated.View style={{ transform: [{ scale: pulseScale }] }}>
                  <LinearGradient
                    colors={["#F2F2FF", "#FFF1FB"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.statusIcon}
                  >
                    <Ionicons name="location-outline" size={22} color="#A855F7" />
                  </LinearGradient>
                </Animated.View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.statusLabel}>ESTADO ACTUAL</Text>
                  <Text style={styles.statusTitle}>Esperando tu llegada</Text>
                </View>

                <View style={styles.livePill}>
                  <View style={styles.liveDot} />
                  <Text style={styles.liveText}>Activo</Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <View style={styles.detailIcon}>
                  <Ionicons name="restaurant-outline" size={17} color="#F59E0B" />
                </View>

                <View style={styles.detailTextBlock}>
                  <Text style={styles.detailLabel}>PLAN</Text>
                  <Text style={styles.detailValue}>Cena gourmet · Hoy 20:00</Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <View style={styles.detailIcon}>
                  <Ionicons name="navigate-outline" size={17} color="#7C3AED" />
                </View>

                <View style={styles.detailTextBlock}>
                  <Text style={styles.detailLabel}>LUGAR</Text>
                  <Text style={styles.detailValue}>Astrid & Gastón, San Isidro</Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <View style={styles.detailIcon}>
                  <Ionicons name="person-heart-outline" size={17} color="#E85CA8" />
                </View>

                <View style={styles.detailTextBlock}>
                  <Text style={styles.detailLabel}>ACOMPAÑANTE</Text>
                  <Text style={styles.detailValue}>Valentina · Verificada</Text>
                </View>
              </View>
            </View>

            <View style={styles.timelineCard}>
              <Text style={styles.timelineTitle}>Progreso de la cita</Text>

              <TimelineItem
                active
                icon="checkmark-circle-outline"
                title="Reserva confirmada"
                description="Tu pago fue validado correctamente."
              />

              <TimelineItem
                active
                icon="chatbubble-ellipses-outline"
                title="Chat habilitado"
                description="Puedes coordinar detalles finales con Valentina."
              />

              <TimelineItem
                active
                icon="location-outline"
                title="Llegada pendiente"
                description="Confirma cuando estés en el punto de encuentro."
              />

              <TimelineItem
                icon="timer-outline"
                title="Encuentro por iniciar"
                description="El cronómetro empezará después del check-in."
              />
            </View>

            <GlowButton title="Confirmar llegada" onPress={handleConfirmArrival} />

            <Text style={styles.footerNote}>
              Al confirmar tu llegada, Kdate notificará a tu acompañante y
              preparará el inicio del encuentro.
            </Text>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function TimelineItem({
  active,
  icon,
  title,
  description,
}: {
  active?: boolean;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
}) {
  return (
    <View style={styles.timelineItem}>
      <View style={[styles.timelineIcon, active && styles.timelineIconActive]}>
        <Ionicons
          name={icon}
          size={16}
          color={active ? "#FFFFFF" : "#7B7694"}
        />
      </View>

      <View style={styles.timelineTextBlock}>
        <Text style={styles.timelineItemTitle}>{title}</Text>
        <Text style={styles.timelineItemDescription}>{description}</Text>
      </View>
    </View>
  );
}

function GlowButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const glow = useRef(new Animated.Value(0.72)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glow, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(glow, {
          toValue: 0.72,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [glow]);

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
      style={[
        styles.buttonGlow,
        {
          opacity: glow,
          transform: [{ scale }],
        },
      ]}
    >
      <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut}>
        <LinearGradient
          colors={["#5E73F2", "#E85CA8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.primaryButton}
        >
          <Ionicons name="checkmark-circle-outline" size={19} color="#FFFFFF" />
          <Text style={styles.primaryButtonText}>{title}</Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

function PressableScale({
  children,
  onPress,
}: {
  children: React.ReactNode;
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
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut}>
        {children}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F7F2FA",
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 14,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.84)",
    alignItems: "center",
    justifyContent: "center",
  },
  topTitle: {
    fontSize: 17,
    color: "#17123B",
    fontWeight: "900",
  },
  topPlaceholder: {
    width: 42,
    height: 42,
  },
  heroCard: {
    borderRadius: 30,
    padding: 20,
    marginBottom: 14,
    shadowColor: "#D946EF",
    shadowOpacity: 0.18,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 6,
  },
  heroBadge: {
    alignSelf: "flex-start",
    height: 30,
    borderRadius: 999,
    paddingHorizontal: 12,
    backgroundColor: "rgba(255,255,255,0.24)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
  },
  heroBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    lineHeight: 31,
    fontWeight: "900",
    marginBottom: 8,
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.88)",
    fontSize: 14,
    lineHeight: 21,
    fontWeight: "600",
    marginBottom: 18,
  },
  progressTrack: {
    height: 7,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.24)",
    overflow: "hidden",
    marginBottom: 8,
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
  },
  progressLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  progressLabel: {
    color: "rgba(255,255,255,0.58)",
    fontSize: 10,
    fontWeight: "800",
  },
  progressLabelActive: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  infoCard: {
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    marginBottom: 14,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  statusIcon: {
    width: 42,
    height: 42,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  statusLabel: {
    color: "#7B7694",
    fontSize: 11,
    fontWeight: "900",
  },
  statusTitle: {
    color: "#17123B",
    fontSize: 18,
    fontWeight: "900",
    marginTop: 2,
  },
  livePill: {
    height: 30,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: "#E9FFF0",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#10B981",
  },
  liveText: {
    color: "#10B981",
    fontSize: 11,
    fontWeight: "900",
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  detailIcon: {
    width: 34,
    height: 34,
    borderRadius: 13,
    backgroundColor: "#F8EAF8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  detailTextBlock: {
    flex: 1,
  },
  detailLabel: {
    color: "#7B7694",
    fontSize: 10.5,
    fontWeight: "900",
    marginBottom: 2,
  },
  detailValue: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  timelineCard: {
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    marginBottom: 16,
  },
  timelineTitle: {
    color: "#17123B",
    fontSize: 17,
    fontWeight: "900",
    marginBottom: 14,
  },
  timelineItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 13,
  },
  timelineIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#F2EDF7",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  timelineIconActive: {
    backgroundColor: "#A855F7",
  },
  timelineTextBlock: {
    flex: 1,
  },
  timelineItemTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
    marginBottom: 2,
  },
  timelineItemDescription: {
    color: "#7B7694",
    fontSize: 12,
    lineHeight: 17,
    fontWeight: "500",
  },
  buttonGlow: {
    borderRadius: 27,
    shadowColor: "#D946EF",
    shadowOpacity: 0.28,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 8,
  },
  primaryButton: {
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },
  footerNote: {
    marginTop: 12,
    color: "#8B86A2",
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    fontWeight: "600",
  },
});