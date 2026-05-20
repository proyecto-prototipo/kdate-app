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
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

const notifications = [
  {
    id: "1",
    title: "Nueva solicitud premium",
    message: "Daniel R. solicitó una cena gourmet por S/ 280.",
    time: "Hace 2 min",
    type: "request",
    unread: true,
    icon: "clipboard-outline",
    colors: ["#6E7DFF", "#E85CA8"] as const,
    action: "Ver solicitud",
    route: "/companion/requests",
  },
  {
    id: "2",
    title: "Pago en garantía confirmado",
    message: "El pago de la cita con Daniel R. ya está protegido por KDate.",
    time: "Hace 12 min",
    type: "payment",
    unread: true,
    icon: "lock-closed-outline",
    colors: ["#8B5CF6", "#E85CA8"] as const,
    action: "Ver detalle",
    route: "/companion/chat",
  },
  {
    id: "3",
    title: "Cita próxima",
    message: "Tienes una cita hoy a las 20:00 en San Isidro.",
    time: "Hace 1 h",
    type: "calendar",
    unread: false,
    icon: "calendar-outline",
    colors: ["#6E7DFF", "#A855F7"] as const,
    action: "Abrir chat",
    route: "/companion/chat",
  },
  {
    id: "4",
    title: "Ganancia liberada",
    message: "Se liberó S/ 245 por tu última cita completada.",
    time: "Ayer",
    type: "earning",
    unread: false,
    icon: "wallet-outline",
    colors: ["#10B981", "#6E7DFF"] as const,
    action: "Ver ganancias",
    route: "/companion/home",
  },
  {
    id: "5",
    title: "Completa tu disponibilidad",
    message: "Activa tus horarios para recibir más solicitudes esta semana.",
    time: "Ayer",
    type: "tip",
    unread: false,
    icon: "sparkles-outline",
    colors: ["#A855F7", "#E85CA8"] as const,
    action: "Actualizar",
    route: "/companion/home",
  },
];

const tabs = ["Todos", "Solicitudes", "Pagos", "Citas"];

export default function CompanionNotificationsScreen() {
  const insets = useSafeAreaInsets();

  const [activeTab, setActiveTab] = useState("Todos");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(28)).current;
  const summaryScale = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 520,
        useNativeDriver: true,
      }),
      Animated.spring(translateAnim, {
        toValue: 0,
        friction: 7,
        tension: 75,
        useNativeDriver: true,
      }),
      Animated.spring(summaryScale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim, summaryScale]);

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
            paddingTop: insets.top + 12,
            paddingBottom: insets.bottom + 128,
          }}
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
            <View style={styles.header}>
              <View>
                <Text style={styles.title}>Avisos</Text>
                <Text style={styles.subtitle}>Mantente al día con tus citas</Text>
              </View>

              <PressableScale onPress={() => {}}>
                <View style={styles.headerButton}>
                  <Ionicons
                    name="checkmark-done-outline"
                    size={21}
                    color="#17123B"
                  />
                </View>
              </PressableScale>
            </View>

            <Animated.View style={{ transform: [{ scale: summaryScale }] }}>
              <LinearGradient
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.summaryCard}
              >
                <View>
                  <View style={styles.summaryBadge}>
                    <View style={styles.liveDot} />
                    <Text style={styles.summaryBadgeText}>CENTRO ACTIVO</Text>
                  </View>

                  <Text style={styles.summaryTitle}>2 avisos nuevos</Text>
                  <Text style={styles.summarySubtitle}>
                    Revisa tus solicitudes y pagos pendientes
                  </Text>
                </View>

                <View style={styles.summaryIcon}>
                  <Ionicons
                    name="notifications-outline"
                    size={30}
                    color="#FFFFFF"
                  />
                </View>
              </LinearGradient>
            </Animated.View>

            <View style={styles.statusRow}>
              <StatusMiniCard label="Nuevos" value="2" icon="alert-circle-outline" />
              <StatusMiniCard label="Citas hoy" value="1" icon="calendar-outline" />
              <StatusMiniCard label="Pagos" value="1" icon="wallet-outline" />
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.tabsRow}
            >
              {tabs.map((tab) => {
                const isActive = tab === activeTab;

                return (
                  <PressableScale key={tab} onPress={() => setActiveTab(tab)}>
                    {isActive ? (
                      <LinearGradient
                        colors={["#6E7DFF", "#E85CA8"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.tabActive}
                      >
                        <Text style={styles.tabActiveText}>{tab}</Text>
                      </LinearGradient>
                    ) : (
                      <View style={styles.tabInactive}>
                        <Text style={styles.tabInactiveText}>{tab}</Text>
                      </View>
                    )}
                  </PressableScale>
                );
              })}
            </ScrollView>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recientes</Text>
              <Text style={styles.sectionAction}>Ordenar</Text>
            </View>

            <View style={styles.list}>
              {notifications.map((item, index) => (
                <NotificationCard key={item.id} item={item} delay={index * 90} />
              ))}
            </View>
          </Animated.View>
        </ScrollView>

        <BottomNav />
      </LinearGradient>
    </SafeAreaView>
  );
}

function StatusMiniCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
}) {
  return (
    <View style={styles.statusMiniCard}>
      <View style={styles.statusMiniIcon}>
        <Ionicons name={icon} size={18} color="#6E7DFF" />
      </View>

      <View>
        <Text style={styles.statusMiniValue}>{value}</Text>
        <Text style={styles.statusMiniLabel}>{label}</Text>
      </View>
    </View>
  );
}

function NotificationCard({
  item,
  delay,
}: {
  item: {
    id: string;
    title: string;
    message: string;
    time: string;
    type: string;
    unread: boolean;
    icon: string;
    colors: readonly [string, string];
    action: string;
    route: string;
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
      style={{
        opacity,
        transform: [{ translateY: translate }, { scale }],
      }}
    >
      <PressableScale onPress={() => router.push(item.route as any)}>
        <View style={[styles.notificationCard, item.unread && styles.unreadCard]}>
          <LinearGradient
            colors={item.colors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.notificationIcon}
          >
            <Ionicons
              name={item.icon as keyof typeof Ionicons.glyphMap}
              size={22}
              color="#FFFFFF"
            />
          </LinearGradient>

          <View style={styles.notificationBody}>
            <View style={styles.notificationTopRow}>
              <Text style={styles.notificationTitle}>{item.title}</Text>

              {item.unread ? <View style={styles.unreadDot} /> : null}
            </View>

            <Text style={styles.notificationMessage}>{item.message}</Text>

            <View style={styles.notificationFooter}>
              <Text style={styles.notificationTime}>{item.time}</Text>

              <View style={styles.actionPill}>
                <Text style={styles.actionText}>{item.action}</Text>
                <Ionicons
                  name="chevron-forward-outline"
                  size={13}
                  color="#8B5CF6"
                />
              </View>
            </View>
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

  const [activeIndex, setActiveIndex] = useState(3);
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
  title: {
    color: "#17123B",
    fontSize: 28,
    fontWeight: "900",
  },
  subtitle: {
    color: "#6F6D91",
    fontSize: 12.5,
    fontWeight: "700",
    marginTop: 2,
  },
  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.78)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    alignItems: "center",
    justifyContent: "center",
  },
  summaryCard: {
    minHeight: 132,
    borderRadius: 30,
    padding: 20,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#C56BE7",
    shadowOpacity: 0.18,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 6,
  },
  summaryBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 9,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#10B981",
  },
  summaryBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  summaryTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "900",
    marginBottom: 4,
  },
  summarySubtitle: {
    color: "rgba(255,255,255,0.86)",
    fontSize: 12.5,
    fontWeight: "700",
    maxWidth: 210,
  },
  summaryIcon: {
    width: 56,
    height: 56,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  statusRow: {
    flexDirection: "row",
    gap: 9,
    marginBottom: 14,
  },
  statusMiniCard: {
    flex: 1,
    minHeight: 68,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.86)",
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statusMiniIcon: {
    width: 34,
    height: 34,
    borderRadius: 13,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  statusMiniValue: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
  },
  statusMiniLabel: {
    color: "#6F6D91",
    fontSize: 10,
    fontWeight: "800",
  },
  tabsRow: {
    gap: 8,
    paddingBottom: 16,
  },
  tabActive: {
    height: 34,
    paddingHorizontal: 17,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  tabInactive: {
    height: 34,
    paddingHorizontal: 17,
    borderRadius: 17,
    backgroundColor: "rgba(255,255,255,0.86)",
    alignItems: "center",
    justifyContent: "center",
  },
  tabActiveText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  tabInactiveText: {
    color: "#6F6D91",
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
  sectionAction: {
    color: "#C25CE7",
    fontSize: 12,
    fontWeight: "900",
  },
  list: {
    gap: 13,
  },
  notificationCard: {
    minHeight: 104,
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#C56BE7",
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 9,
    },
    elevation: 4,
  },
  unreadCard: {
    borderColor: "rgba(194,92,231,0.36)",
  },
  notificationIcon: {
    width: 50,
    height: 50,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },
  notificationBody: {
    flex: 1,
  },
  notificationTopRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  notificationTitle: {
    flex: 1,
    color: "#17123B",
    fontSize: 14.5,
    fontWeight: "900",
  },
  unreadDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#E85CA8",
    marginLeft: 8,
  },
  notificationMessage: {
    color: "#6F6D91",
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: "600",
    marginTop: 4,
  },
  notificationFooter: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  notificationTime: {
    color: "#8B86A2",
    fontSize: 11,
    fontWeight: "700",
  },
  actionPill: {
    height: 28,
    paddingHorizontal: 10,
    borderRadius: 14,
    backgroundColor: "#F4F3FF",
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  actionText: {
    color: "#8B5CF6",
    fontSize: 10.5,
    fontWeight: "900",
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