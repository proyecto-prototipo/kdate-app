import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;
  const heroScale = useRef(new Animated.Value(0.96)).current;

  const stats = [
    { label: "CITAS", value: "24", icon: "calendar-outline" },
    { label: "RATING", value: "4.9★", icon: "star-outline" },
    { label: "NIVEL", value: "Gold", icon: "diamond-outline" },
  ];

  const quickActions = [
    {
      label: "Favoritos",
      icon: "heart-outline",
      route: "/invite/favorites",
      colors: ["#6E7DFF", "#A855F7"] as const,
    },
    {
      label: "Pagos",
      icon: "card-outline",
      route: "/invite/payment-methods",
      colors: ["#A855F7", "#E85CA8"] as const,
    },
    {
      label: "Historial",
      icon: "time-outline",
      route: "/invite/history",
      colors: ["#6E7DFF", "#E85CA8"] as const,
    },
  ];

  const menuItems = [
    { label: "Favoritos", icon: "heart-outline", route: "/invite/favorites" },
    {
      label: "Historial de citas",
      icon: "time-outline",
      route: "/invite/history",
    },
    {
      label: "Métodos de pago",
      icon: "card-outline",
      route: "/invite/payment-methods",
    },
    {
      label: "Verificación de identidad",
      icon: "shield-checkmark-outline",
      verified: true,
      route: "/invite/identity-verification",
    },
    {
      label: "Cambiar de modo",
      icon: "swap-horizontal-outline",
      route: "/mode",
    },
    {
      label: "Cerrar sesión",
      icon: "log-out-outline",
      logout: true,
      route: "/auth/login",
    },
  ];

  /** NAVBAR HOME */
  const navItems = [
    { label: "Inicio", icon: "home-outline", route: "/invite/home" },
    { label: "Buscar", icon: "search-outline", route: "/invite/search" },
    { label: "Chat", icon: "chatbubble-outline", route: "/invite/chat" },
    {
      label: "Avisos",
      icon: "notifications-outline",
      route: "/invite/notifications",
    },
    { label: "Perfil", icon: "person-outline", route: "/invite/profile" },
  ];

  const [activeIndex, setActiveIndex] = useState(4); // Perfil activo
  const scaleAnim = useRef(navItems.map(() => new Animated.Value(1))).current;
  const opacityAnim = useRef(navItems.map(() => new Animated.Value(1))).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 480,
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

  const handleNavPress = (index: number) => {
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

    navItems.forEach((_, i) => {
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
    router.push(navItems[index].route as any);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { paddingTop: insets.top }]}>
      <LinearGradient
        colors={["#EEF1FF", "#F9F2FF", "#F8CFE1"]}
        locations={[0, 0.48, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + 130 }}
        >
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: translateAnim }],
            }}
          >
            {/* Header */}
            <View style={styles.header}>
              <View>
                <Text style={styles.headerLabel}>MODO INVITAR</Text>
                <Text style={styles.headerTitle}>Mi perfil</Text>
              </View>

              <Pressable
                style={styles.settingsButton}
                onPress={() => router.push("/invite/settings" as any)}
              >
                <Ionicons name="settings-outline" size={22} color="#17123B" />
              </Pressable>
            </View>

            {/* Hero principal */}
            <Animated.View style={{ transform: [{ scale: heroScale }] }}>
              <LinearGradient
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.heroCard}
              >
                <View style={styles.heroTop}>
                  <View style={styles.membershipPill}>
                    <Ionicons
                      name="diamond-outline"
                      size={14}
                      color="#FFFFFF"
                    />
                    <Text style={styles.membershipText}>CLIENTE GOLD</Text>
                  </View>

                  <View style={styles.verifiedPill}>
                    <View style={styles.verifiedDot} />
                    <Text style={styles.verifiedPillText}>Verificado</Text>
                  </View>
                </View>

                <View style={styles.heroProfile}>
                  <View style={styles.avatarWrap}>
                    <Image
                      source={{
                        uri: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=90",
                      }}
                      style={styles.avatar}
                    />
                    <View style={styles.avatarBadge}>
                      <Ionicons
                        name="shield-checkmark"
                        size={16}
                        color="#FFFFFF"
                      />
                    </View>
                  </View>

                  <View style={styles.heroInfo}>
                    <Text style={styles.userName}>Daniel Romero, 26</Text>
                    <Text style={styles.userLocation}>Lima · Miraflores</Text>

                    <View style={styles.ratingRow}>
                      <Ionicons name="star" size={14} color="#FDE68A" />
                      <Text style={styles.userRating}>
                        4.9 · 24 citas completadas
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={styles.tagsRow}>
                  <View style={styles.heroTag}>
                    <Text style={styles.heroTagText}>Cliente frecuente</Text>
                  </View>
                  <View style={styles.heroTag}>
                    <Text style={styles.heroTagText}>Pago seguro</Text>
                  </View>
                  <View style={styles.heroTag}>
                    <Text style={styles.heroTagText}>Identidad validada</Text>
                  </View>
                </View>
              </LinearGradient>
            </Animated.View>

            {/* Stats */}
            <View style={styles.statsRow}>
              {stats.map((s) => (
                <View key={s.label} style={styles.statCard}>
                  <View style={styles.statIcon}>
                    <Ionicons
                      name={s.icon as keyof typeof Ionicons.glyphMap}
                      size={18}
                      color="#6E7DFF"
                    />
                  </View>
                  <Text style={styles.statValue}>{s.value}</Text>
                  <Text style={styles.statLabel}>{s.label}</Text>
                </View>
              ))}
            </View>

            {/* Resumen */}
            <View style={styles.summaryCard}>
              <View style={styles.summaryHeader}>
                <View>
                  <Text style={styles.summaryTitle}>Resumen de cuenta</Text>
                  <Text style={styles.summarySubtitle}>
                    Estado general de tu perfil en KDate
                  </Text>
                </View>

                <View style={styles.summaryIcon}>
                  <Ionicons name="sparkles-outline" size={23} color="#6E7DFF" />
                </View>
              </View>

              <AccountStatusRow
                icon="shield-checkmark-outline"
                title="Identidad verificada"
                subtitle="Tu perfil tiene validación completa"
                status="Activo"
                positive
              />

              <AccountStatusRow
                icon="card-outline"
                title="Método de pago"
                subtitle="Tarjeta principal terminada en 4582"
                status="Listo"
                positive
              />

              <AccountStatusRow
                icon="heart-outline"
                title="Favoritos guardados"
                subtitle="Tienes 8 perfiles en tu lista"
                status="8"
                noBorder
              />
            </View>

            {/* Acciones rápidas */}
            <View style={styles.quickActionsSection}>
              <Text style={styles.sectionTitle}>Accesos rápidos</Text>

              <View style={styles.quickActionsRow}>
                {quickActions.map((action) => (
                  <Pressable
                    key={action.label}
                    style={styles.quickActionPressable}
                    onPress={() => router.push(action.route as any)}
                  >
                    <LinearGradient
                      colors={action.colors}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.quickActionCard}
                    >
                      <Ionicons
                        name={action.icon as keyof typeof Ionicons.glyphMap}
                        size={23}
                        color="#FFFFFF"
                      />
                      <Text style={styles.quickActionText}>{action.label}</Text>
                    </LinearGradient>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Menu */}
            <View style={styles.menuCard}>
              <Text style={styles.sectionTitle}>Configuración de perfil</Text>

              <View style={styles.menu}>
                {menuItems.map((item) => (
                  <Pressable
                    key={item.label}
                    style={styles.menuItem}
                    onPress={() => {
                      if (item.route) {
                        router.push(item.route as any);
                      }
                    }}
                  >
                    <View style={styles.menuLeft}>
                      <View
                        style={[
                          styles.menuIcon,
                          item.logout && styles.menuIconLogout,
                        ]}
                      >
                        <Ionicons
                          name={item.icon as keyof typeof Ionicons.glyphMap}
                          size={20}
                          color={item.logout ? "#F25EA0" : "#6E7DFF"}
                        />
                      </View>

                      <View style={{ flex: 1 }}>
                        <Text
                          style={[
                            styles.menuLabel,
                            item.logout && { color: "#F25EA0" },
                          ]}
                        >
                          {item.label}
                        </Text>

                        <Text style={styles.menuSubtitle}>
                          {getMenuSubtitle(item.label)}
                        </Text>
                      </View>
                    </View>

                    {item.verified && (
                      <View style={styles.menuVerified}>
                        <Text style={styles.menuVerifiedText}>Verificada</Text>
                      </View>
                    )}

                    <Ionicons
                      name="chevron-forward-outline"
                      size={18}
                      color="#5F5B7C"
                    />
                  </Pressable>
                ))}
              </View>
            </View>
          </Animated.View>
        </ScrollView>

        {/* ---------------- NAVBAR HOME ---------------- */}
        <BottomNav
          activeLabel="Perfil"
          scaleAnim={scaleAnim}
          opacityAnim={opacityAnim}
          handleNavPress={handleNavPress}
        />
      </LinearGradient>
    </SafeAreaView>
  );
}

function getMenuSubtitle(label: string) {
  switch (label) {
    case "Favoritos":
      return "Tus acompañantes guardados";
    case "Historial de citas":
      return "Revisa servicios anteriores";
    case "Métodos de pago":
      return "Tarjetas, pagos y seguridad";
    case "Verificación de identidad":
      return "DNI, rostro y validación";
    case "Cambiar de modo":
      return "Ir a Quiero acompañar";
    case "Cerrar sesión":
      return "Salir de tu cuenta";
    default:
      return "";
  }
}

function AccountStatusRow({
  icon,
  title,
  subtitle,
  status,
  positive,
  noBorder,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  status: string;
  positive?: boolean;
  noBorder?: boolean;
}) {
  return (
    <View style={[styles.accountRow, noBorder && { borderBottomWidth: 0 }]}>
      <View style={styles.accountLeft}>
        <View style={styles.accountIcon}>
          <Ionicons name={icon} size={20} color="#6E7DFF" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.accountTitle}>{title}</Text>
          <Text style={styles.accountSubtitle}>{subtitle}</Text>
        </View>
      </View>

      <View
        style={[styles.accountStatus, positive && styles.accountStatusGood]}
      >
        <Text
          style={[
            styles.accountStatusText,
            positive && styles.accountStatusGoodText,
          ]}
        >
          {status}
        </Text>
      </View>
    </View>
  );
}

// ---------------- NAVBAR COMPONENT ----------------
function BottomNav({
  activeLabel,
  scaleAnim,
  opacityAnim,
  handleNavPress,
}: any) {
  const navItems = [
    { label: "Inicio", icon: "home-outline", route: "/invite/home" },
    { label: "Buscar", icon: "search-outline", route: "/invite/search" },
    { label: "Chat", icon: "chatbubble-outline", route: "/invite/chat" },
    {
      label: "Avisos",
      icon: "notifications-outline",
      route: "/invite/notifications",
    },
    { label: "Perfil", icon: "person-outline", route: "/invite/profile" },
  ];

  const activeIndex = navItems.findIndex((i) => i.label === activeLabel);
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.bottomNavWrapper, { paddingBottom: insets.bottom + 8 }]}
    >
      <View style={styles.bottomNav}>
        {navItems.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <Pressable
              key={item.label}
              onPress={() => handleNavPress(index)}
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
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

// ---------------- ESTILOS ----------------
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F4FF",
  },
  gradient: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    marginHorizontal: 24,
    marginBottom: 18,
  },
  headerLabel: {
    color: "#6F6D91",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#17123B",
    marginTop: 2,
  },
  settingsButton: {
    width: 43,
    height: 43,
    borderRadius: 21.5,
    backgroundColor: "rgba(255,255,255,0.86)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
  },
  heroCard: {
    marginHorizontal: 24,
    borderRadius: 32,
    padding: 20,
    marginBottom: 14,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.2,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 7,
  },
  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  membershipPill: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.2)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  membershipText: {
    color: "#FFFFFF",
    fontSize: 10.5,
    fontWeight: "900",
  },
  verifiedPill: {
    height: 32,
    paddingHorizontal: 11,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.18)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  verifiedDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#10B981",
  },
  verifiedPillText: {
    color: "#FFFFFF",
    fontSize: 10.5,
    fontWeight: "900",
  },
  heroProfile: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarWrap: {
    marginRight: 14,
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },
  avatarBadge: {
    position: "absolute",
    right: -2,
    bottom: 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#10B981",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  heroInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 22,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  userLocation: {
    fontSize: 12,
    fontWeight: "700",
    color: "rgba(255,255,255,0.82)",
    marginTop: 3,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 6,
  },
  userRating: {
    fontSize: 12,
    fontWeight: "800",
    color: "rgba(255,255,255,0.9)",
  },
  tagsRow: {
    flexDirection: "row",
    marginTop: 16,
    flexWrap: "wrap",
    gap: 7,
  },
  heroTag: {
    height: 28,
    paddingHorizontal: 10,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
  },
  heroTagText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 24,
    marginTop: 2,
    marginBottom: 16,
    gap: 9,
  },
  statCard: {
    backgroundColor: "rgba(255,255,255,0.9)",
    flex: 1,
    borderRadius: 22,
    paddingVertical: 13,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 13,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 5,
  },
  statValue: {
    fontWeight: "900",
    fontSize: 16,
    color: "#6E3CF0",
  },
  statLabel: {
    fontWeight: "800",
    fontSize: 10,
    color: "#6F6D91",
    marginTop: 2,
  },
  summaryCard: {
    marginHorizontal: 24,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 16,
    marginBottom: 18,
  },
  summaryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  summaryTitle: {
    color: "#17123B",
    fontSize: 18,
    fontWeight: "900",
  },
  summarySubtitle: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    marginTop: 3,
  },
  summaryIcon: {
    width: 44,
    height: 44,
    borderRadius: 17,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  accountRow: {
    minHeight: 68,
    borderBottomWidth: 1,
    borderBottomColor: "#F0EFF5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  accountLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  accountIcon: {
    width: 40,
    height: 40,
    borderRadius: 16,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  accountTitle: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  accountSubtitle: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  accountStatus: {
    height: 28,
    paddingHorizontal: 10,
    borderRadius: 14,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  accountStatusGood: {
    backgroundColor: "#DDF8EA",
  },
  accountStatusText: {
    color: "#8B5CF6",
    fontSize: 10.5,
    fontWeight: "900",
  },
  accountStatusGoodText: {
    color: "#10B981",
  },
  quickActionsSection: {
    marginHorizontal: 24,
    marginBottom: 18,
  },
  sectionTitle: {
    color: "#17123B",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 12,
  },
  quickActionsRow: {
    flexDirection: "row",
    gap: 10,
  },
  quickActionPressable: {
    flex: 1,
  },
  quickActionCard: {
    height: 88,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  quickActionText: {
    color: "#FFFFFF",
    fontSize: 11.5,
    fontWeight: "900",
  },
  menuCard: {
    marginHorizontal: 24,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 16,
  },
  menu: {
    overflow: "hidden",
  },
  menuItem: {
    minHeight: 72,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#F0EFF5",
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  menuIcon: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  menuIconLogout: {
    backgroundColor: "#FFF1F5",
  },
  menuLabel: {
    fontSize: 14,
    fontWeight: "900",
    color: "#17123B",
  },
  menuSubtitle: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  menuVerified: {
    backgroundColor: "#D0F0E0",
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 8,
  },
  menuVerifiedText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#10B981",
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
