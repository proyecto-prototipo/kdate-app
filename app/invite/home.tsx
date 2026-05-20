import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  FlatList,
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { useTheme } from "../../context/ThemeContext";

const activities = [
  { id: "dinner", title: "Cena", icon: "wine-outline" },
  { id: "coffee", title: "Café", icon: "cafe-outline" },
  { id: "walk", title: "Caminata", icon: "business-outline" },
  { id: "event", title: "Evento", icon: "ticket-outline" },
];

const suggestedProfiles = [
  {
    id: "1",
    name: "Valentina",
    age: 26,
    rating: 4.9,
    distance: "1.2 km",
    price: "S/ 80/h",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80",
  },
  {
    id: "2",
    name: "Camila",
    age: 24,
    rating: 4.8,
    distance: "2.4 km",
    price: "S/ 70/h",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&q=80",
  },
  {
    id: "3",
    name: "Sofía",
    age: 25,
    rating: 4.7,
    distance: "3.1 km",
    price: "S/ 90/h",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80",
  },
];

export default function InviteHomeScreen() {
  const insets = useSafeAreaInsets();

  const { theme } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(28)).current;
  const heroScale = useRef(new Animated.Value(0.96)).current;
  const bottomTranslate = useRef(new Animated.Value(28)).current;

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
            paddingBottom: 120,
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
                  <Text style={styles.modeText}>MODO INVITAR</Text>
                  <Text style={styles.greeting}>Hola, Daniel</Text>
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
                  onPress={() => router.push("/invite/notifications")}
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
              <PressableScale
                onPress={() => router.push("/invite/create-request")}
              >
                <LinearGradient
                  colors={["#686FF3", "#E85CA8"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.heroCard}
                >
                  <View style={styles.heroBadge}>
                    <Ionicons
                      name="sparkles-outline"
                      size={13}
                      color="#FFFFFF"
                    />
                    <Text style={styles.heroBadgeText}>
                      EXPERIENCIA PREMIUM
                    </Text>
                  </View>

                  <Text style={styles.heroTitle}>
                    Crea tu próxima cita en{"\n"}menos de 1 minuto
                  </Text>

                  <View style={styles.heroBottom}>
                    <Text style={styles.heroPrice}>
                      Tarifa sugerida desde S/ 80
                    </Text>

                    <View style={styles.addButton}>
                      <Ionicons name="add" size={30} color="#6B6EF6" />
                    </View>
                  </View>
                </LinearGradient>
              </PressableScale>
            </Animated.View>

            <View style={styles.activityRow}>
              {activities.map((activity, index) => (
                <AnimatedActivityCard
                  key={activity.id}
                  title={activity.title}
                  icon={activity.icon as keyof typeof Ionicons.glyphMap}
                  delay={index * 90}
                />
              ))}
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Sugeridos para ti</Text>
              <PressableScale onPress={() => {}}>
                <Text style={styles.seeAll}>Ver todos</Text>
              </PressableScale>
            </View>

            <FlatList
              data={suggestedProfiles}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.profileList}
              renderItem={({ item, index }) => (
                <AnimatedProfileCard profile={item} delay={index * 120} />
              )}
            />

            <Animated.View
              style={{ transform: [{ translateY: bottomTranslate }] }}
            >
              <View style={styles.lastDateCard}>
                <View>
                  <Text style={styles.lastDateLabel}>TU ÚLTIMA CITA</Text>

                  <View style={styles.lastDateContent}>
                    <Image
                      source={{ uri: suggestedProfiles[0].image }}
                      style={styles.lastDateAvatar}
                    />

                    <View style={styles.lastDateInfo}>
                      <Text style={styles.lastDateTitle}>
                        Cena gourmet con Valentina
                      </Text>
                      <Text style={styles.lastDateMeta}>
                        20 Abr · S/ 245 · ⭐ 5.0
                      </Text>
                    </View>

                    <PressableScale onPress={() => {}}>
                      <LinearGradient
                        colors={["#6E7DFF", "#E85CA8"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.repeatButton}
                      >
                        <Text style={styles.repeatText}>Repetir</Text>
                      </LinearGradient>
                    </PressableScale>
                  </View>
                </View>
              </View>
            </Animated.View>
          </Animated.View>
        </ScrollView>

        <BottomNav />
      </LinearGradient>
    </SafeAreaView>
  );
}

function AnimatedActivityCard({
  title,
  icon,
  delay,
}: {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  delay: number;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(18)).current;
  const scale = useRef(new Animated.Value(0.94)).current;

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
      <PressableScale onPress={() => router.push("/invite/create-request")}>
        <View style={styles.activityCard}>
          <LinearGradient
            colors={["#EEF1FF", "#FCE7F3"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.activityIcon}
          >
            <Ionicons name={icon} size={24} color="#6B6EF6" />
          </LinearGradient>

          <Text style={styles.activityText}>{title}</Text>
        </View>
      </PressableScale>
    </Animated.View>
  );
}

function AnimatedProfileCard({
  profile,
  delay,
}: {
  profile: {
    id: string;
    name: string;
    age: number;
    rating: number;
    distance: string;
    price: string;
    image: string;
  };
  delay: number;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(24)).current;
  const scale = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 420,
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
        opacity,
        transform: [{ translateY: translate }, { scale }],
      }}
    >
      <PressableScale onPress={() => router.push("/invite/companion-detail")}>
        <View style={styles.profileCard}>
          <ImageBackground
            source={{ uri: profile.image }}
            style={styles.profileImage}
            imageStyle={styles.profileImageStyle}
          >
            <LinearGradient
              colors={["rgba(0,0,0,0.05)", "rgba(0,0,0,0.55)"]}
              style={styles.profileOverlay}
            >
              <View style={styles.profileTopRow}>
                <View style={styles.verifiedBadge}>
                  <Ionicons
                    name="shield-checkmark-outline"
                    size={11}
                    color="#FFFFFF"
                  />
                  <Text style={styles.verifiedText}>Verificado</Text>
                </View>

                <View style={styles.onlineDot} />
              </View>

              <View>
                <Text style={styles.profileName}>
                  {profile.name}, {profile.age}
                </Text>

                <Text style={styles.distanceText}>📍 {profile.distance}</Text>
              </View>
            </LinearGradient>
          </ImageBackground>

          <View style={styles.profileFooter}>
            <Text style={styles.ratingText}>⭐ {profile.rating}</Text>
            <Text style={styles.priceText}>{profile.price}</Text>
          </View>
        </View>
      </PressableScale>
    </Animated.View>
  );
}

function BottomNav() {
  const insets = useSafeAreaInsets(); // Agrega esto
  const items = [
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
  heroCard: {
    width: "100%",
    minHeight: 164,
    borderRadius: 30,
    padding: 22,
    marginBottom: 16,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.18,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 6,
  },
  heroBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.24)",
    marginBottom: 13,
  },
  heroBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    lineHeight: 29,
    fontWeight: "900",
  },
  heroBottom: {
    marginTop: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heroPrice: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  addButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  activityRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 22,
  },
  activityCard: {
    height: 78,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.88)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
  },
  activityIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 5,
  },
  activityText: {
    color: "#17123B",
    fontSize: 11,
    fontWeight: "800",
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
  seeAll: {
    color: "#C25CE7",
    fontSize: 13,
    fontWeight: "800",
  },
  profileList: {
    gap: 12,
    paddingRight: 24,
    paddingBottom: 4,
  },
  profileCard: {
    width: 142,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.92)",
    marginRight: 12,
  },
  profileImage: {
    height: 170,
    justifyContent: "space-between",
  },
  profileImageStyle: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  profileOverlay: {
    flex: 1,
    padding: 8,
    justifyContent: "space-between",
  },
  profileTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 4,
    backgroundColor: "#A855F7",
    borderRadius: 999,
  },
  verifiedText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "900",
  },
  onlineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  profileName: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  distanceText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
    marginTop: 2,
  },
  profileFooter: {
    height: 36,
    paddingHorizontal: 9,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  ratingText: {
    color: "#17123B",
    fontSize: 11,
    fontWeight: "800",
  },
  priceText: {
    color: "#8B5CF6",
    fontSize: 11,
    fontWeight: "900",
  },
  lastDateCard: {
    marginTop: 18,
    padding: 18,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.78)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
  },
  lastDateLabel: {
    color: "#6F6D91",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  lastDateContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  lastDateAvatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    marginRight: 12,
  },
  lastDateInfo: {
    flex: 1,
  },
  lastDateTitle: {
    color: "#17123B",
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "900",
  },
  lastDateMeta: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 3,
  },
  repeatButton: {
    paddingHorizontal: 16,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  repeatText: {
    color: "#FFFFFF",
    fontSize: 12,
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
