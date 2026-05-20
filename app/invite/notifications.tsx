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

const notifications = [
  { id: "1", title: "Nueva oferta recibida", message: "Valentina envió una oferta por S/ 220", time: "hace 2 min", icon: "notifications-outline", colors: ["#6E7DFF", "#E85CA8"] as const, unread: true },
  { id: "2", title: "Mensaje nuevo", message: "Sofía: Confirmando para hoy a las 8pm", time: "hace 12 min", icon: "chatbubble-outline", colors: ["#A855F7", "#E85CA8"] as const, unread: true },
  { id: "3", title: "Pago liberado", message: "Tu pago de S/ 280 fue procesado correctamente", time: "hace 1 h", icon: "card-outline", colors: ["#8B5CF6", "#E85CA8"] as const, unread: false },
  { id: "4", title: "Verificación completa", message: "Tu identidad fue verificada con éxito 🎉", time: "ayer", icon: "shield-checkmark-outline", colors: ["#6E7DFF", "#D946EF"] as const, unread: false },
];

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 480, useNativeDriver: true }),
      Animated.timing(translateAnim, { toValue: 0, duration: 480, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={["left", "right", "bottom"]}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <LinearGradient
        colors={["#EEF1FF", "#F9F4FF", "#F8CFE1"]}
        locations={[0, 0.48, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 4, paddingBottom: insets.bottom + 120 }]}
        >
          <Animated.View style={[styles.container, { opacity: fadeAnim, transform: [{ translateY: translateAnim }] }]}>
            <View style={styles.topBar}>
              <PressableScale onPress={() => router.back()}>
                <View style={styles.backButton}>
                  <Ionicons name="chevron-back" size={24} color="#17123B" />
                </View>
              </PressableScale>

              <Text style={styles.topTitle}>Notificaciones</Text>

              <View style={styles.topPlaceholder} />
            </View>

            <View style={styles.headerCard}>
              <View>
                <Text style={styles.headerTitle}>Centro de avisos</Text>
                <Text style={styles.headerSubtitle}>Tienes 2 novedades pendientes</Text>
              </View>

              <LinearGradient
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.headerIcon}
              >
                <Ionicons name="sparkles-outline" size={22} color="#FFFFFF" />
              </LinearGradient>
            </View>

            <View style={styles.list}>
              {notifications.map((item, index) => (
                <NotificationCard key={item.id} item={item} index={index} />
              ))}
            </View>
          </Animated.View>
        </ScrollView>

        {/* ---------------- NAVBAR DEL HOME ---------------- */}
        <BottomNav activeLabel="Avisos" />
      </LinearGradient>
    </SafeAreaView>
  );
}

// ---------------- NOTIFICATION CARD ----------------
function NotificationCard({ item, index }: any) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(18)).current;
  const scale = useRef(new Animated.Value(0.97)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.spring(translateY, { toValue: 0, friction: 7, tension: 70, useNativeDriver: true }),
        Animated.spring(scale, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
      ]).start();
    }, index * 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Animated.View style={{ opacity, transform: [{ translateY }, { scale }] }}>
      <PressableScale onPress={() => {}}>
        <View style={[styles.notificationCard, item.unread && styles.unreadCard]}>
          <LinearGradient colors={item.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.notificationIcon}>
            <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={20} color="#FFFFFF" />
          </LinearGradient>
          <View style={styles.notificationBody}>
            <View style={styles.notificationTitleRow}>
              <Text style={styles.notificationTitle}>{item.title}</Text>
              {item.unread && <View style={styles.unreadDot} />}
            </View>
            <Text style={styles.notificationMessage}>{item.message}</Text>
            <Text style={styles.notificationTime}>{item.time}</Text>
          </View>
        </View>
      </PressableScale>
    </Animated.View>
  );
}

// ---------------- NAVBAR HOME ----------------
function BottomNav({ activeLabel }: { activeLabel: string }) {
  const navItems = [
    { label: "Inicio", icon: "home-outline", route: "/invite/home" },
    { label: "Buscar", icon: "search-outline", route: "/invite/search" },
    { label: "Chat", icon: "chatbubble-outline", route: "/invite/chat" },
    { label: "Avisos", icon: "notifications-outline", route: "/invite/notifications" },
    { label: "Perfil", icon: "person-outline", route: "/invite/profile" },
  ];

  const [activeIndex, setActiveIndex] = useState(navItems.findIndex(i => i.label === activeLabel));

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

  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bottomNavWrapper, { paddingBottom: insets.bottom + 8 }]}>
      <View style={styles.bottomNav}>
        {navItems.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <PressableScale key={item.label} onPress={() => handleNavPress(index)} style={styles.navItem}>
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
            </PressableScale>
          );
        })}
      </View>
    </View>
  );
}

// ---------------- PRESSABLE SCALE ----------------
function PressableScale({ children, onPress, style }: any) {
  const scale = useRef(new Animated.Value(1)).current;

  function pressIn() { Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 30, bounciness: 4 }).start(); }
  function pressOut() { Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 30, bounciness: 6 }).start(); }

  return (
    <Animated.View style={[style, { transform: [{ scale }] }]}>
      <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut}>{children}</Pressable>
    </Animated.View>
  );
}

// ---------------- ESTILOS ----------------
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F7F2FA" },
  gradient: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  container: { flex: 1, paddingHorizontal: 22 },
  topBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 18 },
  backButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: "rgba(255,255,255,0.76)", alignItems: "center", justifyContent: "center" },
  topTitle: { color: "#17123B", fontSize: 18, fontWeight: "900" },
  topPlaceholder: { width: 42, height: 42 },
  headerCard: { borderRadius: 26, padding: 18, backgroundColor: "rgba(255,255,255,0.62)", borderWidth: 1, borderColor: "rgba(255,255,255,0.95)", flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  headerTitle: { color: "#17123B", fontSize: 22, fontWeight: "900", marginBottom: 4 },
  headerSubtitle: { color: "#6F6D91", fontSize: 13, fontWeight: "600" },
  headerIcon: { width: 46, height: 46, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  list: { gap: 12 },
  notificationCard: { minHeight: 88, borderRadius: 24, backgroundColor: "rgba(255,255,255,0.92)", borderWidth: 1, borderColor: "rgba(255,255,255,0.96)", padding: 14, flexDirection: "row", alignItems: "center", shadowColor: "#A855F7", shadowOpacity: 0.06, shadowRadius: 14, shadowOffset: { width: 0, height: 8 }, elevation: 2 },
  unreadCard: { borderColor: "rgba(194,92,231,0.28)" },
  notificationIcon: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", marginRight: 14 },
  notificationBody: { flex: 1 },
  notificationTitleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  notificationTitle: { color: "#17123B", fontSize: 15.5, fontWeight: "900", flex: 1 },
  unreadDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: "#E85CA8", marginLeft: 8 },
  notificationMessage: { color: "#6F6D91", fontSize: 13, lineHeight: 18, fontWeight: "500", marginTop: 3 },
  notificationTime: { color: "#8B86A2", fontSize: 11.5, fontWeight: "600", marginTop: 4 },
  bottomNavWrapper: { position: "absolute", left: 18, right: 18, bottom: 18 },
  bottomNav: { height: 66, borderRadius: 30, backgroundColor: "rgba(255,255,255,0.88)", borderWidth: 1, borderColor: "rgba(255,255,255,0.95)", flexDirection: "row", alignItems: "center", justifyContent: "space-around", paddingHorizontal: 8 },
  navItem: { flex: 1 },
  navItemActive: { height: 52, borderRadius: 24, alignItems: "center", justifyContent: "center" },
  navItemInactive: { height: 52, alignItems: "center", justifyContent: "center" },
  navTextActive: { color: "#FFFFFF", fontSize: 10, fontWeight: "900", marginTop: 2 },
  navText: { color: "#5F5B7C", fontSize: 10, fontWeight: "700", marginTop: 2 },
});