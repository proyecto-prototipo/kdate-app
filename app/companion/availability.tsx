import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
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

const filters = ["Hoy", "Mañana", "Vie 25", "Sáb 26", "Semana"];

const scheduleItems = [
  {
    id: "1",
    filter: "Hoy",
    time: "18:00",
    endTime: "20:00",
    title: "Disponible",
    subtitle: "Hoy",
    status: "Libre",
    statusType: "free",
    icon: "checkmark-circle-outline",
  },
  {
    id: "2",
    filter: "Hoy",
    time: "20:00",
    endTime: "23:00",
    title: "Cena · Daniel R.",
    subtitle: "Hoy",
    status: "Reservado",
    statusType: "reserved",
    icon: "wine-outline",
  },
  {
    id: "3",
    filter: "Mañana",
    time: "10:00",
    endTime: "12:00",
    title: "Disponible",
    subtitle: "Mañana",
    status: "Libre",
    statusType: "free",
    icon: "checkmark-circle-outline",
  },
  {
    id: "4",
    filter: "Mañana",
    time: "16:30",
    endTime: "18:30",
    title: "Café · Mateo L.",
    subtitle: "Mañana",
    status: "Reservado",
    statusType: "reserved",
    icon: "cafe-outline",
  },
  {
    id: "5",
    filter: "Vie 25",
    time: "19:00",
    endTime: "23:00",
    title: "Evento corporativo",
    subtitle: "San Isidro",
    status: "Reservado",
    statusType: "reserved",
    icon: "business-outline",
  },
  {
    id: "6",
    filter: "Vie 25",
    time: "23:30",
    endTime: "01:00",
    title: "Disponible",
    subtitle: "Noche",
    status: "Libre",
    statusType: "free",
    icon: "moon-outline",
  },
  {
    id: "7",
    filter: "Sáb 26",
    time: "15:00",
    endTime: "17:00",
    title: "Disponible",
    subtitle: "Tarde libre",
    status: "Libre",
    statusType: "free",
    icon: "checkmark-circle-outline",
  },
  {
    id: "8",
    filter: "Sáb 26",
    time: "21:00",
    endTime: "01:00",
    title: "Concierto · Andrés V.",
    subtitle: "San Isidro",
    status: "Reservado",
    statusType: "reserved",
    icon: "musical-notes-outline",
  },
];

export default function CompanionAvailabilityScreen() {
  const insets = useSafeAreaInsets();

  const [activeFilter, setActiveFilter] = useState("Hoy");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(22)).current;
  const heroScale = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 420,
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

  const filteredItems = useMemo(() => {
    if (activeFilter === "Semana") {
      return scheduleItems;
    }

    return scheduleItems.filter((item) => item.filter === activeFilter);
  }, [activeFilter]);

  const reservedCount = filteredItems.filter(
    (item) => item.statusType === "reserved",
  ).length;

  const freeCount = filteredItems.filter(
    (item) => item.statusType === "free",
  ).length;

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
            paddingTop: insets.top + 16,
            paddingBottom: insets.bottom + 34,
            paddingHorizontal: 18,
          }}
        >
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: translateAnim }],
            }}
          >
            <View style={styles.header}>
              <Pressable onPress={() => router.back()}>
                <View style={styles.backButton}>
                  <Ionicons name="chevron-back" size={24} color="#17123B" />
                </View>
              </Pressable>

              <Text style={styles.headerTitle}>Mi agenda</Text>

              <View style={styles.headerPlaceholder} />
            </View>

            <Animated.View style={{ transform: [{ scale: heroScale }] }}>
              <View style={styles.summaryCard}>
                <LinearGradient
                  colors={["#EEF1FF", "#FCE7F3"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.summaryIcon}
                >
                  <Ionicons name="calendar-outline" size={22} color="#6E7DFF" />
                </LinearGradient>

                <View style={styles.summaryInfo}>
                  <Text style={styles.summaryTitle}>Próximos servicios</Text>
                  <Text style={styles.summaryText}>
                    {reservedCount} confirmados esta semana · {freeCount}{" "}
                    bloques libres
                  </Text>
                </View>
              </View>
            </Animated.View>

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
                        <Text style={styles.filterTextActive}>{filter}</Text>
                      </LinearGradient>
                    ) : (
                      <View style={styles.filterPill}>
                        <Text style={styles.filterText}>{filter}</Text>
                      </View>
                    )}
                  </PressableScale>
                );
              })}
            </ScrollView>

            <View style={styles.timelineCard}>
              {filteredItems.length > 0 ? (
                filteredItems.map((item, index) => (
                  <ScheduleCard key={item.id} item={item} delay={index * 90} />
                ))
              ) : (
                <View style={styles.emptyCard}>
                  <Ionicons
                    name="calendar-clear-outline"
                    size={30}
                    color="#8B5CF6"
                  />
                  <Text style={styles.emptyTitle}>Sin agenda programada</Text>
                  <Text style={styles.emptyText}>
                    No tienes servicios ni bloques disponibles para este día.
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.noticeCard}>
              <View style={styles.noticeIcon}>
                <Ionicons
                  name="information-circle-outline"
                  size={20}
                  color="#6E7DFF"
                />
              </View>

              <Text style={styles.noticeText}>
                Tu agenda se actualiza según tus reservas confirmadas y horarios
                disponibles. Mantén tu disponibilidad clara para recibir mejores
                solicitudes.
              </Text>
            </View>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function ScheduleCard({
  item,
  delay,
}: {
  item: {
    id: string;
    filter: string;
    time: string;
    endTime: string;
    title: string;
    subtitle: string;
    status: string;
    statusType: string;
    icon: string;
  };
  delay: number;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(18)).current;
  const scale = useRef(new Animated.Value(0.97)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 340,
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

  const isReserved = item.statusType === "reserved";

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY: translate }, { scale }],
      }}
    >
      <View style={styles.scheduleCard}>
        <View style={styles.timeBlock}>
          <Text style={styles.timeText}>{item.time}</Text>
          <Text style={styles.endTimeText}>a {item.endTime}</Text>
        </View>

        <View style={styles.verticalLine} />

        <View style={styles.scheduleIcon}>
          <Ionicons
            name={item.icon as keyof typeof Ionicons.glyphMap}
            size={18}
            color={isReserved ? "#8B5CF6" : "#10B981"}
          />
        </View>

        <View style={styles.scheduleInfo}>
          <Text style={styles.scheduleTitle}>{item.title}</Text>
          <Text style={styles.scheduleSubtitle}>{item.subtitle}</Text>
        </View>

        <View
          style={[
            styles.statusBadge,
            isReserved ? styles.reservedBadge : styles.freeBadge,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              isReserved ? styles.reservedText : styles.freeText,
            ]}
          >
            {item.status}
          </Text>
        </View>
      </View>
    </Animated.View>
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
  header: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.82)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
  },
  headerPlaceholder: {
    width: 42,
    height: 42,
  },
  summaryCard: {
    minHeight: 74,
    borderRadius: 27,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 3,
  },
  summaryIcon: {
    width: 44,
    height: 44,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  summaryInfo: {
    flex: 1,
  },
  summaryTitle: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "900",
  },
  summaryText: {
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 3,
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
    backgroundColor: "rgba(255,255,255,0.9)",
    alignItems: "center",
    justifyContent: "center",
  },
  filterTextActive: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  filterText: {
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "900",
  },
  timelineCard: {
    gap: 10,
  },
  scheduleCard: {
    minHeight: 78,
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#C56BE7",
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 2,
  },
  timeBlock: {
    width: 58,
  },
  timeText: {
    color: "#17123B",
    fontSize: 18,
    fontWeight: "900",
  },
  endTimeText: {
    color: "#6F6D91",
    fontSize: 10.5,
    fontWeight: "700",
    marginTop: 2,
  },
  verticalLine: {
    width: 4,
    height: 42,
    borderRadius: 999,
    backgroundColor: "#E8E0F3",
    marginRight: 12,
  },
  scheduleIcon: {
    width: 36,
    height: 36,
    borderRadius: 14,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  scheduleInfo: {
    flex: 1,
  },
  scheduleTitle: {
    color: "#17123B",
    fontSize: 14.5,
    fontWeight: "900",
  },
  scheduleSubtitle: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    marginTop: 3,
  },
  statusBadge: {
    minWidth: 64,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 9,
  },
  freeBadge: {
    backgroundColor: "#DDF8EA",
  },
  reservedBadge: {
    backgroundColor: "#E8D9FF",
  },
  statusText: {
    fontSize: 10.5,
    fontWeight: "900",
  },
  freeText: {
    color: "#10B981",
  },
  reservedText: {
    color: "#8B5CF6",
  },
  emptyCard: {
    minHeight: 150,
    borderRadius: 26,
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
    lineHeight: 17,
    textAlign: "center",
    marginTop: 5,
  },
  noticeCard: {
    marginTop: 14,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.72)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.9)",
    padding: 14,
    flexDirection: "row",
    gap: 10,
  },
  noticeIcon: {
    width: 34,
    height: 34,
    borderRadius: 14,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  noticeText: {
    flex: 1,
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 17,
  },
});
