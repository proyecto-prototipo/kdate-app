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

type PreferenceItem = {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  active: boolean;
};

type ZoneItem = {
  id: string;
  title: string;
  active: boolean;
};

type ClientRule = {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  active: boolean;
};

const initialDateTypes: PreferenceItem[] = [
  {
    id: "1",
    title: "Cena",
    subtitle: "Restaurantes, cenas formales",
    icon: "wine-outline",
    active: true,
  },
  {
    id: "2",
    title: "Café",
    subtitle: "Encuentros casuales",
    icon: "cafe-outline",
    active: true,
  },
  {
    id: "3",
    title: "Eventos",
    subtitle: "Corporativos y sociales",
    icon: "ticket-outline",
    active: true,
  },
  {
    id: "4",
    title: "Conciertos",
    subtitle: "Música, shows y festivales",
    icon: "musical-notes-outline",
    active: false,
  },
  {
    id: "5",
    title: "Caminatas",
    subtitle: "Paseos y planes tranquilos",
    icon: "walk-outline",
    active: false,
  },
  {
    id: "6",
    title: "Viajes cortos",
    subtitle: "Planes fuera de la ciudad",
    icon: "airplane-outline",
    active: false,
  },
];

const initialZones: ZoneItem[] = [
  { id: "1", title: "Miraflores", active: true },
  { id: "2", title: "San Isidro", active: true },
  { id: "3", title: "Barranco", active: true },
  { id: "4", title: "Surco", active: false },
  { id: "5", title: "La Molina", active: false },
  { id: "6", title: "San Borja", active: true },
];

const initialClientRules: ClientRule[] = [
  {
    id: "1",
    title: "Solo clientes verificados",
    subtitle: "DNI y perfil validados por KDate",
    icon: "shield-checkmark-outline",
    active: true,
  },
  {
    id: "2",
    title: "Pago previo obligatorio",
    subtitle: "Aceptar solo solicitudes con garantía activa",
    icon: "lock-closed-outline",
    active: true,
  },
  {
    id: "3",
    title: "Clientes con rating mínimo",
    subtitle: "Evita perfiles nuevos o sin referencias",
    icon: "star-outline",
    active: true,
  },
  {
    id: "4",
    title: "Permitir solicitudes urgentes",
    subtitle: "Recibir planes para hoy o próximas horas",
    icon: "flash-outline",
    active: false,
  },
];

const moodOptions = [
  "Elegante",
  "Casual",
  "Conversadora",
  "Reservada",
  "Divertida",
  "Profesional",
];

export default function CompanionPreferencesScreen() {
  const insets = useSafeAreaInsets();

  const [editMode, setEditMode] = useState(false);

  const [dateTypes, setDateTypes] = useState(initialDateTypes);
  const [zones, setZones] = useState(initialZones);
  const [clientRules, setClientRules] = useState(initialClientRules);

  const [minBudget, setMinBudget] = useState("120");
  const [minDuration, setMinDuration] = useState("2");
  const [maxDuration, setMaxDuration] = useState("5");
  const [maxDistance, setMaxDistance] = useState("8");
  const [minRating, setMinRating] = useState("4.5");

  const [allowDinner, setAllowDinner] = useState(true);
  const [allowLateNight, setAllowLateNight] = useState(false);
  const [allowPhotos, setAllowPhotos] = useState(false);
  const [requirePublicPlace, setRequirePublicPlace] = useState(true);

  const [selectedMood, setSelectedMood] = useState("Elegante");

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

  function toggleDateType(id: string) {
    setDateTypes((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item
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

  function toggleClientRule(id: string) {
    setClientRules((prev) =>
      prev.map((rule) =>
        rule.id === id ? { ...rule, active: !rule.active } : rule
      )
    );
  }

  function handleSave() {
    setEditMode(false);
  }

  const activeDateTypes = dateTypes.filter((item) => item.active).length;
  const activeZones = zones.filter((zone) => zone.active).length;
  const activeRules = clientRules.filter((rule) => rule.active).length;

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

              <Text style={styles.headerTitle}>Preferencias de citas</Text>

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
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.heroCard}
              >
                <View>
                  <View style={styles.heroBadge}>
                    <Ionicons name="sparkles-outline" size={13} color="#FFFFFF" />
                    <Text style={styles.heroBadgeText}>PERFIL INTELIGENTE</Text>
                  </View>

                  <Text style={styles.heroTitle}>
                    Recibe solicitudes que realmente encajan contigo
                  </Text>

                  <Text style={styles.heroSubtitle}>
                    KDate usará estas preferencias para mostrarte mejores propuestas.
                  </Text>
                </View>

                <View style={styles.heroBottom}>
                  <HeroMetric label="Tipos" value={`${activeDateTypes}`} />
                  <HeroMetric label="Zonas" value={`${activeZones}`} />
                  <HeroMetric label="Reglas" value={`${activeRules}`} />
                </View>
              </LinearGradient>
            </Animated.View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Tipos de citas</Text>
              <Text style={styles.sectionHint}>
                {editMode ? "Selecciona" : `${activeDateTypes} activos`}
              </Text>
            </View>

            <View style={styles.dateTypesGrid}>
              {dateTypes.map((item) => (
                <PressableScale
                  key={item.id}
                  onPress={() => {
                    if (editMode) toggleDateType(item.id);
                  }}
                  style={styles.dateTypeItem}
                >
                  <View
                    style={[
                      styles.dateTypeCard,
                      item.active && styles.dateTypeCardActive,
                    ]}
                  >
                    <LinearGradient
                      colors={
                        item.active
                          ? ["#6E7DFF", "#E85CA8"]
                          : ["#F4F3FF", "#FCE7F3"]
                      }
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.dateTypeIcon}
                    >
                      <Ionicons
                        name={item.icon}
                        size={22}
                        color={item.active ? "#FFFFFF" : "#6E7DFF"}
                      />
                    </LinearGradient>

                    <Text style={styles.dateTypeTitle}>{item.title}</Text>
                    <Text style={styles.dateTypeSubtitle}>{item.subtitle}</Text>

                    <View
                      style={[
                        styles.activeIndicator,
                        item.active && styles.activeIndicatorOn,
                      ]}
                    >
                      {item.active ? (
                        <Ionicons name="checkmark" size={13} color="#FFFFFF" />
                      ) : null}
                    </View>
                  </View>
                </PressableScale>
              ))}
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Tarifa y duración</Text>
            </View>

            <View style={styles.rulesGrid}>
              <PreferenceInput
                label="Presupuesto mínimo"
                value={minBudget}
                onChangeText={setMinBudget}
                prefix="S/"
                suffix=""
                icon="wallet-outline"
                editable={editMode}
              />

              <PreferenceInput
                label="Duración mínima"
                value={minDuration}
                onChangeText={setMinDuration}
                prefix=""
                suffix="h"
                icon="time-outline"
                editable={editMode}
              />

              <PreferenceInput
                label="Duración máxima"
                value={maxDuration}
                onChangeText={setMaxDuration}
                prefix=""
                suffix="h"
                icon="hourglass-outline"
                editable={editMode}
              />

              <PreferenceInput
                label="Distancia máxima"
                value={maxDistance}
                onChangeText={setMaxDistance}
                prefix=""
                suffix="km"
                icon="navigate-outline"
                editable={editMode}
              />
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Zonas preferidas</Text>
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
                      {zone.title}
                    </Text>
                  </View>
                </PressableScale>
              ))}
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Estilo de cita</Text>
              <Text style={styles.sectionHint}>{selectedMood}</Text>
            </View>

            <View style={styles.moodCard}>
              {moodOptions.map((mood) => {
                const isActive = selectedMood === mood;

                return (
                  <PressableScale
                    key={mood}
                    onPress={() => {
                      if (editMode) setSelectedMood(mood);
                    }}
                  >
                    {isActive ? (
                      <LinearGradient
                        colors={["#6E7DFF", "#E85CA8"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.moodPillActive}
                      >
                        <Text style={styles.moodTextActive}>{mood}</Text>
                      </LinearGradient>
                    ) : (
                      <View style={styles.moodPill}>
                        <Text style={styles.moodText}>{mood}</Text>
                      </View>
                    )}
                  </PressableScale>
                );
              })}
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Reglas de cliente</Text>
            </View>

            <View style={styles.clientRulesList}>
              {clientRules.map((rule) => (
                <View key={rule.id} style={styles.clientRuleCard}>
                  <View style={styles.clientRuleLeft}>
                    <View style={styles.clientRuleIcon}>
                      <Ionicons name={rule.icon} size={21} color="#6E7DFF" />
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text style={styles.clientRuleTitle}>{rule.title}</Text>
                      <Text style={styles.clientRuleSubtitle}>
                        {rule.subtitle}
                      </Text>
                    </View>
                  </View>

                  <Switch
                    value={rule.active}
                    disabled={!editMode}
                    onValueChange={() => toggleClientRule(rule.id)}
                    trackColor={{ false: "#E5E1EF", true: "#D9C8FF" }}
                    thumbColor={rule.active ? "#8B5CF6" : "#FFFFFF"}
                  />
                </View>
              ))}
            </View>

            {clientRules.find((rule) => rule.id === "3")?.active ? (
              <View style={styles.ratingRuleCard}>
                <View style={styles.ratingRuleLeft}>
                  <Ionicons name="star-outline" size={22} color="#F59E0B" />
                  <View>
                    <Text style={styles.ratingRuleTitle}>Rating mínimo aceptado</Text>
                    <Text style={styles.ratingRuleSubtitle}>
                      Clientes por debajo de este rating no aparecerán
                    </Text>
                  </View>
                </View>

                <View style={styles.ratingInputBox}>
                  <TextInput
                    value={minRating}
                    editable={editMode}
                    onChangeText={setMinRating}
                    keyboardType="decimal-pad"
                    style={[
                      styles.ratingInput,
                      !editMode && styles.ratingInputDisabled,
                    ]}
                  />
                  <Ionicons name="star" size={13} color="#F59E0B" />
                </View>
              </View>
            ) : null}

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Condiciones adicionales</Text>
            </View>

            <View style={styles.extraOptions}>
              <OptionSwitch
                title="Aceptar cenas formales"
                subtitle="Restaurantes y ambientes elegantes"
                icon="restaurant-outline"
                value={allowDinner}
                onValueChange={setAllowDinner}
                disabled={!editMode}
              />

              <OptionSwitch
                title="Aceptar citas nocturnas"
                subtitle="Solicitudes después de las 11:00 p.m."
                icon="moon-outline"
                value={allowLateNight}
                onValueChange={setAllowLateNight}
                disabled={!editMode}
              />

              <OptionSwitch
                title="Permitir fotos durante la cita"
                subtitle="Solo con consentimiento previo"
                icon="camera-outline"
                value={allowPhotos}
                onValueChange={setAllowPhotos}
                disabled={!editMode}
              />

              <OptionSwitch
                title="Solo lugares públicos"
                subtitle="Restaurantes, cafeterías, eventos y espacios seguros"
                icon="business-outline"
                value={requirePublicPlace}
                onValueChange={setRequirePublicPlace}
                disabled={!editMode}
              />
            </View>

            <View style={styles.matchCard}>
              <View style={styles.matchHeader}>
                <View>
                  <Text style={styles.matchTitle}>Compatibilidad estimada</Text>
                  <Text style={styles.matchSubtitle}>
                    Tus preferencias están optimizadas
                  </Text>
                </View>

                <Text style={styles.matchPercent}>88%</Text>
              </View>

              <View style={styles.progressTrack}>
                <LinearGradient
                  colors={["#6E7DFF", "#E85CA8"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.progressFill}
                />
              </View>

              <View style={styles.matchTips}>
                <TipItem text="Buen balance entre tarifa y disponibilidad" checked />
                <TipItem text="Activa más zonas para recibir más solicitudes" />
                <TipItem text="Mantén activo el pago en garantía" checked />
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
                    <Text style={styles.saveButtonText}>Guardar cambios</Text>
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

function HeroMetric({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.heroMetric}>
      <Text style={styles.heroMetricValue}>{value}</Text>
      <Text style={styles.heroMetricLabel}>{label}</Text>
    </View>
  );
}

function PreferenceInput({
  label,
  value,
  onChangeText,
  prefix,
  suffix,
  icon,
  editable,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  prefix: string;
  suffix: string;
  icon: keyof typeof Ionicons.glyphMap;
  editable: boolean;
}) {
  return (
    <View style={styles.preferenceInputCard}>
      <View style={styles.preferenceIcon}>
        <Ionicons name={icon} size={20} color="#6E7DFF" />
      </View>

      <Text style={styles.preferenceInputLabel}>{label}</Text>

      <View style={styles.preferenceValueRow}>
        {prefix ? <Text style={styles.preferencePrefix}>{prefix}</Text> : null}

        <TextInput
          value={value}
          editable={editable}
          onChangeText={onChangeText}
          keyboardType="number-pad"
          style={[
            styles.preferenceInput,
            !editable && styles.preferenceInputDisabled,
          ]}
        />

        {suffix ? <Text style={styles.preferenceSuffix}>{suffix}</Text> : null}
      </View>
    </View>
  );
}

function OptionSwitch({
  title,
  subtitle,
  icon,
  value,
  onValueChange,
  disabled,
}: {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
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
        disabled={disabled}
        onValueChange={onValueChange}
        trackColor={{ false: "#E5E1EF", true: "#D9C8FF" }}
        thumbColor={value ? "#8B5CF6" : "#FFFFFF"}
      />
    </View>
  );
}

function TipItem({ text, checked }: { text: string; checked?: boolean }) {
  return (
    <View style={styles.tipItem}>
      <View style={[styles.tipIcon, checked && styles.tipIconActive]}>
        <Ionicons
          name={checked ? "checkmark" : "add"}
          size={13}
          color={checked ? "#FFFFFF" : "#8B5CF6"}
        />
      </View>

      <Text style={styles.tipText}>{text}</Text>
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
  heroCard: {
    minHeight: 190,
    borderRadius: 32,
    padding: 20,
    marginBottom: 18,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 7,
  },
  heroBadge: {
    alignSelf: "flex-start",
    height: 30,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.2)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
  },
  heroBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
    lineHeight: 30,
    maxWidth: 290,
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.86)",
    fontSize: 12.5,
    fontWeight: "700",
    lineHeight: 18,
    marginTop: 7,
    maxWidth: 280,
  },
  heroBottom: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
  },
  heroMetric: {
    flex: 1,
    height: 56,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroMetricValue: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "900",
  },
  heroMetricLabel: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 10,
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
  dateTypesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 18,
  },
  dateTypeItem: {
    width: "47.8%",
  },
  dateTypeCard: {
    minHeight: 126,
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 13,
    position: "relative",
  },
  dateTypeCardActive: {
    borderColor: "rgba(194,92,231,0.36)",
  },
  dateTypeIcon: {
    width: 42,
    height: 42,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  dateTypeTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  dateTypeSubtitle: {
    color: "#6F6D91",
    fontSize: 10.8,
    fontWeight: "600",
    lineHeight: 15,
    marginTop: 3,
  },
  activeIndicator: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 23,
    height: 23,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#DDD7EA",
    alignItems: "center",
    justifyContent: "center",
  },
  activeIndicatorOn: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
  },
  rulesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 18,
  },
  preferenceInputCard: {
    width: "47.8%",
    minHeight: 116,
    borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 13,
    justifyContent: "center",
  },
  preferenceIcon: {
    width: 38,
    height: 38,
    borderRadius: 15,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  preferenceInputLabel: {
    color: "#6F6D91",
    fontSize: 10.5,
    fontWeight: "800",
  },
  preferenceValueRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  preferencePrefix: {
    color: "#17123B",
    fontSize: 18,
    fontWeight: "900",
    marginRight: 4,
  },
  preferenceInput: {
    color: "#17123B",
    fontSize: 22,
    fontWeight: "900",
    minWidth: 40,
    padding: 0,
  },
  preferenceInputDisabled: {
    color: "#17123B",
  },
  preferenceSuffix: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "900",
    marginLeft: 3,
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
  moodCard: {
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
  moodPill: {
    height: 34,
    paddingHorizontal: 13,
    borderRadius: 17,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  moodPillActive: {
    height: 34,
    paddingHorizontal: 13,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  moodText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "900",
  },
  moodTextActive: {
    color: "#FFFFFF",
    fontSize: 11.5,
    fontWeight: "900",
  },
  clientRulesList: {
    gap: 11,
    marginBottom: 18,
  },
  clientRuleCard: {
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
  clientRuleLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  clientRuleIcon: {
    width: 44,
    height: 44,
    borderRadius: 17,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  clientRuleTitle: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  clientRuleSubtitle: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
    lineHeight: 15,
  },
  ratingRuleCard: {
    minHeight: 74,
    borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  ratingRuleLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    flex: 1,
  },
  ratingRuleTitle: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  ratingRuleSubtitle: {
    color: "#6F6D91",
    fontSize: 10.5,
    fontWeight: "600",
    marginTop: 2,
  },
  ratingInputBox: {
    height: 38,
    borderRadius: 19,
    paddingHorizontal: 11,
    backgroundColor: "#F4F3FF",
    flexDirection: "row",
    alignItems: "center",
  },
  ratingInput: {
    minWidth: 34,
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
    padding: 0,
    textAlign: "center",
  },
  ratingInputDisabled: {
    color: "#17123B",
  },
  extraOptions: {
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
    fontSize: 13.5,
    fontWeight: "900",
  },
  optionSubtitle: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
    lineHeight: 15,
  },
  matchCard: {
    borderRadius: 28,
    padding: 16,
    backgroundColor: "rgba(255,255,255,0.86)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    marginBottom: 18,
  },
  matchHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  matchTitle: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
  },
  matchSubtitle: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "700",
    marginTop: 2,
  },
  matchPercent: {
    color: "#C25CE7",
    fontSize: 18,
    fontWeight: "900",
  },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "#F4E8FF",
    overflow: "hidden",
    marginBottom: 14,
  },
  progressFill: {
    width: "88%",
    height: 8,
    borderRadius: 999,
  },
  matchTips: {
    gap: 9,
  },
  tipItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  tipIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  tipIconActive: {
    backgroundColor: "#10B981",
  },
  tipText: {
    color: "#4C4868",
    fontSize: 12,
    fontWeight: "700",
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