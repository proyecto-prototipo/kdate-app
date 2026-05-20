import React, { useRef, useState } from "react";
import { ScrollView, StyleSheet, View, Text, Image, Pressable, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const stats = [
    { label: "CITAS", value: "24" },
    { label: "RATING", value: "4.9★" },
    { label: "NIVEL", value: "Gold" },
  ];

  const menuItems = [
    { label: "Favoritos", icon: "heart-outline", route: "/invite/favorites" },
    { label: "Historial de citas", icon: "time-outline", route: "/invite/history" },
    { label: "Métodos de pago", icon: "card-outline", route: "/invite/payment-methods" },
    { label: "Verificación de identidad", icon: "shield-checkmark-outline", verified: true, route: "/invite/identity-verification"},
    { label: "Cambiar de modo", icon: "swap-horizontal-outline", route: "/mode" },
    { label: "Cerrar sesión", icon: "log-out-outline", logout: true, route: "auth/login" },
  ];

  /** NAVBAR HOME */
  const navItems = [
    { label: "Inicio", icon: "home-outline", route: "/invite/home" },
    { label: "Buscar", icon: "search-outline", route: "/invite/search" },
    { label: "Chat", icon: "chatbubble-outline", route: "/invite/chat" },
    { label: "Avisos", icon: "notifications-outline", route: "/invite/notifications" },
    { label: "Perfil", icon: "person-outline", route: "/invite/profile" },
  ];

  const [activeIndex, setActiveIndex] = useState(4); // Perfil activo
  const scaleAnim = useRef(navItems.map(() => new Animated.Value(1))).current;
  const opacityAnim = useRef(navItems.map(() => new Animated.Value(1))).current;

  const handleNavPress = (index: number) => {
    Animated.parallel([
      Animated.spring(scaleAnim[index], { toValue: 1.1, friction: 6, tension: 80, useNativeDriver: true }),
      Animated.timing(opacityAnim[index], { toValue: 1, duration: 250, useNativeDriver: true }),
    ]).start();

    navItems.forEach((_, i) => {
      if (i !== index) {
        Animated.parallel([
          Animated.spring(scaleAnim[i], { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
          Animated.timing(opacityAnim[i], { toValue: 0.7, duration: 200, useNativeDriver: true }),
        ]).start();
      }
    });

    setActiveIndex(index);
    router.push(navItems[index].route);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { paddingTop: insets.top }]}>
      <LinearGradient
        colors={["#EEF1FF", "#F9F2FF", "#F8CFE1"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Mi perfil</Text>
            <Pressable style={styles.settingsButton}>
              <Ionicons name="settings-outline" size={22} color="#17123B" />
            </Pressable>
          </View>

          {/* Card principal */}
          <View style={styles.profileCard}>
            <Image
              source={{ uri: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&q=80" }}
              style={styles.avatar}
            />
            <View style={styles.userInfo}>
              <Text style={styles.userName}>Camila Pérez, 26</Text>
              <Text style={styles.userLocation}>Lima · Miraflores</Text>
              <Text style={styles.userRating}>⭐ 4.9 · 24 citas completadas</Text>
              <View style={styles.tagsRow}>
                <View style={styles.tag}><Text style={styles.tagText}>Mujer</Text></View>
                <View style={styles.tag}><Text style={styles.tagText}>Español · Inglés</Text></View>
                <View style={[styles.tag, styles.tagVerified]}><Text style={styles.tagVerifiedText}>Verificada</Text></View>
              </View>
            </View>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            {stats.map((s) => (
              <View key={s.label} style={styles.statCard}>
                <Text style={styles.statValue}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>

          {/* Menu */}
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
                  <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={20} color="#17123B" />
                  <Text style={[styles.menuLabel, item.logout && { color: "#F25EA0" }]}>{item.label}</Text>
                </View>
                {item.verified && <View style={styles.menuVerified}><Text style={styles.menuVerifiedText}>Verificada</Text></View>}
                <Ionicons name="chevron-forward-outline" size={18} color="#5F5B7C" />
              </Pressable>
            ))}
          </View>
        </ScrollView>

        {/* ---------------- NAVBAR HOME ---------------- */}
        <BottomNav activeLabel="Perfil" scaleAnim={scaleAnim} opacityAnim={opacityAnim} handleNavPress={handleNavPress} />
      </LinearGradient>
    </SafeAreaView>
  );
}

// ---------------- NAVBAR COMPONENT ----------------
function BottomNav({ activeLabel, scaleAnim, opacityAnim, handleNavPress }: any) {
  const navItems = [
    { label: "Inicio", icon: "home-outline", route: "/invite/home" },
    { label: "Buscar", icon: "search-outline", route: "/invite/search" },
    { label: "Chat", icon: "chatbubble-outline", route: "/invite/chat" },
    { label: "Avisos", icon: "notifications-outline", route: "/invite/notifications" },
    { label: "Perfil", icon: "person-outline", route: "/invite/profile" },
  ];

  const activeIndex = navItems.findIndex(i => i.label === activeLabel);
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bottomNavWrapper, { paddingBottom: insets.bottom + 8 }]}>
      <View style={styles.bottomNav}>
        {navItems.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <Pressable key={item.label} onPress={() => handleNavPress(index)} style={styles.navItem}>
              <Animated.View style={{ transform: [{ scale: scaleAnim[index] }], opacity: opacityAnim[index] }}>
                {isActive ? (
                  <LinearGradient colors={["#6E7DFF", "#E85CA8"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.navItemActive}>
                    <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={22} color="#FFFFFF" />
                    <Text style={styles.navTextActive}>{item.label}</Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.navItemInactive}>
                    <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={21} color="#5F5B7C" />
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
  safeArea: { flex: 1, backgroundColor: "#F8F4FF" },
  gradient: { flex: 1 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 12, marginHorizontal: 24 },
  headerTitle: { fontSize: 18, fontWeight: "900", color: "#17123B" },
  settingsButton: { padding: 8, borderRadius: 12, backgroundColor: "#FFFFFF" },
  profileCard: { margin: 24, backgroundColor: "#FFFFFF", borderRadius: 24, alignItems: "center", padding: 18, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } },
  avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 12 },
  userInfo: { alignItems: "center" },
  userName: { fontSize: 20, fontWeight: "900", color: "#17123B" },
  userLocation: { fontSize: 12, fontWeight: "600", color: "#6F6D91", marginTop: 2 },
  userRating: { fontSize: 12, fontWeight: "600", color: "#6F6D91", marginTop: 4 },
  tagsRow: { flexDirection: "row", marginTop: 6, flexWrap: "wrap", justifyContent: "center", gap: 6 },
  tag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, backgroundColor: "#F4F3FF" },
  tagText: { fontSize: 10, fontWeight: "700", color: "#17123B" },
  tagVerified: { backgroundColor: "#D0F0E0" },
  tagVerifiedText: { fontSize: 10, fontWeight: "700", color: "#10B981" },
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginHorizontal: 24, marginTop: 12 },
  statCard: { backgroundColor: "#FFFFFF", flex: 1, marginHorizontal: 4, borderRadius: 16, paddingVertical: 12, alignItems: "center" },
  statValue: { fontWeight: "900", fontSize: 16, color: "#6E3CF0" },
  statLabel: { fontWeight: "800", fontSize: 12, color: "#6F6D91", marginTop: 2 },
  menu: { marginTop: 24, marginHorizontal: 24 },
  menuItem: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: "#F0EFF5" },
  menuLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  menuLabel: { fontSize: 14, fontWeight: "800", color: "#17123B" },
  menuVerified: { backgroundColor: "#D0F0E0", borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  menuVerifiedText: { fontSize: 10, fontWeight: "700", color: "#10B981" },
  bottomNavWrapper: { position: "absolute", left: 18, right: 18, bottom: 18 },
  bottomNav: { height: 66, borderRadius: 30, backgroundColor: "rgba(255,255,255,0.88)", borderWidth: 1, borderColor: "rgba(255,255,255,0.95)", flexDirection: "row", alignItems: "center", justifyContent: "space-around", paddingHorizontal: 8 },
  navItem: { flex: 1 },
  navItemActive: { height: 52, borderRadius: 24, alignItems: "center", justifyContent: "center" },
  navItemInactive: { height: 52, alignItems: "center", justifyContent: "center" },
  navTextActive: { color: "#FFFFFF", fontSize: 10, fontWeight: "900", marginTop: 2 },
  navText: { color: "#5F5B7C", fontSize: 10, fontWeight: "700", marginTop: 2 },
});