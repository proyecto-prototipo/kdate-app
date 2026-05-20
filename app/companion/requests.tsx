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

const requests = [
  {
    id: "1",
    name: "Daniel R.",
    activity: "Cena gourmet",
    icon: "wine-outline",
    date: "Hoy · 20:00",
    location: "San Isidro · 2.1 km",
    rating: "4.9",
    amount: "S/ 280",
    duration: "3h",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=90",
    urgent: false,
  },
  {
    id: "2",
    name: "Mateo L.",
    activity: "Café y caminata",
    icon: "cafe-outline",
    date: "Mañana · 16:30",
    location: "Miraflores · 0.8 km",
    rating: "4.7",
    amount: "S/ 140",
    duration: "2h",
    image:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&q=90",
    urgent: false,
  },
  {
    id: "3",
    name: "Luis G.",
    activity: "Evento corporativo",
    icon: "business-outline",
    date: "Sáb 26 · 19:00",
    location: "San Isidro · 3.3 km",
    rating: "4.8",
    amount: "S/ 480",
    duration: "4h",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=90",
    urgent: false,
  },
  {
    id: "4",
    name: "Sergio P.",
    activity: "Drinks rooftop",
    icon: "wine-outline",
    date: "Hoy · 22:00",
    location: "Miraflores · 1.5 km",
    rating: "4.6",
    amount: "S/ 220",
    duration: "2h",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=90",
    urgent: true,
  },
  {
    id: "5",
    name: "Andrés V.",
    activity: "Concierto",
    icon: "musical-notes-outline",
    date: "Vie 25 · 21:00",
    location: "San Isidro · 4.2 km",
    rating: "5",
    amount: "S/ 360",
    duration: "4h",
    image:
      "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=300&q=90",
    urgent: false,
  },
];

const filters = ["Todas", "Cerca", "Urgentes", "Mejor pagadas"];

export default function CompanionRequestsScreen() {
  const insets = useSafeAreaInsets();

  const [activeFilter, setActiveFilter] = useState("Todas");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(28)).current;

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
    ]).start();
  }, [fadeAnim, translateAnim]);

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
              <Text style={styles.title}>Solicitudes</Text>

              <PressableScale onPress={() => {}}>
                <View style={styles.filterButton}>
                  <Ionicons name="filter-outline" size={15} color="#5F5B7C" />
                  <Text style={styles.filterButtonText}>Filtrar</Text>
                </View>
              </PressableScale>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filtersRow}
            >
              {filters.map((filter) => {
                const isActive = filter === activeFilter;

                return (
                  <PressableScale
                    key={filter}
                    onPress={() => setActiveFilter(filter)}
                  >
                    {isActive ? (
                      <LinearGradient
                        colors={["#6E7DFF", "#E85CA8"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.filterPillActive}
                      >
                        <Text style={styles.filterPillTextActive}>
                          {filter}
                        </Text>
                      </LinearGradient>
                    ) : (
                      <View style={styles.filterPill}>
                        <Text style={styles.filterPillText}>{filter}</Text>
                      </View>
                    )}
                  </PressableScale>
                );
              })}
            </ScrollView>

            <View style={styles.list}>
              {requests.map((item, index) => (
                <RequestCard key={item.id} item={item} delay={index * 90} />
              ))}
            </View>
          </Animated.View>
        </ScrollView>

        <BottomNav />
      </LinearGradient>
    </SafeAreaView>
  );
}

function RequestCard({
  item,
  delay,
}: {
  item: {
    id: string;
    name: string;
    activity: string;
    icon: string;
    date: string;
    location: string;
    rating: string;
    amount: string;
    duration: string;
    image: string;
    urgent: boolean;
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
      <PressableScale onPress={() => router.push("/companion/requests")}>
        <View style={styles.requestCard}>
          <View style={styles.cardTop}>
            <View style={styles.personBlock}>
              <View>
                <Image source={{ uri: item.image }} style={styles.avatar} />

                <View style={styles.verifiedMini}>
                  <Ionicons name="shield-checkmark" size={10} color="#FFFFFF" />
                </View>
              </View>

              <View style={styles.requestInfo}>
                <Text style={styles.nameText}>{item.name}</Text>

                <View style={styles.activityRow}>
                  <Ionicons
                    name={item.icon as keyof typeof Ionicons.glyphMap}
                    size={15}
                    color="#6E7DFF"
                  />
                  <Text style={styles.activityText}>{item.activity}</Text>
                </View>

                <View style={styles.metaRow}>
                  <View style={styles.metaItem}>
                    <Ionicons
                      name="time-outline"
                      size={12}
                      color="#6F6D91"
                    />
                    <Text style={styles.metaText}>{item.date}</Text>
                  </View>

                  <View style={styles.metaItem}>
                    <Ionicons
                      name="location-outline"
                      size={12}
                      color="#6F6D91"
                    />
                    <Text style={styles.metaText}>{item.location}</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.priceBlock}>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={13} color="#F59E0B" />
                <Text style={styles.ratingText}>{item.rating}</Text>
              </View>

              <Text style={styles.amountText}>{item.amount}</Text>
              <Text style={styles.durationText}>{item.duration}</Text>
            </View>
          </View>

          <View style={styles.cardBottom}>
            {item.urgent ? (
              <View style={styles.urgentBadge}>
                <Ionicons name="flame-outline" size={12} color="#EF4444" />
                <Text style={styles.urgentText}>Urgente</Text>
              </View>
            ) : (
              <View />
            )}

            <View style={styles.actionsRow}>
              <PressableScale onPress={() => {}}>
                <View style={styles.counterButton}>
                  <Text style={styles.counterText}>Contraofertar</Text>
                </View>
              </PressableScale>

              <PressableScale onPress={() => {}}>
                <LinearGradient
                  colors={["#6E7DFF", "#E85CA8"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.acceptButton}
                >
                  <Text style={styles.acceptText}>Aceptar {item.amount}</Text>
                </LinearGradient>
              </PressableScale>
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

  const [activeIndex, setActiveIndex] = useState(1);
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
    marginBottom: 14,
  },
  title: {
    color: "#17123B",
    fontSize: 24,
    fontWeight: "900",
  },
  filterButton: {
    height: 34,
    paddingHorizontal: 10,
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  filterButtonText: {
    color: "#5F5B7C",
    fontSize: 12,
    fontWeight: "800",
  },
  filtersRow: {
    gap: 8,
    paddingBottom: 14,
  },
  filterPillActive: {
    height: 34,
    paddingHorizontal: 17,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  filterPill: {
    height: 34,
    paddingHorizontal: 17,
    borderRadius: 17,
    backgroundColor: "rgba(255,255,255,0.88)",
    alignItems: "center",
    justifyContent: "center",
  },
  filterPillTextActive: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  filterPillText: {
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "900",
  },
  list: {
    gap: 14,
  },
  requestCard: {
    minHeight: 126,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    padding: 14,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 9,
    },
    elevation: 4,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 13,
  },
  personBlock: {
    flex: 1,
    flexDirection: "row",
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginRight: 12,
  },
  verifiedMini: {
    position: "absolute",
    right: 8,
    bottom: 1,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  requestInfo: {
    flex: 1,
  },
  nameText: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 4,
  },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 6,
  },
  activityText: {
    color: "#8B5CF6",
    fontSize: 14,
    fontWeight: "900",
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  metaText: {
    color: "#6F6D91",
    fontSize: 10.5,
    fontWeight: "700",
  },
  priceBlock: {
    alignItems: "flex-end",
    marginLeft: 8,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 3,
  },
  ratingText: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "800",
  },
  amountText: {
    color: "#C25CE7",
    fontSize: 20,
    fontWeight: "900",
  },
  durationText: {
    color: "#6F6D91",
    fontSize: 10.5,
    fontWeight: "800",
    marginTop: 2,
  },
  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  urgentBadge: {
    height: 28,
    paddingHorizontal: 11,
    borderRadius: 14,
    backgroundColor: "#FFE2E2",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  urgentText: {
    color: "#EF4444",
    fontSize: 10.5,
    fontWeight: "900",
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  counterButton: {
    height: 36,
    paddingHorizontal: 15,
    borderRadius: 18,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  counterText: {
    color: "#17123B",
    fontSize: 11,
    fontWeight: "900",
  },
  acceptButton: {
    height: 36,
    paddingHorizontal: 15,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  acceptText: {
    color: "#FFFFFF",
    fontSize: 11,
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