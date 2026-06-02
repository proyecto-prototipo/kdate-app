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
  Switch,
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

const initialAvailability = [
  {
    id: "mon",
    day: "Lunes",
    short: "L",
    enabled: true,
    start: "18:00",
    end: "23:00",
  },
  {
    id: "tue",
    day: "Martes",
    short: "M",
    enabled: true,
    start: "18:00",
    end: "23:00",
  },
  {
    id: "wed",
    day: "Miércoles",
    short: "X",
    enabled: true,
    start: "17:00",
    end: "22:00",
  },
  {
    id: "thu",
    day: "Jueves",
    short: "J",
    enabled: true,
    start: "18:00",
    end: "23:30",
  },
  {
    id: "fri",
    day: "Viernes",
    short: "V",
    enabled: true,
    start: "19:00",
    end: "01:00",
  },
  {
    id: "sat",
    day: "Sábado",
    short: "S",
    enabled: true,
    start: "15:00",
    end: "01:00",
  },
  {
    id: "sun",
    day: "Domingo",
    short: "D",
    enabled: false,
    start: "16:00",
    end: "21:00",
  },
];

type AvailabilityDay = {
  id: string;
  day: string;
  short: string;
  enabled: boolean;
  start: string;
  end: string;
};

export default function CompanionAvailabilityScreen() {
  const insets = useSafeAreaInsets();

  const [activeTab, setActiveTab] = useState<"agenda" | "availability">(
    "agenda",
  );
  const [activeFilter, setActiveFilter] = useState("Hoy");
  const [availability, setAvailability] =
    useState<AvailabilityDay[]>(initialAvailability);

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

  const activeDays = availability.filter((item) => item.enabled).length;

  function toggleDay(id: string) {
    setAvailability((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item,
      ),
    );
  }

  function applyPreset(type: "weekdays" | "weekend" | "all") {
    setAvailability((prev) =>
      prev.map((item) => {
        const isWeekend = item.id === "sat" || item.id === "sun";

        if (type === "weekdays") {
          return { ...item, enabled: !isWeekend };
        }

        if (type === "weekend") {
          return { ...item, enabled: isWeekend };
        }

        return { ...item, enabled: true };
      }),
    );
  }

  function adjustHour(
    id: string,
    field: "start" | "end",
    direction: "minus" | "plus",
  ) {
    setAvailability((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        const current = timeToMinutes(item[field]);
        const next = direction === "plus" ? current + 30 : current - 30;

        return {
          ...item,
          [field]: minutesToTime(next),
        };
      }),
    );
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

            <View style={styles.tabsCard}>
              <PressableScale
                onPress={() => setActiveTab("agenda")}
                style={styles.tabItem}
              >
                {activeTab === "agenda" ? (
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.tabActive}
                  >
                    <Ionicons
                      name="calendar-outline"
                      size={17}
                      color="#FFFFFF"
                    />
                    <Text style={styles.tabTextActive}>Agenda</Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.tabInactive}>
                    <Ionicons
                      name="calendar-outline"
                      size={17}
                      color="#6F6D91"
                    />
                    <Text style={styles.tabText}>Agenda</Text>
                  </View>
                )}
              </PressableScale>

              <PressableScale
                onPress={() => setActiveTab("availability")}
                style={styles.tabItem}
              >
                {activeTab === "availability" ? (
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.tabActive}
                  >
                    <Ionicons name="time-outline" size={17} color="#FFFFFF" />
                    <Text style={styles.tabTextActive}>Disponibilidad</Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.tabInactive}>
                    <Ionicons name="time-outline" size={17} color="#6F6D91" />
                    <Text style={styles.tabText}>Disponibilidad</Text>
                  </View>
                )}
              </PressableScale>
            </View>

            {activeTab === "agenda" ? (
              <>
                <Animated.View style={{ transform: [{ scale: heroScale }] }}>
                  <View style={styles.summaryCard}>
                    <LinearGradient
                      colors={["#EEF1FF", "#FCE7F3"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.summaryIcon}
                    >
                      <Ionicons
                        name="calendar-outline"
                        size={22}
                        color="#6E7DFF"
                      />
                    </LinearGradient>

                    <View style={styles.summaryInfo}>
                      <Text style={styles.summaryTitle}>
                        Próximos servicios
                      </Text>
                      <Text style={styles.summaryText}>
                        {reservedCount} confirmados · {freeCount} bloques libres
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
                            <Text style={styles.filterTextActive}>
                              {filter}
                            </Text>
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
                      <ScheduleCard
                        key={item.id}
                        item={item}
                        delay={index * 90}
                      />
                    ))
                  ) : (
                    <View style={styles.emptyCard}>
                      <Ionicons
                        name="calendar-clear-outline"
                        size={30}
                        color="#8B5CF6"
                      />
                      <Text style={styles.emptyTitle}>
                        Sin agenda programada
                      </Text>
                      <Text style={styles.emptyText}>
                        No tienes servicios ni bloques disponibles para este
                        día.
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
                    Tu agenda se actualiza según tus reservas confirmadas y
                    horarios disponibles.
                  </Text>
                </View>
              </>
            ) : (
              <>
                <Animated.View style={{ transform: [{ scale: heroScale }] }}>
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.availabilityHero}
                  >
                    <View>
                      <Text style={styles.heroLabel}>HORARIO SEMANAL</Text>
                      <Text style={styles.heroTitle}>
                        {activeDays} días activos
                      </Text>
                      <Text style={styles.heroSubtitle}>
                        Configura cuándo deseas recibir solicitudes.
                      </Text>
                    </View>

                    <View style={styles.heroIcon}>
                      <Ionicons
                        name="calendar-number-outline"
                        size={28}
                        color="#FFFFFF"
                      />
                    </View>
                  </LinearGradient>
                </Animated.View>

                <View style={styles.weekPreview}>
                  {availability.map((item) => (
                    <View
                      key={item.id}
                      style={[
                        styles.weekDayPill,
                        item.enabled && styles.weekDayPillActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.weekDayText,
                          item.enabled && styles.weekDayTextActive,
                        ]}
                      >
                        {item.short}
                      </Text>
                    </View>
                  ))}
                </View>

                <View style={styles.presetsRow}>
                  <PressableScale onPress={() => applyPreset("weekdays")}>
                    <View style={styles.presetButton}>
                      <Text style={styles.presetText}>Lun-Vie</Text>
                    </View>
                  </PressableScale>

                  <PressableScale onPress={() => applyPreset("weekend")}>
                    <View style={styles.presetButton}>
                      <Text style={styles.presetText}>Fin de semana</Text>
                    </View>
                  </PressableScale>

                  <PressableScale onPress={() => applyPreset("all")}>
                    <LinearGradient
                      colors={["#6E7DFF", "#E85CA8"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.presetButtonActive}
                    >
                      <Text style={styles.presetTextActive}>Todos</Text>
                    </LinearGradient>
                  </PressableScale>
                </View>

                <View style={styles.availabilityList}>
                  {availability.map((item, index) => (
                    <AvailabilityDayCard
                      key={item.id}
                      item={item}
                      delay={index * 70}
                      onToggle={() => toggleDay(item.id)}
                      onAdjustStartMinus={() =>
                        adjustHour(item.id, "start", "minus")
                      }
                      onAdjustStartPlus={() =>
                        adjustHour(item.id, "start", "plus")
                      }
                      onAdjustEndMinus={() =>
                        adjustHour(item.id, "end", "minus")
                      }
                      onAdjustEndPlus={() => adjustHour(item.id, "end", "plus")}
                    />
                  ))}
                </View>

                <View style={styles.noticeCard}>
                  <View style={styles.noticeIcon}>
                    <Ionicons
                      name="shield-checkmark-outline"
                      size={20}
                      color="#6E7DFF"
                    />
                  </View>

                  <Text style={styles.noticeText}>
                    Los horarios activos serán visibles para nuevas solicitudes.
                    Puedes cambiar tu disponibilidad cuando lo necesites.
                  </Text>
                </View>
              </>
            )}
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function AvailabilityDayCard({
  item,
  delay,
  onToggle,
  onAdjustStartMinus,
  onAdjustStartPlus,
  onAdjustEndMinus,
  onAdjustEndPlus,
}: {
  item: AvailabilityDay;
  delay: number;
  onToggle: () => void;
  onAdjustStartMinus: () => void;
  onAdjustStartPlus: () => void;
  onAdjustEndMinus: () => void;
  onAdjustEndPlus: () => void;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(16)).current;
  const scale = useRef(new Animated.Value(0.97)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 320,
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
      <View style={[styles.dayCard, !item.enabled && styles.dayCardDisabled]}>
        <View style={styles.dayHeader}>
          <View style={styles.dayLeft}>
            <LinearGradient
              colors={
                item.enabled ? ["#6E7DFF", "#E85CA8"] : ["#EEEAF7", "#F4F3FF"]
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.dayIcon}
            >
              <Text
                style={[styles.dayShort, !item.enabled && { color: "#8B86A2" }]}
              >
                {item.short}
              </Text>
            </LinearGradient>

            <View>
              <Text style={styles.dayTitle}>{item.day}</Text>
              <Text style={styles.daySubtitle}>
                {item.enabled ? `${item.start} a ${item.end}` : "No disponible"}
              </Text>
            </View>
          </View>

          <Switch
            value={item.enabled}
            onValueChange={onToggle}
            trackColor={{ false: "#E5E1EF", true: "#D9C8FF" }}
            thumbColor={item.enabled ? "#8B5CF6" : "#FFFFFF"}
          />
        </View>

        {item.enabled ? (
          <View style={styles.timeEditor}>
            <TimeControl
              label="Inicio"
              value={item.start}
              onMinus={onAdjustStartMinus}
              onPlus={onAdjustStartPlus}
            />

            <View style={styles.timeDivider}>
              <Ionicons
                name="arrow-forward-outline"
                size={18}
                color="#8B86A2"
              />
            </View>

            <TimeControl
              label="Fin"
              value={item.end}
              onMinus={onAdjustEndMinus}
              onPlus={onAdjustEndPlus}
            />
          </View>
        ) : null}
      </View>
    </Animated.View>
  );
}

function TimeControl({
  label,
  value,
  onMinus,
  onPlus,
}: {
  label: string;
  value: string;
  onMinus: () => void;
  onPlus: () => void;
}) {
  return (
    <View style={styles.timeControl}>
      <Text style={styles.timeControlLabel}>{label}</Text>

      <View style={styles.timeControlBox}>
        <PressableScale onPress={onMinus}>
          <View style={styles.timeButton}>
            <Ionicons name="remove" size={16} color="#6E7DFF" />
          </View>
        </PressableScale>

        <Text style={styles.timeValue}>{value}</Text>

        <PressableScale onPress={onPlus}>
          <View style={styles.timeButton}>
            <Ionicons name="add" size={16} color="#6E7DFF" />
          </View>
        </PressableScale>
      </View>
    </View>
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

function timeToMinutes(time: string) {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

function minutesToTime(total: number) {
  const dayMinutes = 24 * 60;
  const normalized = ((total % dayMinutes) + dayMinutes) % dayMinutes;
  const hour = Math.floor(normalized / 60);
  const minute = normalized % 60;

  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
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
    marginBottom: 14,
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
  tabsCard: {
    height: 54,
    borderRadius: 27,
    backgroundColor: "rgba(255,255,255,0.72)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    flexDirection: "row",
    alignItems: "center",
    padding: 5,
    marginBottom: 14,
  },
  tabItem: {
    flex: 1,
  },
  tabActive: {
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
  },
  tabInactive: {
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
  },
  tabTextActive: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  tabText: {
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "900",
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
  availabilityHero: {
    minHeight: 130,
    borderRadius: 30,
    padding: 20,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heroLabel: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "900",
    marginTop: 5,
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 12.5,
    fontWeight: "700",
    marginTop: 4,
    maxWidth: 210,
  },
  heroIcon: {
    width: 54,
    height: 54,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  weekPreview: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
  },
  weekDayPill: {
    flex: 1,
    height: 42,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.82)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    alignItems: "center",
    justifyContent: "center",
  },
  weekDayPillActive: {
    backgroundColor: "#F4E8FF",
    borderColor: "rgba(139,92,246,0.25)",
  },
  weekDayText: {
    color: "#8B86A2",
    fontSize: 12,
    fontWeight: "900",
  },
  weekDayTextActive: {
    color: "#8B5CF6",
  },
  presetsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
  },
  presetButton: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.9)",
    alignItems: "center",
    justifyContent: "center",
  },
  presetButtonActive: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  presetText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "900",
  },
  presetTextActive: {
    color: "#FFFFFF",
    fontSize: 11.5,
    fontWeight: "900",
  },
  availabilityList: {
    gap: 12,
  },
  dayCard: {
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 2,
  },
  dayCardDisabled: {
    opacity: 0.72,
  },
  dayHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dayLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  dayIcon: {
    width: 46,
    height: 46,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  dayShort: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
  dayTitle: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "900",
  },
  daySubtitle: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    marginTop: 3,
  },
  timeEditor: {
    marginTop: 14,
    borderRadius: 22,
    backgroundColor: "#F8F4FF",
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  timeControl: {
    flex: 1,
  },
  timeControlLabel: {
    color: "#6F6D91",
    fontSize: 10,
    fontWeight: "900",
    marginBottom: 7,
    textAlign: "center",
  },
  timeControlBox: {
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 7,
  },
  timeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  timeValue: {
    color: "#17123B",
    fontSize: 13,
    fontWeight: "900",
  },
  timeDivider: {
    width: 34,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 17,
  },
});
