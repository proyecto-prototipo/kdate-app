import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Image,
  Modal,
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
    limitSeconds: 28,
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
    limitSeconds: 24,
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
    limitSeconds: 35,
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
    limitSeconds: 16,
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
    limitSeconds: 30,
  },
];

const filters = ["Todas", "Cerca", "Urgentes", "Mejor pagadas"];

export default function CompanionRequestsScreen() {
  const insets = useSafeAreaInsets();

  const [activeFilter, setActiveFilter] = useState("Todas");
  const [acceptedRequest, setAcceptedRequest] = useState<any>(null);
  const [expiredNotice, setExpiredNotice] = useState("");
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);

  const [remainingTimes, setRemainingTimes] = useState<Record<string, number>>(
    () =>
      requests.reduce(
        (acc, item) => {
          acc[item.id] = item.limitSeconds;
          return acc;
        },
        {} as Record<string, number>,
      ),
  );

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

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTimes((prev) => {
        const next = { ...prev };

        requests.forEach((item) => {
          if (hiddenIds.includes(item.id)) return;

          const current = next[item.id] ?? item.limitSeconds;

          if (current > 0) {
            next[item.id] = current - 1;
          }
        });

        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [hiddenIds]);

  useEffect(() => {
    const expiredItems = requests.filter((item) => {
      const remaining = remainingTimes[item.id] ?? item.limitSeconds;
      return remaining <= 0 && !hiddenIds.includes(item.id);
    });

    if (expiredItems.length > 0) {
      setHiddenIds((prev) => [...prev, ...expiredItems.map((item) => item.id)]);

      setExpiredNotice(
        `${expiredItems.length} solicitud${
          expiredItems.length > 1 ? "es expiraron" : " expiró"
        } por falta de respuesta.`,
      );

      setTimeout(() => {
        setExpiredNotice("");
      }, 2600);
    }
  }, [remainingTimes, hiddenIds]);

  function getDistanceKm(location: string) {
    const match = location.match(/(\d+(\.\d+)?)\s*km/);
    return match ? Number(match[1]) : 999;
  }

  function getAmountNumber(amount: string) {
    return Number(amount.replace("S/", "").trim());
  }

  const filteredRequests = useMemo(() => {
    return requests
      .filter((item) => !hiddenIds.includes(item.id))
      .filter((item) => {
        if (activeFilter === "Todas") {
          return true;
        }

        if (activeFilter === "Cerca") {
          return getDistanceKm(item.location) <= 2;
        }

        if (activeFilter === "Urgentes") {
          return item.urgent === true;
        }

        if (activeFilter === "Mejor pagadas") {
          return true;
        }

        return true;
      })
      .sort((a, b) => {
        if (activeFilter === "Mejor pagadas") {
          return getAmountNumber(b.amount) - getAmountNumber(a.amount);
        }

        if (activeFilter === "Cerca") {
          return getDistanceKm(a.location) - getDistanceKm(b.location);
        }

        return 0;
      });
  }, [activeFilter, hiddenIds]);

  function handleAccept(item: any) {
    setHiddenIds((prev) => Array.from(new Set([...prev, item.id])));
    setAcceptedRequest(item);
  }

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
                <Text style={styles.title}>Solicitudes</Text>
                <Text style={styles.subtitle}>
                  Responde antes de que expire la oferta
                </Text>
              </View>

              <PressableScale onPress={() => {}}>
                <View style={styles.filterButton}>
                  <Ionicons name="flash-outline" size={15} color="#E85CA8" />
                  <Text style={styles.filterButtonText}>En vivo</Text>
                </View>
              </PressableScale>
            </View>

            {expiredNotice ? (
              <View style={styles.expiredNotice}>
                <Ionicons name="hourglass-outline" size={18} color="#EF4444" />
                <Text style={styles.expiredNoticeText}>{expiredNotice}</Text>
              </View>
            ) : null}

            <View style={styles.liveNotice}>
              <Ionicons name="timer-outline" size={20} color="#6E7DFF" />
              <Text style={styles.liveNoticeText}>
                Cada solicitud tiene pocos segundos para ser aceptada o
                contraofertada. Si el tiempo termina, desaparecerá
                automáticamente.
              </Text>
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
              {filteredRequests.length > 0 ? (
                filteredRequests.map((item, index) => (
                  <RequestCard
                    key={item.id}
                    item={item}
                    delay={index * 90}
                    remainingSeconds={
                      remainingTimes[item.id] ?? item.limitSeconds
                    }
                    onAccept={() => handleAccept(item)}
                  />
                ))
              ) : (
                <View style={styles.emptyCard}>
                  <Ionicons
                    name="hourglass-outline"
                    size={30}
                    color="#8B5CF6"
                  />
                  <Text style={styles.emptyTitle}>
                    No hay solicitudes activas
                  </Text>
                  <Text style={styles.emptyText}>
                    Las solicitudes expiradas desaparecen automáticamente.
                    Espera nuevas oportunidades en tiempo real.
                  </Text>
                </View>
              )}
            </View>
          </Animated.View>
        </ScrollView>

        <AcceptedRequestModal
          item={acceptedRequest}
          onClose={() => setAcceptedRequest(null)}
          onGoToChat={() => {
            setAcceptedRequest(null);
            router.push("/companion/chat");
          }}
        />

        <BottomNav />
      </LinearGradient>
    </SafeAreaView>
  );
}

function RequestCard({
  item,
  delay,
  remainingSeconds,
  onAccept,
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
    limitSeconds: number;
  };
  delay: number;
  remainingSeconds: number;
  onAccept: () => void;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(22)).current;
  const scale = useRef(new Animated.Value(0.96)).current;
  const pulse = useRef(new Animated.Value(1)).current;

  const progressPercent = Math.max(
    0,
    Math.min(100, (remainingSeconds / item.limitSeconds) * 100),
  );

  const isEnding = remainingSeconds <= 8;
  const isUrgentVisual = item.urgent || isEnding;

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

  useEffect(() => {
    if (!isEnding) {
      pulse.setValue(1);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.025,
          duration: 420,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 420,
          useNativeDriver: true,
        }),
      ]),
    );

    loop.start();

    return () => loop.stop();
  }, [isEnding, pulse]);

  function goToDetail() {
    router.push({
      pathname: "/companion/request-detail",
      params: {
        name: item.name,
        activity: item.activity,
        date: item.date,
        duration: item.duration,
        location: item.location,
        rating: item.rating,
        amount: item.amount,
        image: item.image,
      },
    });
  }

  function goToCounterOffer() {
    router.push({
      pathname: "/companion/counter-offer",
      params: {
        name: item.name,
        activity: item.activity,
        date: item.date,
        duration: item.duration,
        location: item.location,
        rating: item.rating,
        amount: item.amount,
        image: item.image,
        venue: "Astrid & Gastón",
      },
    });
  }

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY: translate }, { scale }, { scale: pulse }],
      }}
    >
      <View
        style={[styles.requestCard, isUrgentVisual && styles.requestCardHot]}
      >
        <View style={styles.liveTimerTop}>
          <View style={styles.liveTimerLeft}>
            <Ionicons
              name={isEnding ? "flash" : "timer-outline"}
              size={14}
              color={isEnding ? "#EF4444" : "#8B5CF6"}
            />
            <Text
              style={[styles.liveTimerText, isEnding && { color: "#EF4444" }]}
            >
              {isEnding
                ? `Últimos ${remainingSeconds}s`
                : `Expira en ${remainingSeconds}s`}
            </Text>
          </View>

          <View
            style={[
              styles.liveTag,
              isEnding ? styles.liveTagDanger : styles.liveTagNormal,
            ]}
          >
            <Text
              style={[styles.liveTagText, isEnding && { color: "#EF4444" }]}
            >
              Respuesta rápida
            </Text>
          </View>
        </View>

        <View style={styles.timeTrack}>
          <LinearGradient
            colors={isEnding ? ["#EF4444", "#F59E0B"] : ["#6E7DFF", "#E85CA8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.timeFill, { width: `${progressPercent}%` }]}
          />
        </View>

        <PressableScale onPress={goToDetail}>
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
                    <Ionicons name="time-outline" size={12} color="#6F6D91" />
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
        </PressableScale>

        <View style={styles.cardBottom}>
          {item.urgent || isEnding ? (
            <View style={styles.urgentBadge}>
              <Ionicons name="flame-outline" size={12} color="#EF4444" />
              <Text style={styles.urgentText}>
                {isEnding ? "Por vencer" : "Urgente"}
              </Text>
            </View>
          ) : (
            <View style={styles.normalBadge}>
              <Ionicons name="radio-outline" size={12} color="#10B981" />
              <Text style={styles.normalText}>Activa</Text>
            </View>
          )}

          <View style={styles.actionsRow}>
            <PressableScale onPress={goToCounterOffer}>
              <View style={styles.counterButton}>
                <Text style={styles.counterText}>Contraofertar</Text>
              </View>
            </PressableScale>

            <PressableScale onPress={onAccept}>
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
    </Animated.View>
  );
}

function AcceptedRequestModal({
  item,
  onClose,
  onGoToChat,
}: {
  item: any;
  onClose: () => void;
  onGoToChat: () => void;
}) {
  if (!item) return null;

  return (
    <Modal transparent visible={!!item} animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.acceptedModalCard}>
          <LinearGradient
            colors={["#6E7DFF", "#E85CA8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.acceptedIconCircle}
          >
            <Ionicons
              name="checkmark-circle-outline"
              size={42}
              color="#FFFFFF"
            />
          </LinearGradient>

          <Text style={styles.acceptedTitle}>Solicitud aceptada</Text>

          <Text style={styles.acceptedSubtitle}>
            Aceptaste la solicitud de {item.name} para {item.activity}. Ahora
            pueden coordinar los últimos detalles por el chat.
          </Text>

          <View style={styles.acceptedInfoBox}>
            <View style={styles.acceptedInfoRow}>
              <Ionicons name="calendar-outline" size={17} color="#6E7DFF" />
              <Text style={styles.acceptedInfoText}>{item.date}</Text>
            </View>

            <View style={styles.acceptedInfoRow}>
              <Ionicons name="location-outline" size={17} color="#6E7DFF" />
              <Text style={styles.acceptedInfoText}>{item.location}</Text>
            </View>

            <View style={styles.acceptedInfoRow}>
              <Ionicons name="cash-outline" size={17} color="#6E7DFF" />
              <Text style={styles.acceptedInfoText}>
                {item.amount} · {item.duration}
              </Text>
            </View>
          </View>

          <PressableScale onPress={onGoToChat} style={{ width: "100%" }}>
            <LinearGradient
              colors={["#6E7DFF", "#E85CA8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.modalPrimaryButton}
            >
              <Ionicons name="chatbubble-outline" size={18} color="#FFFFFF" />
              <Text style={styles.modalPrimaryText}>Ir al chat</Text>
            </LinearGradient>
          </PressableScale>

          <PressableScale onPress={onClose}>
            <View style={styles.modalSecondaryButton}>
              <Text style={styles.modalSecondaryText}>
                Seguir viendo solicitudes
              </Text>
            </View>
          </PressableScale>
        </View>
      </View>
    </Modal>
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
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  title: {
    color: "#17123B",
    fontSize: 24,
    fontWeight: "900",
  },
  subtitle: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "700",
    marginTop: 2,
  },
  filterButton: {
    height: 34,
    paddingHorizontal: 10,
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.82)",
  },
  filterButtonText: {
    color: "#5F5B7C",
    fontSize: 12,
    fontWeight: "800",
  },
  expiredNotice: {
    borderRadius: 22,
    backgroundColor: "#FFE2E2",
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 12,
  },
  expiredNoticeText: {
    flex: 1,
    color: "#EF4444",
    fontSize: 12,
    fontWeight: "900",
    lineHeight: 17,
  },
  liveNotice: {
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.78)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 12,
    flexDirection: "row",
    gap: 9,
    marginBottom: 13,
  },
  liveNoticeText: {
    flex: 1,
    color: "#6F6D91",
    fontSize: 11.5,
    lineHeight: 17,
    fontWeight: "600",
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
  emptyCard: {
    minHeight: 170,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  emptyTitle: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
    marginTop: 10,
  },
  emptyText: {
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 5,
    lineHeight: 17,
  },
  requestCard: {
    minHeight: 154,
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
  requestCardHot: {
    borderColor: "rgba(232,92,168,0.28)",
  },
  liveTimerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 8,
  },
  liveTimerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  liveTimerText: {
    color: "#8B5CF6",
    fontSize: 11,
    fontWeight: "900",
  },
  liveTag: {
    height: 24,
    paddingHorizontal: 9,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  liveTagNormal: {
    backgroundColor: "#F4F3FF",
  },
  liveTagDanger: {
    backgroundColor: "#FFE2E2",
  },
  liveTagText: {
    color: "#8B5CF6",
    fontSize: 9.5,
    fontWeight: "900",
  },
  timeTrack: {
    height: 7,
    borderRadius: 999,
    backgroundColor: "#EEEAF7",
    overflow: "hidden",
    marginBottom: 13,
  },
  timeFill: {
    height: "100%",
    borderRadius: 999,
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
  normalBadge: {
    height: 28,
    paddingHorizontal: 11,
    borderRadius: 14,
    backgroundColor: "#DDF8EA",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  normalText: {
    color: "#10B981",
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
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(23,18,59,0.42)",
    justifyContent: "center",
    paddingHorizontal: 22,
  },
  acceptedModalCard: {
    borderRadius: 32,
    backgroundColor: "#FFFFFF",
    padding: 22,
    alignItems: "center",
    shadowColor: "#A855F7",
    shadowOpacity: 0.18,
    shadowRadius: 24,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 8,
  },
  acceptedIconCircle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  acceptedTitle: {
    color: "#17123B",
    fontSize: 22,
    fontWeight: "900",
    textAlign: "center",
  },
  acceptedSubtitle: {
    color: "#6F6D91",
    fontSize: 13,
    fontWeight: "600",
    lineHeight: 19,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 16,
  },
  acceptedInfoBox: {
    width: "100%",
    borderRadius: 22,
    backgroundColor: "#F8F4FF",
    padding: 14,
    marginBottom: 16,
    gap: 10,
  },
  acceptedInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  acceptedInfoText: {
    color: "#17123B",
    fontSize: 12.5,
    fontWeight: "800",
    flex: 1,
  },
  modalPrimaryButton: {
    width: "100%",
    height: 52,
    borderRadius: 26,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  modalPrimaryText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  modalSecondaryButton: {
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  modalSecondaryText: {
    color: "#6F6D91",
    fontSize: 13,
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
