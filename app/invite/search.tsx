import React, { useRef, useState } from "react";
import { 
  ScrollView, 
  View, 
  Text, 
  Pressable, 
  StyleSheet, 
  ImageBackground, 
  Animated 
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";

type Companion = {
  name: string;
  age: number;
  location: string;
  image: string;
  rating: number;
  price: number;
  verified: boolean;
};

const companions: Companion[] = [
  { name: "Valentina", age: 26, location: "Lima · Miraflores", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&q=90", rating: 4.9, price: 80, verified: true },
  { name: "Camila", age: 24, location: "Lima · Barranco", image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=900&q=90", rating: 4.8, price: 70, verified: true },
  { name: "Sofía", age: 28, location: "Lima · San Isidro", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=900&q=90", rating: 5, price: 110, verified: true },
  { name: "Andrés", age: 29, location: "Lima · Surco", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&q=90", rating: 4.7, price: 75, verified: true },
];

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const { theme, darkMode } = useTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={darkMode ? ["#121212", "#1A1A1A"] : ["#F0F4FF", "#FDF2F8"]}
        style={styles.mainGradient}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent, 
            { paddingBottom: insets.bottom + 120 } // espacio para navbar
          ]}
        >
          <View style={{ paddingTop: 20 }}>
            <Text style={[styles.headerTitle, { color: theme.text }]}>Explorar acompañantes</Text>
            <Text style={[styles.subTitle, { color: theme.subtext }]}>{companions.length} disponibles cerca de ti</Text>
          </View>

          <View style={styles.grid}>
            {companions.map((c) => (
              <Pressable
                key={c.name}
                style={styles.cardWrapper}
                onPress={() => router.push(`/invite/companion-detail?id=${c.name}`)}
              >
                <View style={[styles.cardContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
                  <ImageBackground 
                    source={{ uri: c.image }} 
                    style={styles.imageBackground}
                    imageStyle={styles.imageStyle}
                  >
                    <LinearGradient
                      colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.85)"]}
                      style={styles.imageOverlay}
                    >
                      {c.verified && (
                        <View style={styles.verifiedBadge}>
                          <Ionicons name="shield-checkmark" size={10} color="#FFF" />
                          <Text style={styles.verifiedText}>Verificado</Text>
                        </View>
                      )}
                      
                      <View style={styles.infoOverlay}>
                        <Text style={styles.nameText}>{c.name}, {c.age}</Text>
                        <Text style={styles.locationText}>{c.location}</Text>
                      </View>
                    </LinearGradient>
                  </ImageBackground>

                  <View style={styles.cardFooter}>
                    <View style={styles.ratingRow}>
                      <Ionicons name="star" size={14} color="#F59E0B" />
                      <Text style={[styles.ratingValue, { color: theme.text }]}>{c.rating}</Text>
                    </View>
                    <Text style={styles.priceText}>S/ {c.price}</Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </ScrollView>

        {/* ---------------- Navbar Inferior ---------------- */}
        <BottomNav />
      </LinearGradient>
    </SafeAreaView>
  );
}

// ======================== NAVBAR DEL HOME ========================
function BottomNav() {
  const insets = useSafeAreaInsets();
  const items = [
    { label: "Inicio", icon: "home-outline", route: "/invite/home" },
    { label: "Buscar", icon: "search-outline", route: "/invite/search" },
    { label: "Chat", icon: "chatbubble-outline", route: "/invite/chat" },
    { label: "Avisos", icon: "notifications-outline", route: "/invite/notifications" },
    { label: "Perfil", icon: "person-outline", route: "/invite/profile" },
  ];

  const [activeIndex, setActiveIndex] = useState(1); // Buscar es el activo en esta pantalla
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

// ======================== BOTON ESCALA ========================
function PressableScale({ children, onPress, style }: { children: React.ReactNode; onPress?: () => void; style?: object }) {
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
  safeArea: { flex: 1 },
  mainGradient: { flex: 1 },
  scrollContent: { paddingHorizontal: 20 },
  headerTitle: { fontSize: 30, fontWeight: "900", letterSpacing: -0.5, marginBottom: 4 },
  subTitle: { fontSize: 16, fontWeight: "600", marginBottom: 24 },

  grid: { 
    flexDirection: "row", 
    flexWrap: "wrap", 
    justifyContent: "space-between",
  },
  cardWrapper: { width: "48%", marginBottom: 20 },
  cardContainer: { borderRadius: 24, overflow: "hidden", borderWidth: 1, elevation: 4, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  imageBackground: { width: "100%", height: 210, justifyContent: "flex-end" },
  imageStyle: { borderRadius: 0 },
  imageOverlay: { flex: 1, padding: 12, justifyContent: "space-between" },
  verifiedBadge: { flexDirection: "row", alignItems: "center", alignSelf: "flex-start", backgroundColor: "#6366F1", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 20, gap: 4 },
  verifiedText: { color: "#FFF", fontSize: 10, fontWeight: "800" },
  infoOverlay: { marginBottom: 2 },
  nameText: { color: "#FFF", fontSize: 18, fontWeight: "900" },
  locationText: { color: "rgba(255,255,255,0.85)", fontSize: 11, fontWeight: "600" },
  cardFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 12, paddingVertical: 12 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  ratingValue: { fontSize: 14, fontWeight: "800" },
  priceText: { fontSize: 14, fontWeight: "900", color: "#C25CE7" },

  bottomNavWrapper: { position: "absolute", left: 18, right: 18, bottom: 18 },
  bottomNav: { height: 66, borderRadius: 30, backgroundColor: "rgba(255,255,255,0.88)", borderWidth: 1, borderColor: "rgba(255,255,255,0.95)", flexDirection: "row", alignItems: "center", justifyContent: "space-around", paddingHorizontal: 8 },
  navItem: { flex: 1 },
  navItemActive: { height: 52, borderRadius: 24, alignItems: "center", justifyContent: "center" },
  navItemInactive: { height: 52, alignItems: "center", justifyContent: "center" },
  navTextActive: { color: "#FFFFFF", fontSize: 10, fontWeight: "900", marginTop: 2 },
  navText: { color: "#5F5B7C", fontSize: 10, fontWeight: "700", marginTop: 2 },
});