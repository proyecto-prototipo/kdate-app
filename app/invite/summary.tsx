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
import { useBooking } from "@/context/BookingContext";

function getDurationNumber(duration: string) {
  const number = Number(duration.replace("horas", "").replace("hora", "").trim());

  if (Number.isNaN(number)) {
    return 2;
  }

  return number;
}

export default function InviteSummaryScreen() {
  const insets = useSafeAreaInsets();

  const { booking } = useBooking();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(28)).current;
  const firstCardScale = useRef(new Animated.Value(0.96)).current;
  const secondCardScale = useRef(new Animated.Value(0.96)).current;

  const durationNumber = getDurationNumber(booking.duration);

  const activityTitle = booking.activity?.title ?? "Actividad pendiente";
  const locationTitle =
    booking.location && booking.location !== "Elegir lugar"
      ? booking.location
      : "Ubicación pendiente";

  const estimatedTotal = booking.budget;

  useEffect(() => {
    Animated.sequence([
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
      ]),
      Animated.stagger(120, [
        Animated.spring(firstCardScale, {
          toValue: 1,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }),
        Animated.spring(secondCardScale, {
          toValue: 1,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [fadeAnim, translateAnim, firstCardScale, secondCardScale]);

  function handlePublishRequest() {
    router.push("/invite/offers");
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

              <Text style={styles.topTitle}>Resumen</Text>

              <View style={styles.topPlaceholder} />
            </View>

            <Text style={styles.title}>Confirma tu solicitud</Text>
            <Text style={styles.subtitle}>
              Revisa los detalles antes de publicar.
            </Text>

            <Animated.View style={{ transform: [{ scale: firstCardScale }] }}>
              <View style={styles.detailsCard}>
                <SummaryRow
                  icon="sparkles-outline"
                  label="ACTIVIDAD"
                  value={activityTitle}
                  color="#F59E0B"
                />

                <SummaryRow
                  icon="location-outline"
                  label="LUGAR"
                  value={locationTitle}
                  color="#7C3AED"
                />

                <SummaryRow
                  icon="calendar-outline"
                  label="FECHA"
                  value={booking.dateTime}
                  color="#C026D3"
                />

                <SummaryRow
                  icon="time-outline"
                  label="DURACIÓN"
                  value={booking.duration}
                  color="#F43F5E"
                />
              </View>
            </Animated.View>

            <Animated.View style={{ transform: [{ scale: secondCardScale }] }}>
              <View style={styles.costCard}>
                <Text style={styles.costTitle}>DESGLOSE DE COSTOS</Text>

                <CostRow
                  label={`Tarifa de cita (${durationNumber}h)`}
                  value={`S/ ${booking.budget}`}
                />

                <View style={styles.divider} />

                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>Total estimado</Text>
                  <Text style={styles.totalValue}>S/ {estimatedTotal}</Text>
                </View>

                <Text style={styles.noteText}>
                  ⚠ El monto puede variar si el acompañante envía una contraoferta
                  o si decides extender el tiempo de la cita.
                </Text>
              </View>
            </Animated.View>

            <View style={styles.bottomSpacer} />

            <GradientButton
              title="Publicar solicitud"
              onPress={handlePublishRequest}
            />
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function SummaryRow({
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
    <View style={styles.summaryRow}>
      <View style={styles.summaryIconWrap}>
        <Ionicons name={icon} size={19} color={color} />
      </View>

      <View style={styles.summaryTextBlock}>
        <Text style={styles.summaryLabel}>{label}</Text>
        <Text style={styles.summaryValue}>{value}</Text>
      </View>
    </View>
  );
}

function CostRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.costRow}>
      <Text style={styles.costLabel}>{label}</Text>
      <Text style={styles.costValue}>{value}</Text>
    </View>
  );
}

function GradientButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  function pressIn() {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 28,
      bounciness: 4,
    }).start();
  }

  function pressOut() {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 28,
      bounciness: 6,
    }).start();
  }

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut}>
        <LinearGradient
          colors={["#5E73F2", "#E85CA8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.publishButton}
        >
          <Ionicons name="sparkles-outline" size={18} color="#FFFFFF" />
          <Text style={styles.publishButtonText}>{title}</Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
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
    backgroundColor: "rgba(255,255,255,0.72)",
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
  title: {
    fontSize: 25,
    lineHeight: 31,
    color: "#17123B",
    fontWeight: "900",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: "#6F6D91",
    fontWeight: "500",
    marginBottom: 18,
  },
  detailsCard: {
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 26,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    marginBottom: 12,
    shadowColor: "#A855F7",
    shadowOpacity: 0.07,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 3,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 13,
  },
  summaryIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 13,
    backgroundColor: "#F8EAF8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  summaryTextBlock: {
    flex: 1,
  },
  summaryLabel: {
    color: "#7B7694",
    fontSize: 10.5,
    fontWeight: "900",
    letterSpacing: 0.3,
    marginBottom: 2,
  },
  summaryValue: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  costCard: {
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 26,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    shadowColor: "#A855F7",
    shadowOpacity: 0.07,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 3,
  },
  costTitle: {
    color: "#7B7694",
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 0.3,
    marginBottom: 18,
  },
  costRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },
  costLabel: {
    color: "#6F6D91",
    fontSize: 13.5,
    fontWeight: "600",
  },
  costValue: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  divider: {
    height: 1,
    backgroundColor: "#E9E4F2",
    marginVertical: 4,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    marginBottom: 8,
  },
  totalLabel: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
  },
  totalValue: {
    color: "#C25CE7",
    fontSize: 17,
    fontWeight: "900",
  },
  noteText: {
    color: "#7B7694",
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
  },
  bottomSpacer: {
    height: 24,
  },
  publishButton: {
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    shadowColor: "#D946EF",
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 6,
  },
  publishButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "900",
  },
});