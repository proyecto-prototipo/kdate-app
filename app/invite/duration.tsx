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
import { useBooking } from "@/context/BookingContext";

const quickDurations = [1, 2, 3, 4];

function getInitialHours(duration: string) {
  const number = Number(duration.replace("horas", "").replace("hora", "").trim());

  if (Number.isNaN(number) || number < 1) {
    return 2;
  }

  return number;
}

function formatDuration(hours: number) {
  return hours === 1 ? "1 hora" : `${hours} horas`;
}

export default function DurationScreen() {
  const insets = useSafeAreaInsets();
  
  const { booking, setDuration } = useBooking();

  const [hours, setHours] = useState(getInitialHours(booking.duration));

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(28)).current;
  const cardScale = useRef(new Animated.Value(0.96)).current;
  const numberScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 480,
          useNativeDriver: true,
        }),
        Animated.timing(translateAnim, {
          toValue: 0,
          duration: 480,
          useNativeDriver: true,
        }),
      ]),
      Animated.spring(cardScale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim, cardScale]);

  function animateNumber() {
    numberScale.setValue(0.85);

    Animated.spring(numberScale, {
      toValue: 1,
      friction: 5,
      tension: 110,
      useNativeDriver: true,
    }).start();
  }

  function decreaseHours() {
    setHours((current) => {
      const next = Math.max(1, current - 1);
      return next;
    });

    animateNumber();
  }

  function increaseHours() {
    setHours((current) => {
      const next = Math.min(8, current + 1);
      return next;
    });

    animateNumber();
  }

  function selectQuickDuration(value: number) {
    setHours(value);
    animateNumber();
  }

  function handleConfirm() {
    setDuration(formatDuration(hours));
    router.back();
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

            <Text style={styles.topTitle}>Duración</Text>

            <View style={styles.topPlaceholder} />
          </View>

          <Text style={styles.title}>¿Cuánto tiempo?</Text>
          <Text style={styles.subtitle}>
            Podrás extender el tiempo durante la cita.
          </Text>

          <Animated.View style={{ transform: [{ scale: cardScale }] }}>
            <View style={styles.durationCard}>
              <View style={styles.counterRow}>
                <PressableScale onPress={decreaseHours}>
                  <View style={styles.minusButton}>
                    <Ionicons name="remove" size={24} color="#6F6D91" />
                  </View>
                </PressableScale>

                <View style={styles.numberBlock}>
                  <Animated.Text
                    style={[
                      styles.hoursNumber,
                      {
                        transform: [{ scale: numberScale }],
                      },
                    ]}
                  >
                    {hours}
                  </Animated.Text>
                  <Text style={styles.hoursLabel}>
                    {hours === 1 ? "hora" : "horas"}
                  </Text>
                </View>

                <PressableScale onPress={increaseHours}>
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.plusButton}
                  >
                    <Ionicons name="add" size={25} color="#FFFFFF" />
                  </LinearGradient>
                </PressableScale>
              </View>

              <View style={styles.quickRow}>
                {quickDurations.map((duration) => {
                  const active = hours === duration;

                  return (
                    <PressableScale
                      key={duration}
                      onPress={() => selectQuickDuration(duration)}
                      style={styles.quickItem}
                    >
                      {active ? (
                        <LinearGradient
                          colors={["#6E7DFF", "#E85CA8"]}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 0 }}
                          style={styles.quickChip}
                        >
                          <Text style={styles.quickTextActive}>
                            {duration}h
                          </Text>
                        </LinearGradient>
                      ) : (
                        <View style={styles.quickChipInactive}>
                          <Text style={styles.quickText}>{duration}h</Text>
                        </View>
                      )}
                    </PressableScale>
                  );
                })}
              </View>
            </View>
          </Animated.View>

          <View style={styles.infoCard}>
            <View style={styles.infoIcon}>
              <Ionicons name="time-outline" size={20} color="#C25CE7" />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.infoTitle}>Duración seleccionada</Text>
              <Text style={styles.infoDescription}>
                Tu cita durará {formatDuration(hours)}. Si ambas personas desean
                continuar, podrán extender el tiempo durante el encuentro.
              </Text>
            </View>
          </View>

          <View style={styles.bottomSpacer} />

          <GradientButton title="Confirmar duración" onPress={handleConfirm} />
        </Animated.View>
      </LinearGradient>
    </SafeAreaView>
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
          style={styles.confirmButton}
        >
          <Text style={styles.confirmButtonText}>{title}</Text>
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
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 20,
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
    marginBottom: 36,
  },
  durationCard: {
    width: "100%",
    minHeight: 188,
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    padding: 22,
    justifyContent: "center",
    shadowColor: "#A855F7",
    shadowOpacity: 0.07,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 3,
  },
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
    marginBottom: 28,
  },
  minusButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#F8EAF8",
    alignItems: "center",
    justifyContent: "center",
  },
  plusButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#D946EF",
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 4,
  },
  numberBlock: {
    minWidth: 82,
    alignItems: "center",
  },
  hoursNumber: {
    fontSize: 58,
    lineHeight: 62,
    color: "#C25CE7",
    fontWeight: "900",
  },
  hoursLabel: {
    color: "#6F6D91",
    fontSize: 13,
    fontWeight: "800",
    marginTop: 2,
  },
  quickRow: {
    flexDirection: "row",
    gap: 10,
  },
  quickItem: {
    flex: 1,
  },
  quickChip: {
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  quickChipInactive: {
    height: 34,
    borderRadius: 17,
    backgroundColor: "#F4F1F8",
    alignItems: "center",
    justifyContent: "center",
  },
  quickTextActive: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },
  quickText: {
    color: "#6F6D91",
    fontSize: 13,
    fontWeight: "900",
  },
  infoCard: {
    marginTop: 18,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.72)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    padding: 14,
    flexDirection: "row",
    gap: 12,
  },
  infoIcon: {
    width: 38,
    height: 38,
    borderRadius: 15,
    backgroundColor: "#F8EAF8",
    alignItems: "center",
    justifyContent: "center",
  },
  infoTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
    marginBottom: 4,
  },
  infoDescription: {
    color: "#6F6D91",
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: "500",
  },
  bottomSpacer: {
    flex: 1,
  },
  confirmButton: {
    height: 54,
    borderRadius: 27,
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
  confirmButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },
});