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
  Switch,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";

// ---------------- Settings Menu Component ----------------
function SettingsMenu({
  visible,
  onClose,
  darkMode,
  setDarkMode,
  onLogout,
}: {
  visible: boolean;
  onClose: () => void;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  onLogout: () => void;
}) {
  if (!visible) return null;

  return (
    <Pressable style={styles.settingsOverlay} onPress={onClose}>
      <View style={[styles.settingsMenu, darkMode && styles.settingsMenuDark]}>
        <Text style={[styles.settingsTitle, darkMode && styles.settingsTitleDark]}>
          Configuración
        </Text>

        <View style={styles.settingsRow}>
          <Text style={[styles.settingsLabel, darkMode && styles.settingsLabelDark]}>
            Modo oscuro
          </Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>

        <Pressable style={styles.settingsRow}>
          <Ionicons
            name="notifications-outline"
            size={20}
            color={darkMode ? "#FFF" : "#17123B"}
          />
          <Text style={[styles.settingsLabel, darkMode && styles.settingsLabelDark]}>
            Notificaciones
          </Text>
        </Pressable>

        <Pressable style={styles.settingsRow} onPress={onLogout}>
          <Ionicons
            name="log-out-outline"
            size={20}
            color={darkMode ? "#FFF" : "#17123B"}
          />
          <Text style={[styles.settingsLabel, darkMode && styles.settingsLabelDark]}>
            Cerrar sesión
          </Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

// ---------------- Main Screen ----------------
export default function ModeScreen() {
  const insets = useSafeAreaInsets();
  const { darkMode, setDarkMode } = useTheme();

  const [settingsVisible, setSettingsVisible] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;
  const firstCardScale = useRef(new Animated.Value(0.96)).current;
  const secondCardScale = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 550,
          useNativeDriver: true,
        }),
        Animated.timing(translateAnim, {
          toValue: 0,
          duration: 550,
          useNativeDriver: true,
        }),
      ]),
      Animated.stagger(120, [
        Animated.spring(firstCardScale, {
          toValue: 1,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }),
        Animated.spring(secondCardScale, {
          toValue: 1,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [fadeAnim, translateAnim, firstCardScale, secondCardScale]);

  function handleLogout() {
    console.log("Cerrar sesión");
  }

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: darkMode ? "#121212" : "#F8F4FF" },
      ]}
      edges={["left", "right", "bottom"]}
    >
      <StatusBar
        barStyle={darkMode ? "light-content" : "dark-content"}
        translucent
        backgroundColor="transparent"
      />

      <LinearGradient
        colors={
          darkMode ? ["#222", "#333"] : ["#EEF1FF", "#F8F4FF", "#F8D9E6"]
        }
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingTop: insets.top + 18,
            paddingBottom: insets.bottom + 32,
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
            {/* Top Row */}
            <View style={styles.topRow}>
              <Image
                source={require("../../assets/images/kdate-logo.png")}
                style={styles.logo}
                resizeMode="cover"
              />

              <PressableScale onPress={() => setSettingsVisible(true)}>
                <View style={styles.settingsButton}>
                  <Ionicons
                    name="settings-outline"
                    size={22}
                    color={darkMode ? "#FFF" : "#5F5B7C"}
                  />
                </View>
              </PressableScale>
            </View>

            {/* Header */}
            <View style={styles.header}>
              <Text style={[styles.greeting, darkMode && { color: "#AAA" }]}>
                HOLA, CAMILA ✨
              </Text>

              <Text style={[styles.title, darkMode && { color: "#FFF" }]}>
                ¿Cómo usarás{"\n"}
                <Text style={styles.highlight}>Kdate</Text> hoy?
              </Text>

              <Text style={[styles.subtitle, darkMode && { color: "#CCC" }]}>
                Elige tu modo y empieza a vivir experiencias premium.
              </Text>
            </View>

            {/* Mode Cards */}
            <View style={styles.cardsContainer}>
              <Animated.View style={{ transform: [{ scale: firstCardScale }] }}>
                <ModeCard
                  type="invite"
                  title="Quiero invitar"
                  description="Crea una cita, recibe ofertas y vive una experiencia única."
                  icon="sparkles-outline"
                  chips={["Cita", "Pago seguro"]}
                  colors={
                    darkMode ? ["#4F6DF3", "#C56BE7"] : ["#4F6DF3", "#C56BE7"]
                  }
                  onPress={() => router.push("/invite/home")}
                />
              </Animated.View>

              <Animated.View style={{ transform: [{ scale: secondCardScale }] }}>
                <ModeCard
                  type="companion"
                  title="Quiero acompañar"
                  description="Recibe invitaciones, gana dinero y construye tu reputación."
                  icon="heart-circle-outline"
                  chips={["Solicitudes", "Ganancias", "Reseñas"]}
                  colors={
                    darkMode ? ["#F25EA0", "#C56BE7"] : ["#F25EA0", "#C56BE7"]
                  }
                  onPress={() => router.push("/companion/home")}
                />
              </Animated.View>
            </View>

            <Text style={[styles.footerText, darkMode && { color: "#AAA" }]}>
              Puedes cambiar de modo en cualquier momento desde tu perfil.
            </Text>
          </Animated.View>
        </ScrollView>
      </LinearGradient>

      {/* Settings Menu */}
      <SettingsMenu
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onLogout={handleLogout}
      />
    </SafeAreaView>
  );
}

// ---------------- ModeCard ----------------
function ModeCard({
  title,
  description,
  icon,
  chips,
  colors,
  onPress,
}: {
  type: "invite" | "companion";
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  chips: string[];
  colors: readonly [string, string];
  onPress: () => void;
}) {
  return (
    <PressableScale onPress={onPress}>
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.modeCard}
      >
        <View style={styles.cardTopRow}>
          <View style={styles.iconBubble}>
            <Ionicons name={icon} size={34} color="#FFFFFF" />
          </View>
          <Ionicons name="chevron-forward" size={30} color="#FFFFFF" />
        </View>

        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>

        <View style={styles.chipRow}>
          {chips.map((chip) => (
            <View key={chip} style={styles.chip}>
              <Text style={styles.chipText}>{chip}</Text>
            </View>
          ))}
        </View>
      </LinearGradient>
    </PressableScale>
  );
}

// ---------------- PressableScale ----------------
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
    Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 30, bounciness: 4 }).start();
  }
  function pressOut() {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 30, bounciness: 6 }).start();
  }

  return (
    <Animated.View style={[style, { transform: [{ scale }] }]}>
      <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut}>
        {children}
      </Pressable>
    </Animated.View>
  );
}

// ---------------- Styles ----------------
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8F4FF" },
  gradient: { flex: 1 },
  container: { width: "100%", paddingHorizontal: 28 },
  topRow: { width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 42 },
  logo: { width: 42, height: 42, borderRadius: 11, shadowColor: "#A855F7", shadowOpacity: 0.2, shadowRadius: 14, shadowOffset: { width: 0, height: 8 } },
  settingsButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: "rgba(255,255,255,0.72)", borderWidth: 1, borderColor: "rgba(230,230,240,0.9)", alignItems: "center", justifyContent: "center" },
  header: { marginBottom: 28 },
  greeting: { color: "#6F6D91", fontSize: 15, fontWeight: "900", letterSpacing: 0.6, marginBottom: 8 },
  title: { color: "#17123B", fontSize: 37, lineHeight: 42, fontWeight: "900", letterSpacing: -1, marginBottom: 14 },
  highlight: { color: "#C25CE7" },
  subtitle: { color: "#6F6D91", fontSize: 16, lineHeight: 24, fontWeight: "500", maxWidth: 330 },
  cardsContainer: { gap: 16 },
  modeCard: { width: "100%", minHeight: 260, borderRadius: 30, padding: 24, justifyContent: "space-between", shadowColor: "#8B5CF6", shadowOpacity: 0.18, shadowRadius: 22, shadowOffset: { width: 0, height: 12 }, elevation: 6 },
  cardTopRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  iconBubble: { width: 58, height: 58, borderRadius: 29, backgroundColor: "rgba(255,255,255,0.22)", alignItems: "center", justifyContent: "center" },
  cardTitle: { color: "#FFFFFF", fontSize: 31, lineHeight: 36, fontWeight: "900", marginTop: 28 },
  cardDescription: { color: "#FFFFFF", fontSize: 15, lineHeight: 22, fontWeight: "700", marginTop: 12, maxWidth: 300 },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 24 },
  chip: { backgroundColor: "rgba(255,255,255,0.24)", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999 },
  chipText: { color: "#FFFFFF", fontSize: 12, fontWeight: "800" },
  footerText: { color: "#6F6D91", fontSize: 12.5, lineHeight: 18, marginTop: 24, textAlign: "center", fontWeight: "600" },

  // Settings Menu
  settingsOverlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 },
  settingsMenu: { position: "absolute", top: 60, right: 16, width: 220, backgroundColor: "#FFF", borderRadius: 14, padding: 16, shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 10, elevation: 5 },
  settingsMenuDark: { backgroundColor: "#1C1C1E" },
  settingsTitle: { fontWeight: "900", fontSize: 16, marginBottom: 12, color: "#17123B" },
  settingsTitleDark: { color: "#FFF" },
  settingsRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  settingsLabel: { fontSize: 14, fontWeight: "600", color: "#17123B" },
  settingsLabelDark: { color: "#FFF" },
});