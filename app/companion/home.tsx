import { useEffect, useRef, useState } from "react";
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
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const opportunities = [
  {
    id: "1",
    title: "Evento corporativo",
    location: "San Isidro · 3.3 km",
    price: "S/ 480",
    time: "4h",
    icon: "sparkles-outline",
  },
  {
    id: "2",
    title: "Concierto",
    location: "San Isidro · 4.2 km",
    price: "S/ 360",
    time: "4h",
    icon: "musical-notes-outline",
  },
];

export default function CompanionHomeScreen() {
  const insets = useSafeAreaInsets();

  const [availabilityStatus, setAvailabilityStatus] = useState<
    "now" | "later" | "paused"
  >("now");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(28)).current;
  const heroScale = useRef(new Animated.Value(0.96)).current;
  const bottomTranslate = useRef(new Animated.Value(28)).current;

  useEffect(() => {
    Animated.sequence([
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
      ]),
      Animated.parallel([
        Animated.spring(heroScale, {
          toValue: 1,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }),
        Animated.spring(bottomTranslate, {
          toValue: 0,
          friction: 7,
          tension: 70,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [fadeAnim, translateAnim, heroScale, bottomTranslate]);

  const statusConfig = {
    now: {
      title: "Disponible ahora",
      subtitle: "Recibiendo solicitudes en tiempo real",
      dotColor: "#10B981",
    },
    later: {
      title: "Disponible más tarde",
      subtitle: "Aparecerás como disponible desde las 18:00",
      dotColor: "#FACC15",
    },
    paused: {
      title: "No disponible",
      subtitle: "Modo silencio · no recibirás solicitudes",
      dotColor: "#B8B3CC",
    },
  };

  const currentStatus = statusConfig[availabilityStatus];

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
          contentContainerStyle={{
            ...styles.scrollContent,
            paddingBottom: insets.bottom + 128,
          }}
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
            <View style={styles.header}>
              <View style={styles.headerLeft}>
                <Image
                  source={require("../../assets/images/kdate-logo.png")}
                  style={styles.logo}
                  resizeMode="cover"
                />

                <View>
                  <Text style={styles.modeText}>MODO ACOMPAÑAR</Text>
                  <Text style={styles.greeting}>Hola, Valentina ✨</Text>
                </View>
              </View>

              <View style={styles.headerActions}>
                <PressableScale onPress={() => router.push("/mode")}>
                  <View style={styles.circleButton}>
                    <Ionicons
                      name="swap-horizontal-outline"
                      size={21}
                      color="#17123B"
                    />
                  </View>
                </PressableScale>

                <PressableScale
                  onPress={() => router.push("/companion/notifications")}
                >
                  <View style={styles.circleButton}>
                    <View style={styles.notificationDot} />
                    <Ionicons
                      name="notifications-outline"
                      size={21}
                      color="#17123B"
                    />
                  </View>
                </PressableScale>
              </View>
            </View>

            <Animated.View style={{ transform: [{ scale: heroScale }] }}>
              <LinearGradient
                colors={["#686FF3", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.statusCard}
              >
                <View style={styles.statusTop}>
                  <View style={{ flex: 1 }}>
                    <View style={styles.statusBadge}>
                      <View
                        style={[
                          styles.statusDynamicDot,
                          { backgroundColor: currentStatus.dotColor },
                        ]}
                      />
                      <Text style={styles.statusBadgeText}>ESTADO</Text>
                    </View>

                    <Text style={styles.statusTitle}>
                      {currentStatus.title}
                    </Text>

                    <Text style={styles.statusSubtitle}>
                      {currentStatus.subtitle}
                    </Text>
                  </View>

                  <View style={styles.todayBox}>
                    <Text style={styles.todayText}>HOY</Text>
                    <Text style={styles.todayAmount}>S/ 480</Text>
                  </View>
                </View>

                <View style={styles.availabilitySwitch}>
                  <PressableScale
                    onPress={() => setAvailabilityStatus("now")}
                    style={styles.switchPressable}
                  >
                    <View
                      style={[
                        styles.switchOptionBase,
                        availabilityStatus === "now" && styles.switchActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.switchText,
                          availabilityStatus === "now" &&
                            styles.switchActiveText,
                        ]}
                      >
                        Ahora
                      </Text>
                    </View>
                  </PressableScale>

                  <PressableScale
                    onPress={() => setAvailabilityStatus("later")}
                    style={styles.switchPressable}
                  >
                    <View
                      style={[
                        styles.switchOptionBase,
                        availabilityStatus === "later" && styles.switchActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.switchText,
                          availabilityStatus === "later" &&
                            styles.switchActiveText,
                        ]}
                      >
                        Más tarde
                      </Text>
                    </View>
                  </PressableScale>

                  <PressableScale
                    onPress={() => setAvailabilityStatus("paused")}
                    style={styles.switchPressable}
                  >
                    <View
                      style={[
                        styles.switchOptionBase,
                        availabilityStatus === "paused" && styles.switchActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.switchText,
                          availabilityStatus === "paused" &&
                            styles.switchActiveText,
                        ]}
                      >
                        Pausar
                      </Text>
                    </View>
                  </PressableScale>
                </View>
              </LinearGradient>
            </Animated.View>

            <View style={styles.metricsRow}>
              <PressableScale
                onPress={() => router.push("/companion/earnings")}
                style={styles.metricPressable}
              >
                <MetricCard active label="HOY" value="S/ 480" />
              </PressableScale>

              <PressableScale
                onPress={() => router.push("/companion/earnings")}
                style={styles.metricPressable}
              >
                <MetricCard label="SEMANA" value="S/ 2.3k" />
              </PressableScale>

              <PressableScale
                onPress={() => router.push("/companion/history")}
                style={styles.metricPressable}
              >
                <MetricCard label="CITAS" value="142" />
              </PressableScale>
            </View>

            <PressableScale
              onPress={() => router.push("/companion/reputation")}
            >
              <View style={styles.levelCard}>
                <LinearGradient
                  colors={["#FCE7F3", "#EEF1FF"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.levelIcon}
                >
                  <Ionicons name="diamond-outline" size={25} color="#E85CA8" />
                </LinearGradient>

                <View style={styles.levelInfo}>
                  <View style={styles.levelTopRow}>
                    <Text style={styles.levelTitle}>Nivel Premium</Text>

                    <View style={styles.verifiedPill}>
                      <Ionicons
                        name="shield-checkmark-outline"
                        size={11}
                        color="#10B981"
                      />
                      <Text style={styles.verifiedText}>Verificada</Text>
                    </View>
                  </View>

                  <Text style={styles.levelMeta}>
                    ⭐ 4.9 · 142 citas · 92% aceptación
                  </Text>

                  <View style={styles.progressTrack}>
                    <LinearGradient
                      colors={["#6E7DFF", "#E85CA8"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.progressFill}
                    />
                  </View>
                </View>

                <Ionicons
                  name="chevron-forward-outline"
                  size={22}
                  color="#6F6D91"
                />
              </View>
            </PressableScale>

            <View style={styles.quickActionsRow}>
              <QuickAction
                title="Agenda"
                icon="calendar-outline"
                onPress={() => router.push("/companion/availability")}
              />

              <QuickAction
                title="Preferencias"
                icon="options-outline"
                onPress={() => router.push("/companion/preferences")}
              />

              <QuickAction
                title="Ganancias"
                icon="wallet-outline"
                onPress={() => router.push("/companion/earnings")}
              />
            </View>

            <Animated.View
              style={{ transform: [{ translateY: bottomTranslate }] }}
            >
              <View style={styles.nextCard}>
                <LinearGradient
                  colors={["#EEF1FF", "#FCE7F3"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.nextIcon}
                >
                  <Ionicons name="calendar-outline" size={22} color="#6E7DFF" />
                </LinearGradient>

                <View style={styles.nextInfo}>
                  <Text style={styles.nextLabel}>PRÓXIMO</Text>
                  <Text style={styles.nextTitle}>Cena · Daniel R.</Text>
                  <Text style={styles.nextMeta}>Hoy · 20:00–23:00</Text>
                </View>

                <PressableScale onPress={() => router.push("/companion/chat")}>
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.chatButton}
                  >
                    <Text style={styles.chatButtonText}>Chat</Text>
                  </LinearGradient>
                </PressableScale>
              </View>
            </Animated.View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Destacadas para ti</Text>
              <Text style={styles.sectionCount}>4 oportunidades</Text>
            </View>

            <View style={styles.opportunityRow}>
              {opportunities.map((item, index) => (
                <OpportunityCard
                  key={item.id}
                  item={item}
                  delay={index * 110}
                />
              ))}
            </View>
          </Animated.View>
        </ScrollView>

        <BottomNav />
      </LinearGradient>
    </SafeAreaView>
  );
}

function MetricCard({
  label,
  value,
  active,
}: {
  label: string;
  value: string;
  active?: boolean;
}) {
  if (active) {
    return (
      <LinearGradient
        colors={["#8B5CF6", "#E85CA8"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.metricCardActive}
      >
        <Text style={styles.metricLabelActive}>{label}</Text>
        <Text style={styles.metricValueActive}>{value}</Text>
      </LinearGradient>
    );
  }

  return (
    <View style={styles.metricCard}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}

function QuickAction({
  title,
  icon,
  onPress,
}: {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}) {
  return (
    <PressableScale onPress={onPress} style={styles.quickActionWrapper}>
      <View style={styles.quickActionCard}>
        <View style={styles.quickActionIcon}>
          <Ionicons name={icon} size={23} color="#6E7DFF" />
        </View>

        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          style={styles.quickActionText}
        >
          {title}
        </Text>
      </View>
    </PressableScale>
  );
}

function OpportunityCard({
  item,
  delay,
}: {
  item: {
    id: string;
    title: string;
    location: string;
    price: string;
    time: string;
    icon: string;
  };
  delay: number;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(18)).current;
  const scale = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 360,
          useNativeDriver: true,
        }),
        Animated.spring(translate, {
          toValue: 0,
          friction: 7,
          tension: 70,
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

  return (
    <Animated.View
      style={{
        flex: 1,
        opacity,
        transform: [{ translateY: translate }, { scale }],
      }}
    >
      <PressableScale onPress={() => router.push("/companion/requests")}>
        <View style={styles.opportunityCard}>
          <View style={styles.opportunityIcon}>
            <Ionicons
              name={item.icon as keyof typeof Ionicons.glyphMap}
              size={22}
              color="#8B5CF6"
            />
          </View>

          <Text style={styles.opportunityTitle}>{item.title}</Text>
          <Text style={styles.opportunityLocation}>{item.location}</Text>

          <View style={styles.opportunityBottom}>
            <Text style={styles.opportunityPrice}>{item.price}</Text>
            <Text style={styles.opportunityTime}>{item.time}</Text>
          </View>
        </View>
      </PressableScale>
    </Animated.View>
  );
}

function BottomNav() {
  const insets = useSafeAreaInsets();

  const items = [
    { label: "Inicio", icon: "home-outline", route: "/companion/home" },
    {
      label: "Solicitudes",
      icon: "clipboard-outline",
      route: "/companion/requests",
    },
    { label: "Chat", icon: "chatbubble-outline", route: "/companion/chat" },
    {
      label: "Avisos",
      icon: "notifications-outline",
      route: "/companion/notifications",
    },
    { label: "Perfil", icon: "person-outline", route: "/companion/profile" },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const scaleAnim = useRef(items.map(() => new Animated.Value(1))).current;
  const opacityAnim = useRef(items.map(() => new Animated.Value(1))).current;

  const handlePress = (index: number, route: string) => {
    Animated.parallel([
      Animated.spring(scaleAnim[index], {
        toValue: 1.1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim[index], {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();

    items.forEach((_, i) => {
      if (i !== index) {
        Animated.parallel([
          Animated.spring(scaleAnim[i], {
            toValue: 1,
            friction: 6,
            tension: 80,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim[i], {
            toValue: 0.7,
            duration: 200,
            useNativeDriver: true,
          }),
        ]).start();
      }
    });

    setActiveIndex(index);
    router.push(route);
  };

  return (
    <View
      style={[styles.bottomNavWrapper, { paddingBottom: insets.bottom + 2 }]}
    >
      <View style={styles.bottomNav}>
        {items.map((item, index) => {
          const isActive = index === activeIndex;

          return (
            <PressableScale
              key={item.label}
              onPress={() => handlePress(index, item.route)}
              style={styles.navItem}
            >
              <Animated.View
                style={{
                  transform: [{ scale: scaleAnim[index] }],
                  opacity: opacityAnim[index],
                }}
              >
                {isActive ? (
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.navItemActive}
                  >
                    <Ionicons
                      name={item.icon as keyof typeof Ionicons.glyphMap}
                      size={22}
                      color="#FFFFFF"
                    />
                    <Text style={styles.navTextActive}>{item.label}</Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.navItemInactive}>
                    <Ionicons
                      name={item.icon as keyof typeof Ionicons.glyphMap}
                      size={21}
                      color="#5F5B7C"
                    />
                    <Text style={styles.navText}>{item.label}</Text>
                  </View>
                )}
              </Animated.View>
            </PressableScale>
          );
        })}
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
    backgroundColor: "#F8F4FF",
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 110,
  },
  container: {
    width: "100%",
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logo: {
    width: 34,
    height: 34,
    borderRadius: 9,
  },
  modeText: {
    color: "#6F6D91",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  greeting: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
  },
  headerActions: {
    flexDirection: "row",
    gap: 10,
  },
  circleButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.75)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(230,230,240,0.9)",
  },
  notificationDot: {
    position: "absolute",
    top: 9,
    right: 10,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#F25EA0",
    zIndex: 10,
  },
  statusCard: {
    width: "100%",
    minHeight: 154,
    borderRadius: 30,
    padding: 18,
    marginBottom: 12,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.18,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 6,
  },
  statusTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  statusDynamicDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },
  statusBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  statusTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    lineHeight: 28,
    fontWeight: "900",
  },
  statusSubtitle: {
    color: "rgba(255,255,255,0.92)",
    fontSize: 12.5,
    fontWeight: "700",
    marginTop: 4,
  },
  todayBox: {
    alignItems: "flex-end",
    justifyContent: "center",
  },
  todayText: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 10,
    fontWeight: "900",
  },
  todayAmount: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
    marginTop: 4,
  },
  availabilitySwitch: {
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.18)",
    flexDirection: "row",
    alignItems: "center",
    padding: 5,
    marginTop: 18,
  },
  switchPressable: {
    flex: 1,
  },
  switchOptionBase: {
    height: 38,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  switchActive: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#17123B",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 3,
  },
  switchText: {
    color: "rgba(255,255,255,0.88)",
    fontSize: 12,
    fontWeight: "900",
  },
  switchActiveText: {
    color: "#6E7DFF",
  },
  metricsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  metricPressable: {
    flex: 1,
  },
  metricCardActive: {
    width: "100%",
    height: 64,
    borderRadius: 24,
    paddingHorizontal: 12,
    justifyContent: "center",
  },
  metricCard: {
    width: "100%",
    height: 64,
    borderRadius: 24,
    paddingHorizontal: 12,
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
  },
  metricLabelActive: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 9,
    fontWeight: "900",
  },
  metricValueActive: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
    marginTop: 3,
  },
  metricLabel: {
    color: "#6F6D91",
    fontSize: 9,
    fontWeight: "900",
  },
  metricValue: {
    color: "#8B5CF6",
    fontSize: 16,
    fontWeight: "900",
    marginTop: 3,
  },
  levelCard: {
    minHeight: 78,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  levelIcon: {
    width: 56,
    height: 56,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  levelInfo: {
    flex: 1,
  },
  levelTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  levelTitle: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "900",
  },
  verifiedPill: {
    height: 22,
    paddingHorizontal: 8,
    borderRadius: 11,
    backgroundColor: "#DDF8EA",
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  verifiedText: {
    color: "#10B981",
    fontSize: 9,
    fontWeight: "900",
  },
  levelMeta: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "700",
    marginBottom: 8,
  },
  progressTrack: {
    height: 5,
    borderRadius: 999,
    backgroundColor: "#EEEAF6",
    overflow: "hidden",
  },
  progressFill: {
    width: "92%",
    height: "100%",
    borderRadius: 999,
  },
  quickActionsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  quickActionWrapper: {
    flex: 1,
  },
  quickActionCard: {
    height: 86,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
    paddingVertical: 10,
  },
  quickActionIcon: {
    width: 38,
    height: 38,
    borderRadius: 16,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 7,
  },
  quickActionText: {
    color: "#17123B",
    fontSize: 12,
    fontWeight: "900",
    textAlign: "center",
    maxWidth: "100%",
  },
  nextCard: {
    minHeight: 78,
    borderRadius: 27,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },
  nextIcon: {
    width: 48,
    height: 48,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  nextInfo: {
    flex: 1,
  },
  nextLabel: {
    color: "#7B7694",
    fontSize: 10,
    fontWeight: "900",
  },
  nextTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
    marginTop: 2,
  },
  nextMeta: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "700",
    marginTop: 2,
  },
  chatButton: {
    height: 36,
    paddingHorizontal: 15,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  chatButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: {
    color: "#17123B",
    fontSize: 20,
    fontWeight: "900",
  },
  sectionCount: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "800",
  },
  opportunityRow: {
    flexDirection: "row",
    gap: 12,
  },
  opportunityCard: {
    minHeight: 126,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
  },
  opportunityIcon: {
    width: 32,
    height: 32,
    borderRadius: 13,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  opportunityTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  opportunityLocation: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 3,
  },
  opportunityBottom: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  opportunityPrice: {
    color: "#C25CE7",
    fontSize: 17,
    fontWeight: "900",
  },
  opportunityTime: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "700",
  },
  bottomNavWrapper: {
    position: "absolute",
    left: 18,
    right: 18,
    bottom: 18,
  },
  bottomNav: {
    height: 66,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 8,
  },
  navItem: {
    flex: 1,
  },
  navItemActive: {
    height: 52,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  navItemInactive: {
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  navTextActive: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
    marginTop: 2,
  },
  navText: {
    color: "#5F5B7C",
    fontSize: 10,
    fontWeight: "700",
    marginTop: 2,
  },
});
