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
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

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

                <PressableScale onPress={() => router.push("/companion/notifications")}>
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
                  <View>
                    <View style={styles.statusBadge}>
                      <View style={styles.greenDot} />
                      <Text style={styles.statusBadgeText}>ESTADO</Text>
                    </View>

                    <Text style={styles.statusTitle}>Disponible ahora</Text>
                    <Text style={styles.statusSubtitle}>
                      Recibiendo solicitudes en tiempo real
                    </Text>
                  </View>

                  <View style={styles.todayBox}>
                    <Text style={styles.todayText}>HOY</Text>
                    <Text style={styles.todayAmount}>S/ 480</Text>
                  </View>
                </View>

                <View style={styles.availabilitySwitch}>
                  <View style={styles.switchActive}>
                    <Text style={styles.switchActiveText}>Ahora</Text>
                  </View>

                  <View style={styles.switchOption}>
                    <Text style={styles.switchText}>Más tarde</Text>
                  </View>

                  <View style={styles.switchOption}>
                    <Text style={styles.switchText}>Pausar</Text>
                  </View>
                </View>
              </LinearGradient>
            </Animated.View>

            <View style={styles.metricsRow}>
              <MetricCard active label="HOY" value="S/ 480" />
              <MetricCard label="SEMANA" value="S/ 2.3k" />
              <MetricCard label="CITAS" value="142" />
              <MetricCard label="PROM." value="S/ 245" />
            </View>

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

                <Text style={styles.levelMeta}>⭐ 4.9 · 142 citas · 92% aceptación</Text>

                <View style={styles.progressTrack}>
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.progressFill}
                  />
                </View>
              </View>

              <Ionicons name="chevron-forward-outline" size={20} color="#6F6D91" />
            </View>

            <View style={styles.quickRow}>
              <QuickAction
                icon="calendar-outline"
                title="Agenda"
                onPress={() => router.push("/companion/requests")}
              />
              <QuickAction
                icon="options-outline"
                title="Preferencias"
                onPress={() => {}}
              />
              <QuickAction
                icon="wallet-outline"
                title="Ganancias"
                onPress={() => {}}
              />
            </View>

            <Animated.View
              style={{ transform: [{ translateY: bottomTranslate }] }}
            >
              <View style={styles.nextCard}>
                <View style={styles.nextIcon}>
                  <Ionicons name="calendar-outline" size={22} color="#6E7DFF" />
                </View>

                <View style={styles.nextInfo}>
                  <Text style={styles.nextLabel}>PRÓXIMO</Text>
                  <Text style={styles.nextTitle}>Cena · Daniel R.</Text>
                  <Text style={styles.nextTime}>Hoy · 20:00 - 23:00</Text>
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

            <View style={styles.opportunityGrid}>
              {opportunities.map((item, index) => (
                <OpportunityCard key={item.id} item={item} delay={index * 120} />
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
  return (
    <View style={[styles.metricCard, active && styles.metricCardActive]}>
      <Text style={[styles.metricLabel, active && styles.metricLabelActive]}>
        {label}
      </Text>
      <Text style={[styles.metricValue, active && styles.metricValueActive]}>
        {value}
      </Text>
    </View>
  );
}

function QuickAction({
  icon,
  title,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  onPress: () => void;
}) {
  return (
    <PressableScale onPress={onPress} style={styles.quickItem}>
      <View style={styles.quickCard}>
        <View style={styles.quickIcon}>
          <Ionicons name={icon} size={21} color="#6E7DFF" />
        </View>
        <Text style={styles.quickTitle}>{title}</Text>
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
  const translate = useRef(new Animated.Value(22)).current;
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

  return (
    <Animated.View
      style={[
        styles.opportunityCardWrapper,
        {
          opacity,
          transform: [{ translateY: translate }, { scale }],
        },
      ]}
    >
      <PressableScale onPress={() => router.push("/companion/requests")}>
        <View style={styles.opportunityCard}>
          <Ionicons
            name={item.icon as keyof typeof Ionicons.glyphMap}
            size={25}
            color="#6E7DFF"
          />

          <View style={styles.opportunityContent}>
            <Text style={styles.opportunityTitle}>{item.title}</Text>
            <Text style={styles.opportunityLocation}>{item.location}</Text>
          </View>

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
    { label: "Solicitudes", icon: "clipboard-outline", route: "/companion/requests" },
    { label: "Chat", icon: "chatbubble-outline", route: "/companion/chat" },
    { label: "Avisos", icon: "notifications-outline", route: "/companion/notifications" },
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
    <View style={[styles.bottomNavWrapper, { paddingBottom: insets.bottom + 2 }]}>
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
    minHeight: 150,
    borderRadius: 30,
    padding: 18,
    marginBottom: 14,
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
    marginBottom: 18,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 5,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#10B981",
  },
  statusBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  statusTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "900",
  },
  statusSubtitle: {
    color: "rgba(255,255,255,0.86)",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 3,
  },
  todayBox: {
    alignItems: "flex-end",
    justifyContent: "center",
  },
  todayText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  todayAmount: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
  },
  availabilitySwitch: {
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.18)",
    flexDirection: "row",
    alignItems: "center",
    padding: 4,
  },
  switchActive: {
    flex: 1,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  switchActiveText: {
    color: "#6E7DFF",
    fontSize: 12,
    fontWeight: "900",
  },
  switchOption: {
    flex: 1,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  switchText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  metricsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
  },
  metricCard: {
    flex: 1,
    height: 58,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.88)",
    alignItems: "center",
    justifyContent: "center",
  },
  metricCardActive: {
    backgroundColor: "#D45FD8",
  },
  metricLabel: {
    color: "#6F6D91",
    fontSize: 10,
    fontWeight: "900",
  },
  metricLabelActive: {
    color: "#FFFFFF",
  },
  metricValue: {
    color: "#8B5CF6",
    fontSize: 15,
    fontWeight: "900",
    marginTop: 2,
  },
  metricValueActive: {
    color: "#FFFFFF",
  },
  levelCard: {
    minHeight: 78,
    borderRadius: 28,
    padding: 14,
    backgroundColor: "rgba(255,255,255,0.9)",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  levelIcon: {
    width: 52,
    height: 52,
    borderRadius: 22,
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
    marginBottom: 2,
  },
  levelTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  verifiedPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#DDF8EA",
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
    marginBottom: 7,
  },
  progressTrack: {
    height: 4,
    borderRadius: 999,
    backgroundColor: "#F4E8FF",
    overflow: "hidden",
  },
  progressFill: {
    width: "92%",
    height: 4,
    borderRadius: 999,
  },
  quickRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  quickItem: {
    flex: 1,
  },
  quickCard: {
    height: 58,
    borderRadius: 23,
    backgroundColor: "rgba(255,255,255,0.9)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  quickIcon: {
    width: 31,
    height: 31,
    borderRadius: 12,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  quickTitle: {
    color: "#17123B",
    fontSize: 12,
    fontWeight: "900",
  },
  nextCard: {
    minHeight: 74,
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  nextIcon: {
    width: 46,
    height: 46,
    borderRadius: 17,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  nextInfo: {
    flex: 1,
  },
  nextLabel: {
    color: "#8B86A2",
    fontSize: 10,
    fontWeight: "900",
  },
  nextTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
    marginTop: 2,
  },
  nextTime: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "700",
    marginTop: 2,
  },
  chatButton: {
    height: 34,
    paddingHorizontal: 15,
    borderRadius: 17,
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
    justifyContent: "space-between",
    alignItems: "center",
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
    fontWeight: "900",
  },
  opportunityGrid: {
    flexDirection: "row",
    gap: 10,
  },
  opportunityCardWrapper: {
    flex: 1,
  },
  opportunityCard: {
    minHeight: 126,
    borderRadius: 24,
    padding: 14,
    backgroundColor: "rgba(255,255,255,0.9)",
    justifyContent: "space-between",
  },
  opportunityContent: {
    marginTop: 12,
  },
  opportunityTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  opportunityLocation: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "700",
    marginTop: 2,
  },
  opportunityBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  opportunityPrice: {
    color: "#C25CE7",
    fontSize: 16,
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