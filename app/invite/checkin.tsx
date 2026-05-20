import { useEffect, useRef, useState } from "react";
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

export default function CheckinScreen() {
  const insets = useSafeAreaInsets();

  const [meetingStarted, setMeetingStarted] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(26)).current;
  const cardScale = useRef(new Animated.Value(0.96)).current;
  const pulseScale = useRef(new Animated.Value(1)).current;
  const glowOpacity = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 520,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 520,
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

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowOpacity, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(glowOpacity, {
          toValue: 0.7,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [fadeAnim, translateAnim, cardScale, pulseScale, glowOpacity]);

  function handleStartMeeting() {
    setMeetingStarted(true);
  }

  function handleGoToChat() {
    router.back();
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["left", "right", "bottom"]}>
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
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingTop: insets.top + 4,
              paddingBottom: insets.bottom + 24,
            },
          ]}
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

              <Text style={styles.topTitle}>Check-in</Text>

              <View style={styles.topPlaceholder} />
            </View>

            <Animated.View style={{ transform: [{ scale: cardScale }] }}>
              <LinearGradient
                colors={
                  meetingStarted
                    ? ["#10B981", "#6E7DFF"]
                    : ["#6E7DFF", "#E85CA8"]
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.heroCard}
              >
                <Animated.View
                  style={[
                    styles.heroIconWrap,
                    {
                      transform: [{ scale: pulseScale }],
                    },
                  ]}
                >
                  <Ionicons
                    name={
                      meetingStarted
                        ? "timer-outline"
                        : "checkmark-circle-outline"
                    }
                    size={42}
                    color="#FFFFFF"
                  />
                </Animated.View>

                <Text style={styles.heroTitle}>
                  {meetingStarted
                    ? "Encuentro iniciado"
                    : "Llegada confirmada"}
                </Text>

                <Text style={styles.heroSubtitle}>
                  {meetingStarted
                    ? "El cronómetro de la cita ya está activo. Disfruta la experiencia y mantén la comunicación dentro de Kdate."
                    : "Tu acompañante será notificada de que ya estás en el lugar. Cuando ambos estén listos, inicia el encuentro."}
                </Text>

                <View style={styles.statusPill}>
                  <View style={styles.statusDot} />
                  <Text style={styles.statusPillText}>
                    {meetingStarted ? "Cita en curso" : "Esperando inicio"}
                  </Text>
                </View>
              </LinearGradient>
            </Animated.View>

            <View style={styles.infoCard}>
              <View style={styles.infoHeader}>
                <LinearGradient
                  colors={["#F2F2FF", "#FFF1FB"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.infoIconWrap}
                >
                  <Ionicons name="restaurant-outline" size={22} color="#A855F7" />
                </LinearGradient>

                <View style={{ flex: 1 }}>
                  <Text style={styles.infoLabel}>DETALLES DEL ENCUENTRO</Text>
                  <Text style={styles.infoTitle}>Cena gourmet · Hoy 20:00</Text>
                </View>
              </View>

              <InfoRow
                icon="location-outline"
                label="Lugar"
                value="Astrid & Gastón, San Isidro"
                color="#7C3AED"
              />

              <InfoRow
                icon="person-heart-outline"
                label="Acompañante"
                value="Valentina · Verificada"
                color="#E85CA8"
              />

              <InfoRow
                icon="time-outline"
                label="Duración"
                value="3 horas"
                color="#F43F5E"
              />
            </View>

            <View style={styles.timelineCard}>
              <Text style={styles.timelineTitle}>Estado de la cita</Text>

              <TimelineItem
                active
                icon="checkmark-circle-outline"
                title="Reserva confirmada"
                description="El pago y los detalles fueron validados."
              />

              <TimelineItem
                active
                icon="location-outline"
                title="Llegada confirmada"
                description="Ya estás en el punto de encuentro."
              />

              <TimelineItem
                active={meetingStarted}
                icon="timer-outline"
                title="Encuentro iniciado"
                description={
                  meetingStarted
                    ? "El tiempo de la cita ya está corriendo."
                    : "Inicia cuando ambos estén listos."
                }
              />
            </View>

            {!meetingStarted ? (
              <>
                <Animated.View
                  style={[
                    styles.glowWrapper,
                    {
                      opacity: glowOpacity,
                    },
                  ]}
                >
                  <PressableScale onPress={handleStartMeeting}>
                    <LinearGradient
                      colors={["#5E73F2", "#E85CA8"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.primaryButton}
                    >
                      <Ionicons name="play-circle-outline" size={20} color="#FFFFFF" />
                      <Text style={styles.primaryButtonText}>
                        Iniciar encuentro
                      </Text>
                    </LinearGradient>
                  </PressableScale>
                </Animated.View>

                <Text style={styles.footerNote}>
                  Toca este botón solo cuando ya estés con tu acompañante en el
                  lugar acordado.
                </Text>
              </>
            ) : (
              <>
                <View style={styles.timerCard}>
                  <Text style={styles.timerLabel}>Tiempo activo</Text>
                  <Text style={styles.timerValue}>00:00:01</Text>
                  <Text style={styles.timerNote}>
                    Luego conectaremos este contador a tiempo real.
                  </Text>
                </View>

                <PressableScale onPress={handleGoToChat}>
                  <View style={styles.secondaryButton}>
                    <Ionicons name="chatbubble-outline" size={19} color="#17123B" />
                    <Text style={styles.secondaryButtonText}>Volver al chat</Text>
                  </View>
                </PressableScale>
              </>
            )}
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function InfoRow({
  icon,
  label,
  value,
  color,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.rowIconWrap}>
        <Ionicons name={icon} size={18} color={color} />
      </View>

      <View style={styles.rowTextBlock}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowValue}>{value}</Text>
      </View>
    </View>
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

function PressableScale({
  children,
  onPress,
  style,
}: {
  children: React.ReactNode;
  onPress?: () => void;
  style?: object;
}) {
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
    backgroundColor: "#F7F2FA",
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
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
    padding: 22,
    alignItems: "center",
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
  heroIconWrap: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "rgba(255,255,255,0.22)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 27,
    lineHeight: 33,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 8,
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    lineHeight: 21,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 16,
  },
  statusPill: {
    height: 32,
    borderRadius: 999,
    paddingHorizontal: 13,
    backgroundColor: "rgba(255,255,255,0.22)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
  },
  statusPillText: {
    color: "#FFFFFF",
    fontSize: 12,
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
  infoHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  infoIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  infoLabel: {
    color: "#7B7694",
    fontSize: 11,
    fontWeight: "900",
    marginBottom: 2,
  },
  infoTitle: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  rowIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 13,
    backgroundColor: "#F8EAF8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  rowTextBlock: {
    flex: 1,
  },
  rowLabel: {
    color: "#7B7694",
    fontSize: 10.5,
    fontWeight: "900",
    marginBottom: 2,
  },
  rowValue: {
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
  glowWrapper: {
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
  timerCard: {
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 18,
    alignItems: "center",
    marginBottom: 14,
  },
  timerLabel: {
    color: "#7B7694",
    fontSize: 12,
    fontWeight: "900",
    marginBottom: 6,
  },
  timerValue: {
    color: "#A855F7",
    fontSize: 34,
    fontWeight: "900",
    marginBottom: 4,
  },
  timerNote: {
    color: "#8B86A2",
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
  },
  secondaryButton: {
    height: 52,
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  secondaryButtonText: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "900",
  },
});