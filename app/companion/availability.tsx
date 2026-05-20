import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";

type DayItem = {
  id: string;
  day: string;
  short: string;
  active: boolean;
  start: string;
  end: string;
};

type ZoneItem = {
  id: string;
  name: string;
  active: boolean;
};

const initialDays: DayItem[] = [
  { id: "1", day: "Lunes", short: "Lun", active: true, start: "18:00", end: "23:00" },
  { id: "2", day: "Martes", short: "Mar", active: true, start: "18:00", end: "23:00" },
  { id: "3", day: "Miércoles", short: "Mié", active: false, start: "18:00", end: "23:00" },
  { id: "4", day: "Jueves", short: "Jue", active: true, start: "19:00", end: "00:00" },
  { id: "5", day: "Viernes", short: "Vie", active: true, start: "19:00", end: "01:00" },
  { id: "6", day: "Sábado", short: "Sáb", active: true, start: "16:00", end: "01:00" },
  { id: "7", day: "Domingo", short: "Dom", active: false, start: "16:00", end: "22:00" },
];

const initialZones: ZoneItem[] = [
  { id: "1", name: "Miraflores", active: true },
  { id: "2", name: "San Isidro", active: true },
  { id: "3", name: "Barranco", active: true },
  { id: "4", name: "Surco", active: false },
  { id: "5", name: "La Molina", active: false },
  { id: "6", name: "Centro de Lima", active: false },
];

export default function CompanionAvailabilityScreen() {
  const insets = useSafeAreaInsets();

  const [availableNow, setAvailableNow] = useState(true);
  const [autoAccept, setAutoAccept] = useState(false);
  const [pauseMode, setPauseMode] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const [days, setDays] = useState(initialDays);
  const [zones, setZones] = useState(initialZones);

  const [maxDistance, setMaxDistance] = useState("8");
  const [minNotice, setMinNotice] = useState("60");
  const [dailyLimit, setDailyLimit] = useState("3");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;
  const heroScale = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 460,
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

  function toggleDay(id: string) {
    setDays((prev) =>
      prev.map((day) =>
        day.id === id ? { ...day, active: !day.active } : day
      )
    );
  }

  function updateDayTime(id: string, field: "start" | "end", value: string) {
    setDays((prev) =>
      prev.map((day) =>
        day.id === id ? { ...day, [field]: value } : day
      )
    );
  }

  function toggleZone(id: string) {
    setZones((prev) =>
      prev.map((zone) =>
        zone.id === id ? { ...zone, active: !zone.active } : zone
      )
    );
  }

  function handleSave() {
    setEditMode(false);
  }

  const activeDays = days.filter((day) => day.active).length;
  const activeZones = zones.filter((zone) => zone.active).length;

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
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingTop: insets.top + 16,
              paddingBottom: insets.bottom + 34,
            },
          ]}
        >
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: translateAnim }],
            }}
          >
            <View style={styles.header}>
              <PressableScale onPress={() => router.back()}>
                <View style={styles.backButton}>
                  <Ionicons name="chevron-back" size={24} color="#17123B" />
                </View>
              </PressableScale>

              <Text style={styles.headerTitle}>Disponibilidad</Text>

              <PressableScale
                onPress={() => {
                  if (editMode) handleSave();
                  else setEditMode(true);
                }}
              >
                <View style={styles.headerAction}>
                  <Text style={styles.headerActionText}>
                    {editMode ? "Guardar" : "Editar"}
                  </Text>
                </View>
              </PressableScale>
            </View>

            <Animated.View style={{ transform: [{ scale: heroScale }] }}>
              <LinearGradient
                colors={pauseMode ? ["#8B86A2", "#6F6D91"] : ["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.statusHero}
              >
                <View style={styles.statusTop}>
                  <View>
                    <View style={styles.statusBadge}>
                      <View
                        style={[
                          styles.statusDot,
                          pauseMode
                            ? { backgroundColor: "#F59E0B" }
                            : availableNow
                            ? { backgroundColor: "#10B981" }
                            : { backgroundColor: "#EF4444" },
                        ]}
                      />
                      <Text style={styles.statusBadgeText}>
                        {pauseMode
                          ? "MODO PAUSA"
                          : availableNow
                          ? "DISPONIBLE"
                          : "NO DISPONIBLE"}
                      </Text>
                    </View>

                    <Text style={styles.statusTitle}>
                      {pauseMode
                        ? "Solicitudes pausadas"
                        : availableNow
                        ? "Disponible ahora"
                        : "Fuera de horario"}
                    </Text>

                    <Text style={styles.statusSubtitle}>
                      {pauseMode
                        ? "No recibirás solicitudes hasta reactivar tu perfil"
                        : availableNow
                        ? "Puedes recibir solicitudes en tiempo real"
                        : "Solo recibirás reservas programadas"}
                    </Text>
                  </View>

                  <View style={styles.statusIconBox}>
                    <Ionicons
                      name={
                        pauseMode
                          ? "pause-outline"
                          : availableNow
                          ? "radio-outline"
                          : "moon-outline"
                      }
                      size={30}
                      color="#FFFFFF"
                    />
                  </View>
                </View>

                <View style={styles.heroSwitchRow}>
                  <Text style={styles.heroSwitchText}>Disponible ahora</Text>

                  <Switch
                    value={availableNow}
                    onValueChange={(value) => {
                      setAvailableNow(value);
                      if (value) setPauseMode(false);
                    }}
                    trackColor={{ false: "rgba(255,255,255,0.28)", true: "rgba(255,255,255,0.36)" }}
                    thumbColor="#FFFFFF"
                  />
                </View>
              </LinearGradient>
            </Animated.View>

            <View style={styles.summaryRow}>
              <SummaryCard label="Días activos" value={`${activeDays}/7`} icon="calendar-outline" />
              <SummaryCard label="Zonas" value={`${activeZones}`} icon="location-outline" />
              <SummaryCard label="Distancia" value={`${maxDistance} km`} icon="navigate-outline" />
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Opciones rápidas</Text>
            </View>

            <View style={styles.quickOptions}>
              <OptionSwitch
                title="Reservas automáticas"
                subtitle="Aceptar solicitudes que coincidan con tu disponibilidad"
                icon="flash-outline"
                value={autoAccept}
                onValueChange={setAutoAccept}
              />

              <OptionSwitch
                title="Modo pausa"
                subtitle="Oculta tu perfil temporalmente"
                icon="pause-circle-outline"
                value={pauseMode}
                onValueChange={(value) => {
                  setPauseMode(value);
                  if (value) setAvailableNow(false);
                }}
              />
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Horario semanal</Text>
              <Text style={styles.sectionHint}>
                {editMode ? "Editable" : "Vista"}
              </Text>
            </View>

            <View style={styles.scheduleCard}>
              {days.map((day) => (
                <View key={day.id} style={styles.dayRow}>
                  <PressableScale
                    onPress={() => {
                      if (editMode) toggleDay(day.id);
                    }}
                  >
                    <View
                      style={[
                        styles.dayCircle,
                        day.active && styles.dayCircleActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayCircleText,
                          day.active && styles.dayCircleTextActive,
                        ]}
                      >
                        {day.short}
                      </Text>
                    </View>
                  </PressableScale>

                  <View style={styles.dayInfo}>
                    <Text style={styles.dayName}>{day.day}</Text>
                    <Text style={styles.dayStatus}>
                      {day.active ? "Recibe solicitudes" : "Día inactivo"}
                    </Text>
                  </View>

                  {day.active ? (
                    <View style={styles.timeBox}>
                      <TextInput
                        value={day.start}
                        editable={editMode}
                        onChangeText={(value) =>
                          updateDayTime(day.id, "start", value)
                        }
                        style={[
                          styles.timeInput,
                          !editMode && styles.timeInputDisabled,
                        ]}
                      />

                      <Text style={styles.timeSeparator}>-</Text>

                      <TextInput
                        value={day.end}
                        editable={editMode}
                        onChangeText={(value) =>
                          updateDayTime(day.id, "end", value)
                        }
                        style={[
                          styles.timeInput,
                          !editMode && styles.timeInputDisabled,
                        ]}
                      />
                    </View>
                  ) : (
                    <View style={styles.inactivePill}>
                      <Text style={styles.inactiveText}>Inactivo</Text>
                    </View>
                  )}
                </View>
              ))}
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Zonas disponibles</Text>
              <Text style={styles.sectionHint}>Toca para activar</Text>
            </View>

            <View style={styles.zonesCard}>
              {zones.map((zone) => (
                <PressableScale
                  key={zone.id}
                  onPress={() => {
                    if (editMode) toggleZone(zone.id);
                  }}
                >
                  <View
                    style={[
                      styles.zonePill,
                      zone.active && styles.zonePillActive,
                    ]}
                  >
                    <Ionicons
                      name="location-outline"
                      size={14}
                      color={zone.active ? "#FFFFFF" : "#6F6D91"}
                    />

                    <Text
                      style={[
                        styles.zoneText,
                        zone.active && styles.zoneTextActive,
                      ]}
                    >
                      {zone.name}
                    </Text>
                  </View>
                </PressableScale>
              ))}
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Reglas de recepción</Text>
            </View>

            <View style={styles.rulesCard}>
              <RuleInput
                label="Distancia máxima"
                value={maxDistance}
                onChangeText={setMaxDistance}
                suffix="km"
                icon="navigate-outline"
                editable={editMode}
              />

              <RuleInput
                label="Aviso mínimo"
                value={minNotice}
                onChangeText={setMinNotice}
                suffix="min"
                icon="time-outline"
                editable={editMode}
              />

              <RuleInput
                label="Límite diario"
                value={dailyLimit}
                onChangeText={setDailyLimit}
                suffix="citas"
                icon="calendar-number-outline"
                editable={editMode}
              />
            </View>

            <View style={styles.infoCard}>
              <View style={styles.infoIcon}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={22}
                  color="#6E7DFF"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.infoTitle}>Control total de tu tiempo</Text>
                <Text style={styles.infoText}>
                  Solo recibirás solicitudes que coincidan con tus horarios,
                  zonas activas y reglas configuradas.
                </Text>
              </View>
            </View>

            {editMode ? (
              <View style={styles.bottomActions}>
                <PressableScale
                  onPress={() => setEditMode(false)}
                  style={{ flex: 1 }}
                >
                  <View style={styles.cancelButton}>
                    <Text style={styles.cancelButtonText}>Cancelar</Text>
                  </View>
                </PressableScale>

                <PressableScale onPress={handleSave} style={{ flex: 1 }}>
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.saveButton}
                  >
                    <Text style={styles.saveButtonText}>
                      Guardar cambios
                    </Text>
                  </LinearGradient>
                </PressableScale>
              </View>
            ) : null}
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function SummaryCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
}) {
  return (
    <View style={styles.summaryCard}>
      <View style={styles.summaryIcon}>
        <Ionicons name={icon} size={19} color="#6E7DFF" />
      </View>

      <Text style={styles.summaryValue}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

function OptionSwitch({
  title,
  subtitle,
  icon,
  value,
  onValueChange,
}: {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  value: boolean;
  onValueChange: (value: boolean) => void;
}) {
  return (
    <View style={styles.optionCard}>
      <View style={styles.optionLeft}>
        <View style={styles.optionIcon}>
          <Ionicons name={icon} size={21} color="#6E7DFF" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.optionTitle}>{title}</Text>
          <Text style={styles.optionSubtitle}>{subtitle}</Text>
        </View>
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: "#E5E1EF", true: "#D9C8FF" }}
        thumbColor={value ? "#8B5CF6" : "#FFFFFF"}
      />
    </View>
  );
}

function RuleInput({
  label,
  value,
  onChangeText,
  suffix,
  icon,
  editable,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  suffix: string;
  icon: keyof typeof Ionicons.glyphMap;
  editable: boolean;
}) {
  return (
    <View style={styles.ruleItem}>
      <View style={styles.ruleLeft}>
        <View style={styles.ruleIcon}>
          <Ionicons name={icon} size={19} color="#6E7DFF" />
        </View>

        <Text style={styles.ruleLabel}>{label}</Text>
      </View>

      <View style={styles.ruleInputBox}>
        <TextInput
          value={value}
          editable={editable}
          onChangeText={onChangeText}
          keyboardType="number-pad"
          style={[
            styles.ruleInput,
            !editable && styles.ruleInputDisabled,
          ]}
        />
        <Text style={styles.ruleSuffix}>{suffix}</Text>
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
    flexGrow: 1,
    paddingHorizontal: 18,
  },
  header: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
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
  headerAction: {
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.82)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerActionText: {
    color: "#8B5CF6",
    fontSize: 12,
    fontWeight: "900",
  },
  statusHero: {
    minHeight: 170,
    borderRadius: 32,
    padding: 20,
    marginBottom: 14,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 7,
  },
  statusTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 7,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  statusTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "900",
  },
  statusSubtitle: {
    color: "rgba(255,255,255,0.86)",
    fontSize: 12.5,
    fontWeight: "700",
    marginTop: 4,
    maxWidth: 230,
  },
  statusIconBox: {
    width: 56,
    height: 56,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroSwitchRow: {
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.18)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 16,
    paddingRight: 8,
  },
  heroSwitchText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },
  summaryRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 18,
  },
  summaryCard: {
    flex: 1,
    height: 88,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    alignItems: "center",
    justifyContent: "center",
  },
  summaryIcon: {
    width: 32,
    height: 32,
    borderRadius: 13,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 5,
  },
  summaryValue: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "900",
  },
  summaryLabel: {
    color: "#6F6D91",
    fontSize: 9.5,
    fontWeight: "800",
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 11,
  },
  sectionTitle: {
    color: "#17123B",
    fontSize: 19,
    fontWeight: "900",
  },
  sectionHint: {
    color: "#8B5CF6",
    fontSize: 11,
    fontWeight: "900",
  },
  quickOptions: {
    gap: 11,
    marginBottom: 18,
  },
  optionCard: {
    minHeight: 76,
    borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  optionLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: 17,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  optionTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  optionSubtitle: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
    lineHeight: 15,
  },
  scheduleCard: {
    borderRadius: 28,
    padding: 14,
    backgroundColor: "rgba(255,255,255,0.86)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    gap: 10,
    marginBottom: 18,
  },
  dayRow: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
  },
  dayCircle: {
    width: 46,
    height: 46,
    borderRadius: 17,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  dayCircleActive: {
    backgroundColor: "#8B5CF6",
  },
  dayCircleText: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "900",
  },
  dayCircleTextActive: {
    color: "#FFFFFF",
  },
  dayInfo: {
    flex: 1,
  },
  dayName: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  dayStatus: {
    color: "#6F6D91",
    fontSize: 10.5,
    fontWeight: "700",
    marginTop: 2,
  },
  timeBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F4F3FF",
    borderRadius: 17,
    paddingHorizontal: 8,
    height: 34,
  },
  timeInput: {
    width: 48,
    color: "#17123B",
    fontSize: 11.5,
    fontWeight: "900",
    textAlign: "center",
    padding: 0,
  },
  timeInputDisabled: {
    color: "#6F6D91",
  },
  timeSeparator: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "900",
  },
  inactivePill: {
    height: 30,
    paddingHorizontal: 10,
    borderRadius: 15,
    backgroundColor: "#FFE2E2",
    alignItems: "center",
    justifyContent: "center",
  },
  inactiveText: {
    color: "#EF4444",
    fontSize: 10,
    fontWeight: "900",
  },
  zonesCard: {
    borderRadius: 26,
    padding: 14,
    backgroundColor: "rgba(255,255,255,0.84)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
    marginBottom: 18,
  },
  zonePill: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 17,
    backgroundColor: "#F4F3FF",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  zonePillActive: {
    backgroundColor: "#8B5CF6",
  },
  zoneText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "900",
  },
  zoneTextActive: {
    color: "#FFFFFF",
  },
  rulesCard: {
    borderRadius: 28,
    padding: 14,
    backgroundColor: "rgba(255,255,255,0.86)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    gap: 12,
    marginBottom: 18,
  },
  ruleItem: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  ruleLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  ruleIcon: {
    width: 40,
    height: 40,
    borderRadius: 15,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  ruleLabel: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  ruleInputBox: {
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F1EDF7",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  ruleInput: {
    minWidth: 34,
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
    textAlign: "center",
    padding: 0,
  },
  ruleInputDisabled: {
    color: "#6F6D91",
  },
  ruleSuffix: {
    color: "#6F6D91",
    fontSize: 10.5,
    fontWeight: "800",
    marginLeft: 3,
  },
  infoCard: {
    minHeight: 88,
    borderRadius: 26,
    padding: 14,
    backgroundColor: "rgba(255,255,255,0.82)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 18,
  },
  infoIcon: {
    width: 46,
    height: 46,
    borderRadius: 18,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  infoTitle: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
    marginBottom: 3,
  },
  infoText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 16,
  },
  bottomActions: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  cancelButton: {
    height: 54,
    borderRadius: 27,
    backgroundColor: "rgba(255,255,255,0.9)",
    alignItems: "center",
    justifyContent: "center",
  },
  cancelButtonText: {
    color: "#6F6D91",
    fontSize: 14,
    fontWeight: "900",
  },
  saveButton: {
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
});