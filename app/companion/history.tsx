import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";

type ServiceStatus = "Completada" | "Pendiente" | "Cancelada";

type ServiceItem = {
  id: string;
  client: string;
  activity: string;
  date: string;
  location: string;
  amount: string;
  duration: string;
  rating?: string;
  status: ServiceStatus;
  image: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const services: ServiceItem[] = [
  {
    id: "1",
    client: "Daniel R.",
    activity: "Cena gourmet",
    date: "Hoy · 20:00",
    location: "San Isidro",
    amount: "S/ 280",
    duration: "3h",
    rating: "5.0",
    status: "Completada",
    icon: "wine-outline",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=90",
  },
  {
    id: "2",
    client: "Luis G.",
    activity: "Evento corporativo",
    date: "Ayer · 19:00",
    location: "San Isidro",
    amount: "S/ 480",
    duration: "4h",
    rating: "4.9",
    status: "Completada",
    icon: "business-outline",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=90",
  },
  {
    id: "3",
    client: "Mateo L.",
    activity: "Café y caminata",
    date: "Pendiente · Mañana",
    location: "Miraflores",
    amount: "S/ 140",
    duration: "2h",
    status: "Pendiente",
    icon: "cafe-outline",
    image:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&q=90",
  },
  {
    id: "4",
    client: "Sergio P.",
    activity: "Drinks rooftop",
    date: "20 Abr · 22:00",
    location: "Miraflores",
    amount: "S/ 220",
    duration: "2h",
    status: "Cancelada",
    icon: "wine-outline",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=90",
  },
];

const filters = ["Todos", "Completadas", "Pendientes", "Canceladas"];

export default function CompanionHistoryScreen() {
  const insets = useSafeAreaInsets();

  const [activeFilter, setActiveFilter] = useState("Todos");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;
  const heroScale = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 460,
        useNativeDriver: true,
      }),
      Animated.spring(translateAnim, {
        toValue: 0,
        friction: 7,
        tension: 75,
        useNativeDriver: true,
      }),
      Animated.spring(heroScale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim, heroScale]);

  const filteredServices = services.filter((item) => {
    if (activeFilter === "Todos") return true;
    if (activeFilter === "Completadas") return item.status === "Completada";
    if (activeFilter === "Pendientes") return item.status === "Pendiente";
    if (activeFilter === "Canceladas") return item.status === "Cancelada";
    return true;
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <LinearGradient
        colors={["#EEF1FF", "#F9F2FF", "#F8CFE1"]}
        locations={[0, 0.45, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingTop: insets.top + 16,
              paddingBottom: insets.bottom + 34,
            },
          ]}
        >
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: translateAnim }],
            }}
          >
            <View style={styles.header}>
              <PressableScale onPress={() => router.back()}>
                <View style={styles.backButton}>
                  <Ionicons name="chevron-back" size={24} color="#17123B" />
                </View>
              </PressableScale>

              <Text style={styles.headerTitle}>Historial de servicios</Text>

              <PressableScale onPress={() => {}}>
                <View style={styles.headerAction}>
                  <Ionicons name="download-outline" size={21} color="#17123B" />
                </View>
              </PressableScale>
            </View>

            <Animated.View style={{ transform: [{ scale: heroScale }] }}>
              <LinearGradient
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.heroCard}
              >
                <View>
                  <Text style={styles.heroLabel}>RESUMEN DEL MES</Text>
                  <Text style={styles.heroAmount}>S/ 7,820</Text>
                  <Text style={styles.heroSubtitle}>
                    28 servicios completados · Rating promedio 4.9
                  </Text>
                </View>

                <View style={styles.heroIcon}>
                  <Ionicons name="time-outline" size={30} color="#FFFFFF" />
                </View>
              </LinearGradient>
            </Animated.View>

            <View style={styles.summaryRow}>
              <SummaryCard label="Servicios" value="28" icon="calendar-outline" />
              <SummaryCard label="Completados" value="26" icon="checkmark-circle-outline" />
              <SummaryCard label="Rating" value="4.9" icon="star-outline" />
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filtersRow}
            >
              {filters.map((filter) => {
                const isActive = activeFilter === filter;

                return (
                  <PressableScale
                    key={filter}
                    onPress={() => setActiveFilter(filter)}
                  >
                    {isActive ? (
                      <LinearGradient
                        colors={["#6E7DFF", "#E85CA8"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.filterActive}
                      >
                        <Text style={styles.filterActiveText}>{filter}</Text>
                      </LinearGradient>
                    ) : (
                      <View style={styles.filterInactive}>
                        <Text style={styles.filterInactiveText}>{filter}</Text>
                      </View>
                    )}
                  </PressableScale>
                );
              })}
            </ScrollView>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Servicios recientes</Text>
              <Text style={styles.sectionAction}>{filteredServices.length} registros</Text>
            </View>

            <View style={styles.servicesList}>
              {filteredServices.map((item, index) => (
                <ServiceCard key={item.id} item={item} delay={index * 90} />
              ))}
            </View>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function SummaryCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
}) {
  return (
    <View style={styles.summaryCard}>
      <View style={styles.summaryIcon}>
        <Ionicons name={icon} size={19} color="#6E7DFF" />
      </View>

      <Text style={styles.summaryValue}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

function ServiceCard({
  item,
  delay,
}: {
  item: ServiceItem;
  delay: number;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(18)).current;
  const scale = useRef(new Animated.Value(0.97)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 330,
          useNativeDriver: true,
        }),
        Animated.spring(translate, {
          toValue: 0,
          friction: 7,
          tension: 75,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }),
      ]).start();
    }, delay);

    return () => clearTimeout(timer);
  }, [delay, opacity, translate, scale]);

  const isCompleted = item.status === "Completada";
  const isPending = item.status === "Pendiente";
  const isCanceled = item.status === "Cancelada";

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY: translate }, { scale }],
      }}
    >
      <PressableScale onPress={() => {}}>
        <View style={styles.serviceCard}>
          <View style={styles.serviceTop}>
            <View style={styles.avatarBox}>
              <Image source={{ uri: item.image }} style={styles.avatar} />

              <View
                style={[
                  styles.statusDot,
                  isCompleted && styles.statusDotCompleted,
                  isPending && styles.statusDotPending,
                  isCanceled && styles.statusDotCanceled,
                ]}
              />
            </View>

            <View style={styles.serviceInfo}>
              <Text style={styles.clientName}>{item.client}</Text>

              <View style={styles.activityRow}>
                <Ionicons name={item.icon} size={14} color="#6E7DFF" />
                <Text style={styles.activityText}>{item.activity}</Text>
              </View>

              <Text style={styles.serviceMeta}>
                {item.date} · {item.location} · {item.duration}
              </Text>
            </View>

            <View style={styles.amountBox}>
              <Text style={styles.amountText}>{item.amount}</Text>

              {item.rating ? (
                <View style={styles.ratingPill}>
                  <Ionicons name="star" size={11} color="#F59E0B" />
                  <Text style={styles.ratingText}>{item.rating}</Text>
                </View>
              ) : null}
            </View>
          </View>

          <View style={styles.serviceBottom}>
            <View
              style={[
                styles.statusBadge,
                isCompleted && styles.completedBadge,
                isPending && styles.pendingBadge,
                isCanceled && styles.canceledBadge,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  isCompleted && styles.completedText,
                  isPending && styles.pendingText,
                  isCanceled && styles.canceledText,
                ]}
              >
                {item.status}
              </Text>
            </View>

            <View style={styles.actionsRow}>
              <PressableScale onPress={() => {}}>
                <View style={styles.secondaryButton}>
                  <Text style={styles.secondaryButtonText}>Detalle</Text>
                </View>
              </PressableScale>

              {isCompleted ? (
                <PressableScale onPress={() => {}}>
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.primaryButton}
                  >
                    <Text style={styles.primaryButtonText}>Repetir</Text>
                  </LinearGradient>
                </PressableScale>
              ) : null}
            </View>
          </View>
        </View>
      </PressableScale>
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
    backgroundColor: "#F8F4FF",
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 18,
  },
  header: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.82)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
  },
  headerAction: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.82)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroCard: {
    minHeight: 138,
    borderRadius: 32,
    padding: 20,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#C56BE7",
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 7,
  },
  heroLabel: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  heroAmount: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "900",
    marginTop: 4,
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.86)",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 4,
    maxWidth: 230,
  },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  summaryRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    height: 88,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    alignItems: "center",
    justifyContent: "center",
  },
  summaryIcon: {
    width: 32,
    height: 32,
    borderRadius: 13,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 5,
  },
  summaryValue: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "900",
  },
  summaryLabel: {
    color: "#6F6D91",
    fontSize: 9.5,
    fontWeight: "800",
    marginTop: 2,
  },
  filtersRow: {
    gap: 8,
    paddingBottom: 16,
  },
  filterActive: {
    height: 34,
    paddingHorizontal: 17,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  filterActiveText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  filterInactive: {
    height: 34,
    paddingHorizontal: 17,
    borderRadius: 17,
    backgroundColor: "rgba(255,255,255,0.86)",
    alignItems: "center",
    justifyContent: "center",
  },
  filterInactiveText: {
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "900",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 11,
  },
  sectionTitle: {
    color: "#17123B",
    fontSize: 19,
    fontWeight: "900",
  },
  sectionAction: {
    color: "#C25CE7",
    fontSize: 12,
    fontWeight: "900",
  },
  servicesList: {
    gap: 12,
  },
  serviceCard: {
    minHeight: 126,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    padding: 14,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.07,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 3,
  },
  serviceTop: {
    flexDirection: "row",
    marginBottom: 13,
  },
  avatarBox: {
    marginRight: 12,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
  },
  statusDot: {
    position: "absolute",
    right: 0,
    bottom: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  statusDotCompleted: {
    backgroundColor: "#10B981",
  },
  statusDotPending: {
    backgroundColor: "#F59E0B",
  },
  statusDotCanceled: {
    backgroundColor: "#EF4444",
  },
  serviceInfo: {
    flex: 1,
  },
  clientName: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 4,
  },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 5,
  },
  activityText: {
    color: "#8B5CF6",
    fontSize: 13,
    fontWeight: "900",
  },
  serviceMeta: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "700",
    lineHeight: 16,
  },
  amountBox: {
    alignItems: "flex-end",
    marginLeft: 8,
  },
  amountText: {
    color: "#C25CE7",
    fontSize: 17,
    fontWeight: "900",
  },
  ratingPill: {
    marginTop: 6,
    height: 24,
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: "#FFF7DD",
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  ratingText: {
    color: "#D97706",
    fontSize: 10.5,
    fontWeight: "900",
  },
  serviceBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  statusBadge: {
    height: 28,
    paddingHorizontal: 11,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  completedBadge: {
    backgroundColor: "#DDF8EA",
  },
  pendingBadge: {
    backgroundColor: "#FEF3C7",
  },
  canceledBadge: {
    backgroundColor: "#FFE2E2",
  },
  statusText: {
    fontSize: 10.5,
    fontWeight: "900",
  },
  completedText: {
    color: "#10B981",
  },
  pendingText: {
    color: "#D97706",
  },
  canceledText: {
    color: "#EF4444",
  },
  actionsRow: {
    flexDirection: "row",
    gap: 8,
  },
  secondaryButton: {
    height: 34,
    paddingHorizontal: 13,
    borderRadius: 17,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    color: "#17123B",
    fontSize: 11,
    fontWeight: "900",
  },
  primaryButton: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },
});