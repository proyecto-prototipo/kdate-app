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

export default function CreateRequestScreen() {
  const insets = useSafeAreaInsets();

  const { booking, increaseBudget } = useBooking();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(28)).current;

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
    ]).start();
  }, [fadeAnim, translateAnim]);

  function handleSummary() {
    router.push("/invite/summary");
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["left", "right", "bottom"]}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <LinearGradient
        colors={["#EEF1FF", "#F9F4FF", "#F8D4E3"]}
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

              <Text style={styles.topTitle}>Nueva cita</Text>

              <View style={styles.topPlaceholder} />
            </View>

            <Text style={styles.title}>Diseña tu encuentro</Text>
            <Text style={styles.subtitle}>
              Define los detalles. Recibirás ofertas en minutos.
            </Text>

            <View style={styles.fieldsContainer}>
              <AnimatedFieldCard
                icon="sparkles-outline"
                iconColors={["#FFE5E9", "#FFF0D7"]}
                iconColor="#F59E0B"
                label="ACTIVIDAD"
                value={booking.activity?.title ?? "Elegir actividad"}
                onPress={() => router.push("/invite/activity")}
              />

              <AnimatedFieldCard
                icon="location-outline"
                iconColors={["#EDE9FF", "#F5ECFF"]}
                iconColor="#7C3AED"
                label="UBICACIÓN"
                value={booking.location}
                onPress={() => router.push("/invite/location")}
              />

              <AnimatedFieldCard
                icon="calendar-outline"
                iconColors={["#F5E8FF", "#FFE8F6"]}
                iconColor="#C026D3"
                label="FECHA Y HORA"
                value={booking.dateTime}
                onPress={() => router.push("/invite/date-time")}
              />

              <AnimatedFieldCard
                icon="time-outline"
                iconColors={["#FFEAF1", "#FFF1F7"]}
                iconColor="#F43F5E"
                label="DURACIÓN"
                value={booking.duration}
                onPress={() => router.push("/invite/duration")}
              />

              <PressableScale onPress={() => increaseBudget(20)}>
                <View style={styles.fieldCard}>
                  <View style={styles.fieldLeft}>
                    <LinearGradient
                      colors={["#E9FFF0", "#F2FFF6"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.fieldIconWrap}
                    >
                      <Ionicons
                        name="wallet-outline"
                        size={22}
                        color="#22C55E"
                      />
                    </LinearGradient>

                    <View>
                      <Text style={styles.fieldLabel}>PRESUPUESTO</Text>
                      <Text style={styles.fieldValue}>S/ {booking.budget}</Text>
                    </View>
                  </View>

                  <View style={styles.fieldRight}>
                    <Text style={styles.helperText}>Toca para sumar</Text>
                  </View>
                </View>
              </PressableScale>
            </View>

            <View style={styles.summaryCard}>
              <View style={styles.summaryHeader}>
                <LinearGradient
                  colors={["#F2F2FF", "#FFF1FB"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.summaryIconWrap}
                >
                  <Ionicons name="document-text-outline" size={20} color="#A855F7" />
                </LinearGradient>

                <View style={{ flex: 1 }}>
                  <Text style={styles.summaryTitle}>Solicitud casi lista</Text>
                  <Text style={styles.summarySubtitle}>
                    Revisa el resumen antes de publicarla.
                  </Text>
                </View>
              </View>

              <View style={styles.totalRow}>
                <View>
                  <Text style={styles.totalLabel}>Presupuesto base</Text>
                  <Text style={styles.totalValue}>S/{booking.budget}</Text>
                </View>

                <Text style={styles.totalNote}>
                  El acompañante puede{"\n"}enviar una oferta.
                </Text>
              </View>

              <GradientButton title="Ver resumen" onPress={handleSummary} />
            </View>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function AnimatedFieldCard({
  icon,
  iconColors,
  iconColor,
  label,
  value,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  iconColors: readonly [string, string];
  iconColor: string;
  label: string;
  value: string;
  onPress: () => void;
}) {
  return (
    <PressableScale onPress={onPress}>
      <View style={styles.fieldCard}>
        <View style={styles.fieldLeft}>
          <LinearGradient
            colors={iconColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.fieldIconWrap}
          >
            <Ionicons name={icon} size={22} color={iconColor} />
          </LinearGradient>

          <View>
            <Text style={styles.fieldLabel}>{label}</Text>
            <Text style={styles.fieldValue}>{value}</Text>
          </View>
        </View>

        <Ionicons name="chevron-forward" size={20} color="#7B7694" />
      </View>
    </PressableScale>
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
          style={styles.summaryButton}
        >
          <Text style={styles.summaryButtonText}>{title}</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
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
      toValue: 0.98,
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
    fontWeight: "800",
  },
  topPlaceholder: {
    width: 42,
    height: 42,
  },
  title: {
    fontSize: 29,
    lineHeight: 35,
    color: "#17123B",
    fontWeight: "900",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: "#6F6D91",
    fontWeight: "500",
    marginBottom: 18,
  },
  fieldsContainer: {
    gap: 10,
    marginBottom: 14,
  },
  fieldCard: {
    minHeight: 64,
    backgroundColor: "rgba(255,255,255,0.93)",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  fieldLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  fieldRight: {
    alignItems: "flex-end",
    justifyContent: "center",
  },
  fieldIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  fieldLabel: {
    fontSize: 11,
    color: "#8B86A2",
    fontWeight: "900",
    marginBottom: 2,
  },
  fieldValue: {
    fontSize: 19,
    color: "#17123B",
    fontWeight: "800",
  },
  helperText: {
    fontSize: 11,
    color: "#8B86A2",
    fontWeight: "600",
  },
  summaryCard: {
    marginTop: 6,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  summaryIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  summaryTitle: {
    fontSize: 18,
    color: "#17123B",
    fontWeight: "900",
    marginBottom: 2,
  },
  summarySubtitle: {
    fontSize: 12,
    color: "#7B7694",
    fontWeight: "500",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 14,
  },
  totalLabel: {
    fontSize: 12,
    color: "#7B7694",
    fontWeight: "700",
    marginBottom: 2,
  },
  totalValue: {
    fontSize: 27,
    color: "#A855F7",
    fontWeight: "900",
  },
  totalNote: {
    fontSize: 11.5,
    lineHeight: 17,
    color: "#7B7694",
    textAlign: "right",
    fontWeight: "500",
  },
  summaryButton: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    shadowColor: "#D946EF",
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 5,
  },
  summaryButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "900",
  },
});