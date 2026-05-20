import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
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
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

export default function CompanionProfileScreen() {
  const insets = useSafeAreaInsets();

  const [isAvailable, setIsAvailable] = useState(true);

  const stats = [
    { label: "CITAS", value: "142" },
    { label: "RATING", value: "4.9★" },
    { label: "ACEPT.", value: "92%" },
  ];

  const menuItems = [
    {
      label: "Verificación de identidad",
      subtitle: "DNI y rostro validados",
      icon: "shield-checkmark-outline",
      verified: true,
      route: "/invite/identity-verification",
    },
    {
      label: "Mi tarjeta de acompañante",
      subtitle: "Vista pública de tu perfil",
      icon: "id-card-outline",
      route: "/companion/public-card",
    },
    {
      label: "Ganancias y pagos",
      subtitle: "Balance, retiros y métodos de cobro",
      icon: "wallet-outline",
      route: "/companion/earnings",
    },
    {
      label: "Agenda",
      subtitle: "Horarios disponibles y reservas confirmadas",
      icon: "calendar-outline",
      route: "/companion/availability",
    },
    {
      label: "Preferencias de citas",
      subtitle: "Tipos de eventos, zonas y tarifas",
      icon: "options-outline",
      route: "/companion/preferences",
    },
    {
      label: "Historial de servicios",
      subtitle: "Citas completadas y canceladas",
      icon: "time-outline",
      route: "/companion/history",
    },
    {
      label: "Cambiar de modo",
      subtitle: "Volver a elegir entre invitar o acompañar",
      icon: "swap-horizontal-outline",
      route: "/mode",
    },
    {
      label: "Cerrar sesión",
      subtitle: "Salir de tu cuenta KDate",
      icon: "log-out-outline",
      logout: true,
      route: "/auth/login",
    },
  ];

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
            paddingTop: insets.top + 12,
            paddingBottom: insets.bottom + 128,
          }}
        >
          <View style={styles.container}>
            <View style={styles.header}>
              <View>
                <Text style={styles.modeText}>MODO ACOMPAÑAR</Text>
                <Text style={styles.headerTitle}>Mi perfil</Text>
              </View>

              <PressableScale
                onPress={() => router.push("/companion/settings")}
              >
                <View style={styles.settingsButton}>
                  <Ionicons name="settings-outline" size={22} color="#17123B" />
                </View>
              </PressableScale>
            </View>

            <LinearGradient
              colors={["rgba(255,255,255,0.92)", "rgba(255,255,255,0.74)"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.profileCard}
            >
              <View style={styles.avatarWrapper}>
                <Image
                  source={{
                    uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=90",
                  }}
                  style={styles.avatar}
                />

                <LinearGradient
                  colors={["#6E7DFF", "#E85CA8"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.verifiedBadge}
                >
                  <Ionicons
                    name="shield-checkmark-outline"
                    size={12}
                    color="#FFFFFF"
                  />
                  <Text style={styles.verifiedBadgeText}>Verificada</Text>
                </LinearGradient>
              </View>

              <Text style={styles.userName}>Valentina Ríos, 26</Text>
              <Text style={styles.userLocation}>Lima · Miraflores</Text>

              <View style={styles.ratingRow}>
                <Ionicons name="star" size={15} color="#F59E0B" />
                <Text style={styles.ratingText}>4.9</Text>
                <Text style={styles.ratingMeta}>· 142 citas completadas</Text>
              </View>

              <View style={styles.tagsRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>Premium</Text>
                </View>

                <View style={styles.tag}>
                  <Text style={styles.tagText}>Cena · Café · Eventos</Text>
                </View>

                <View style={styles.tagVerified}>
                  <Text style={styles.tagVerifiedText}>92% aceptación</Text>
                </View>
              </View>
            </LinearGradient>

            <View style={styles.statsRow}>
              {stats.map((item) => (
                <View key={item.label} style={styles.statCard}>
                  <Text style={styles.statValue}>{item.value}</Text>
                  <Text style={styles.statLabel}>{item.label}</Text>
                </View>
              ))}
            </View>

            <LinearGradient
              colors={["#6E7DFF", "#E85CA8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.earningsCard}
            >
              <View>
                <Text style={styles.earningsLabel}>GANANCIAS DE HOY</Text>
                <Text style={styles.earningsAmount}>S/ 480</Text>
                <Text style={styles.earningsMeta}>
                  Próximo retiro disponible · S/ 1,280
                </Text>
              </View>

              <View style={styles.earningsIcon}>
                <Ionicons name="wallet-outline" size={28} color="#FFFFFF" />
              </View>
            </LinearGradient>

            <View style={styles.statusCard}>
              <View style={styles.statusLeft}>
                <View
                  style={[
                    styles.statusIcon,
                    !isAvailable && styles.statusIconInactive,
                  ]}
                >
                  <View
                    style={[
                      styles.onlineDot,
                      !isAvailable && styles.offlineDot,
                    ]}
                  />
                </View>

                <View>
                  <Text style={styles.statusTitle}>
                    {isAvailable ? "Disponible ahora" : "No disponible"}
                  </Text>

                  <Text style={styles.statusSubtitle}>
                    {isAvailable
                      ? "Recibiendo solicitudes en tiempo real"
                      : "No recibirás solicitudes por el momento"}
                  </Text>
                </View>
              </View>

              <PressableScale onPress={() => setIsAvailable(!isAvailable)}>
                <LinearGradient
                  colors={
                    isAvailable
                      ? ["#6E7DFF", "#E85CA8"]
                      : ["#8B86A2", "#6F6D91"]
                  }
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.statusButton}
                >
                  <Text style={styles.statusButtonText}>
                    {isAvailable ? "Pausar" : "Activar"}
                  </Text>
                </LinearGradient>
              </PressableScale>
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Gestión de perfil</Text>
              <Text style={styles.sectionAction}>Completo 92%</Text>
            </View>

            <View style={styles.menu}>
              {menuItems.map((item) => (
                <PressableScale
                  key={item.label}
                  onPress={() => {
                    if (item.route) {
                      router.push(item.route as any);
                    }
                  }}
                >
                  <View style={styles.menuItem}>
                    <View style={styles.menuLeft}>
                      <View
                        style={[
                          styles.menuIconBox,
                          item.logout && styles.menuIconBoxLogout,
                        ]}
                      >
                        <Ionicons
                          name={item.icon as keyof typeof Ionicons.glyphMap}
                          size={20}
                          color={item.logout ? "#F25EA0" : "#6E7DFF"}
                        />
                      </View>

                      <View style={styles.menuTextBox}>
                        <Text
                          style={[
                            styles.menuLabel,
                            item.logout && { color: "#F25EA0" },
                          ]}
                        >
                          {item.label}
                        </Text>

                        <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                      </View>
                    </View>

                    {item.verified ? (
                      <View style={styles.menuVerified}>
                        <Text style={styles.menuVerifiedText}>Activa</Text>
                      </View>
                    ) : null}

                    <Ionicons
                      name="chevron-forward-outline"
                      size={18}
                      color="#5F5B7C"
                    />
                  </View>
                </PressableScale>
              ))}
            </View>
          </View>
        </ScrollView>

        <BottomNav />
      </LinearGradient>
    </SafeAreaView>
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

  const [activeIndex, setActiveIndex] = useState(4);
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
  container: {
    width: "100%",
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  modeText: {
    color: "#6F6D91",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  headerTitle: {
    color: "#17123B",
    fontSize: 22,
    fontWeight: "900",
  },
  settingsButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.78)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
  },
  profileCard: {
    borderRadius: 30,
    alignItems: "center",
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    shadowColor: "#C56BE7",
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 9,
    },
    elevation: 4,
    marginBottom: 14,
  },
  avatarWrapper: {
    alignItems: "center",
    marginBottom: 12,
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
  },
  verifiedBadge: {
    marginTop: -16,
    height: 28,
    paddingHorizontal: 10,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  verifiedBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  userName: {
    color: "#17123B",
    fontSize: 21,
    fontWeight: "900",
  },
  userLocation: {
    color: "#6F6D91",
    fontSize: 12.5,
    fontWeight: "700",
    marginTop: 3,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  ratingText: {
    color: "#17123B",
    fontSize: 13,
    fontWeight: "900",
    marginLeft: 4,
  },
  ratingMeta: {
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "700",
    marginLeft: 4,
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 7,
    marginTop: 10,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: "#F4F3FF",
  },
  tagText: {
    color: "#17123B",
    fontSize: 10.5,
    fontWeight: "800",
  },
  tagVerified: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: "#DDF8EA",
  },
  tagVerifiedText: {
    color: "#10B981",
    fontSize: 10.5,
    fontWeight: "900",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  statCard: {
    flex: 1,
    height: 68,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.88)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
  },
  statValue: {
    color: "#8B5CF6",
    fontSize: 17,
    fontWeight: "900",
  },
  statLabel: {
    color: "#6F6D91",
    fontSize: 10.5,
    fontWeight: "900",
    marginTop: 3,
  },
  earningsCard: {
    minHeight: 116,
    borderRadius: 28,
    padding: 18,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#C56BE7",
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 5,
  },
  earningsLabel: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  earningsAmount: {
    color: "#FFFFFF",
    fontSize: 31,
    fontWeight: "900",
    marginTop: 4,
  },
  earningsMeta: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 11.5,
    fontWeight: "700",
    marginTop: 4,
  },
  earningsIcon: {
    width: 52,
    height: 52,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  statusCard: {
    minHeight: 78,
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    paddingHorizontal: 14,
    paddingVertical: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
    gap: 10,
  },
  statusLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    minWidth: 0,
  },
  statusIcon: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: "#DDF8EA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  onlineDot: {
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: "#10B981",
  },
  statusTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  statusSubtitle: {
    color: "#6F6D91",
    fontSize: 9,
    fontWeight: "700",
    marginTop: 2,
  },
  statusButton: {
    height: 38,
    minWidth: 96,
    paddingHorizontal: 16,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  statusButtonText: {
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
  sectionAction: {
    color: "#C25CE7",
    fontSize: 12,
    fontWeight: "900",
  },
  menu: {
    gap: 11,
  },
  menuItem: {
    minHeight: 74,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#C56BE7",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 7,
    },
    elevation: 2,
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  menuIconBox: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  menuIconBoxLogout: {
    backgroundColor: "#FFE8F0",
  },
  menuTextBox: {
    flex: 1,
  },
  menuLabel: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  menuSubtitle: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  menuVerified: {
    height: 26,
    paddingHorizontal: 9,
    borderRadius: 13,
    backgroundColor: "#DDF8EA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  menuVerifiedText: {
    color: "#10B981",
    fontSize: 10,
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
