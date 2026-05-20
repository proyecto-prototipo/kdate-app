import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  ImageBackground,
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

const galleryImages = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=90",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=90",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=90",
];

const initialServices = [
  { id: "1", title: "Cena", icon: "wine-outline", active: true },
  { id: "2", title: "Café", icon: "cafe-outline", active: true },
  { id: "3", title: "Eventos", icon: "ticket-outline", active: true },
  { id: "4", title: "Conciertos", icon: "musical-notes-outline", active: false },
];

const initialZones = [
  { id: "1", title: "Miraflores", active: true },
  { id: "2", title: "San Isidro", active: true },
  { id: "3", title: "Barranco", active: true },
  { id: "4", title: "Surco", active: false },
];

export default function CompanionPublicCardScreen() {
  const insets = useSafeAreaInsets();

  const [editMode, setEditMode] = useState(false);
  const [profileVisible, setProfileVisible] = useState(true);

  const [name, setName] = useState("Valentina Ríos");
  const [age, setAge] = useState("26");
  const [location, setLocation] = useState("Lima · Miraflores");
  const [bio, setBio] = useState(
    "Acompañante premium para cenas, cafés y eventos sociales. Me caracterizo por una conversación cálida, presencia elegante y trato profesional."
  );
  const [hourlyRate, setHourlyRate] = useState("80");
  const [minHours, setMinHours] = useState("2");
  const [services, setServices] = useState(initialServices);
  const [zones, setZones] = useState(initialZones);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;
  const cardScale = useRef(new Animated.Value(0.96)).current;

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
      Animated.spring(cardScale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim, cardScale]);

  function toggleService(id: string) {
    setServices((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item
      )
    );
  }

  function toggleZone(id: string) {
    setZones((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item
      )
    );
  }

  function handleSave() {
    setEditMode(false);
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

              <Text style={styles.headerTitle}>Mi tarjeta</Text>

              <PressableScale
                onPress={() => {
                  if (editMode) {
                    handleSave();
                  } else {
                    setEditMode(true);
                  }
                }}
              >
                <View style={styles.headerAction}>
                  <Text style={styles.headerActionText}>
                    {editMode ? "Guardar" : "Editar"}
                  </Text>
                </View>
              </PressableScale>
            </View>

            <Animated.View style={{ transform: [{ scale: cardScale }] }}>
              <ImageBackground
                source={{ uri: galleryImages[0] }}
                style={styles.publicPreviewCard}
                imageStyle={styles.publicPreviewImage}
              >
                <LinearGradient
                  colors={["rgba(23,18,59,0.05)", "rgba(23,18,59,0.82)"]}
                  style={styles.publicOverlay}
                >
                  <View style={styles.previewTop}>
                    <View style={styles.visibleBadge}>
                      <View
                        style={[
                          styles.visibleDot,
                          !profileVisible && { backgroundColor: "#EF4444" },
                        ]}
                      />
                      <Text style={styles.visibleText}>
                        {profileVisible ? "Perfil visible" : "Perfil oculto"}
                      </Text>
                    </View>

                    <View style={styles.verifiedBadge}>
                      <Ionicons
                        name="shield-checkmark-outline"
                        size={13}
                        color="#FFFFFF"
                      />
                      <Text style={styles.verifiedText}>Verificada</Text>
                    </View>
                  </View>

                  <View>
                    <Text style={styles.previewName}>
                      {name}, {age}
                    </Text>
                    <Text style={styles.previewLocation}>{location}</Text>

                    <View style={styles.previewStats}>
                      <View style={styles.previewStat}>
                        <Ionicons name="star" size={14} color="#F59E0B" />
                        <Text style={styles.previewStatText}>4.9</Text>
                      </View>

                      <View style={styles.previewStat}>
                        <Ionicons
                          name="calendar-outline"
                          size={14}
                          color="#FFFFFF"
                        />
                        <Text style={styles.previewStatText}>142 citas</Text>
                      </View>

                      <View style={styles.previewStat}>
                        <Ionicons
                          name="trending-up-outline"
                          size={14}
                          color="#FFFFFF"
                        />
                        <Text style={styles.previewStatText}>92% aceptación</Text>
                      </View>
                    </View>
                  </View>
                </LinearGradient>
              </ImageBackground>
            </Animated.View>

            <View style={styles.visibilityCard}>
              <View style={styles.visibilityLeft}>
                <View style={styles.visibilityIcon}>
                  <Ionicons name="eye-outline" size={22} color="#6E7DFF" />
                </View>

                <View>
                  <Text style={styles.visibilityTitle}>Tarjeta pública</Text>
                  <Text style={styles.visibilitySubtitle}>
                    Controla si los clientes pueden ver tu perfil
                  </Text>
                </View>
              </View>

              <Switch
                value={profileVisible}
                onValueChange={setProfileVisible}
                trackColor={{ false: "#E5E1EF", true: "#D9C8FF" }}
                thumbColor={profileVisible ? "#8B5CF6" : "#FFFFFF"}
              />
            </View>

            <View style={styles.quickActions}>
              <PressableScale onPress={() => {}} style={{ flex: 1 }}>
                <View style={styles.quickActionCard}>
                  <Ionicons
                    name="share-social-outline"
                    size={23}
                    color="#6E7DFF"
                  />
                  <Text style={styles.quickActionText}>Compartir</Text>
                </View>
              </PressableScale>

              <PressableScale onPress={() => {}} style={{ flex: 1 }}>
                <View style={styles.quickActionCard}>
                  <Ionicons name="eye-outline" size={23} color="#E85CA8" />
                  <Text style={styles.quickActionText}>Vista previa</Text>
                </View>
              </PressableScale>

              <PressableScale onPress={() => setEditMode(true)} style={{ flex: 1 }}>
                <View style={styles.quickActionCard}>
                  <Ionicons name="create-outline" size={23} color="#8B5CF6" />
                  <Text style={styles.quickActionText}>Editar</Text>
                </View>
              </PressableScale>
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Información principal</Text>
              <Text style={styles.sectionHint}>
                {editMode ? "Editable" : "Vista pública"}
              </Text>
            </View>

            <View style={styles.formCard}>
              <EditableField
                label="Nombre"
                value={name}
                editable={editMode}
                onChangeText={setName}
                icon="person-outline"
              />

              <EditableField
                label="Edad"
                value={age}
                editable={editMode}
                onChangeText={setAge}
                icon="calendar-outline"
                keyboardType="number-pad"
              />

              <EditableField
                label="Ubicación"
                value={location}
                editable={editMode}
                onChangeText={setLocation}
                icon="location-outline"
              />

              <View style={styles.inputGroup}>
                <View style={styles.inputLabelRow}>
                  <Ionicons
                    name="document-text-outline"
                    size={16}
                    color="#6E7DFF"
                  />
                  <Text style={styles.inputLabel}>Descripción</Text>
                </View>

                <TextInput
                  value={bio}
                  onChangeText={setBio}
                  editable={editMode}
                  multiline
                  placeholder="Describe tu perfil..."
                  placeholderTextColor="#8B86A2"
                  style={[
                    styles.textArea,
                    !editMode && styles.inputDisabled,
                  ]}
                />
              </View>
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Tarifa y condiciones</Text>
            </View>

            <View style={styles.rateCard}>
              <LinearGradient
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.rateIcon}
              >
                <Ionicons name="wallet-outline" size={26} color="#FFFFFF" />
              </LinearGradient>

              <View style={styles.rateContent}>
                <Text style={styles.rateLabel}>Tarifa base por hora</Text>

                {editMode ? (
                  <View style={styles.rateEditRow}>
                    <Text style={styles.currencyText}>S/</Text>
                    <TextInput
                      value={hourlyRate}
                      onChangeText={setHourlyRate}
                      keyboardType="number-pad"
                      style={styles.rateInput}
                    />
                    <Text style={styles.perHourText}>/h</Text>
                  </View>
                ) : (
                  <Text style={styles.rateValue}>S/ {hourlyRate}/h</Text>
                )}

                <Text style={styles.rateMeta}>
                  Mínimo de reserva: {minHours} horas
                </Text>
              </View>

              {editMode ? (
                <View style={styles.minHourBox}>
                  <TextInput
                    value={minHours}
                    onChangeText={setMinHours}
                    keyboardType="number-pad"
                    style={styles.minHourInput}
                  />
                  <Text style={styles.minHourText}>h mín.</Text>
                </View>
              ) : null}
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Servicios ofrecidos</Text>
              <Text style={styles.sectionHint}>Seleccionables</Text>
            </View>

            <View style={styles.servicesGrid}>
              {services.map((service) => (
                <PressableScale
                  key={service.id}
                  onPress={() => {
                    if (editMode) toggleService(service.id);
                  }}
                  style={styles.serviceItem}
                >
                  <View
                    style={[
                      styles.serviceCard,
                      service.active && styles.serviceCardActive,
                    ]}
                  >
                    <Ionicons
                      name={service.icon as keyof typeof Ionicons.glyphMap}
                      size={23}
                      color={service.active ? "#FFFFFF" : "#6E7DFF"}
                    />
                    <Text
                      style={[
                        styles.serviceText,
                        service.active && styles.serviceTextActive,
                      ]}
                    >
                      {service.title}
                    </Text>
                  </View>
                </PressableScale>
              ))}
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Zonas disponibles</Text>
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
              <Text style={styles.sectionTitle}>Galería destacada</Text>
              <PressableScale onPress={() => {}}>
                <Text style={styles.sectionAction}>Agregar foto</Text>
              </PressableScale>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.galleryRow}
            >
              {galleryImages.map((image, index) => (
                <View key={image} style={styles.galleryItem}>
                  <Image source={{ uri: image }} style={styles.galleryImage} />

                  {editMode ? (
                    <Pressable style={styles.removePhotoButton}>
                      <Ionicons name="close" size={15} color="#FFFFFF" />
                    </Pressable>
                  ) : null}

                  {index === 0 ? (
                    <View style={styles.mainPhotoBadge}>
                      <Text style={styles.mainPhotoText}>Principal</Text>
                    </View>
                  ) : null}
                </View>
              ))}
            </ScrollView>

            <View style={styles.profileStrengthCard}>
              <View style={styles.strengthHeader}>
                <View>
                  <Text style={styles.strengthTitle}>Calidad del perfil</Text>
                  <Text style={styles.strengthSubtitle}>
                    Tu tarjeta está casi completa
                  </Text>
                </View>

                <Text style={styles.strengthPercent}>92%</Text>
              </View>

              <View style={styles.progressTrack}>
                <LinearGradient
                  colors={["#6E7DFF", "#E85CA8"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.progressFill}
                />
              </View>

              <View style={styles.checkList}>
                <CheckItem title="Foto principal cargada" checked />
                <CheckItem title="Identidad verificada" checked />
                <CheckItem title="Tarifas configuradas" checked />
                <CheckItem title="Agregar una foto adicional" checked={false} />
              </View>
            </View>

            {editMode ? (
              <View style={styles.bottomActions}>
                <PressableScale onPress={() => setEditMode(false)} style={{ flex: 1 }}>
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

function EditableField({
  label,
  value,
  editable,
  onChangeText,
  icon,
  keyboardType,
}: {
  label: string;
  value: string;
  editable: boolean;
  onChangeText: (value: string) => void;
  icon: keyof typeof Ionicons.glyphMap;
  keyboardType?: "default" | "number-pad";
}) {
  return (
    <View style={styles.inputGroup}>
      <View style={styles.inputLabelRow}>
        <Ionicons name={icon} size={16} color="#6E7DFF" />
        <Text style={styles.inputLabel}>{label}</Text>
      </View>

      <TextInput
        value={value}
        editable={editable}
        onChangeText={onChangeText}
        keyboardType={keyboardType || "default"}
        style={[styles.input, !editable && styles.inputDisabled]}
      />
    </View>
  );
}

function CheckItem({ title, checked }: { title: string; checked: boolean }) {
  return (
    <View style={styles.checkItem}>
      <View style={[styles.checkIcon, checked && styles.checkIconActive]}>
        <Ionicons
          name={checked ? "checkmark" : "add"}
          size={14}
          color={checked ? "#FFFFFF" : "#8B5CF6"}
        />
      </View>

      <Text style={styles.checkText}>{title}</Text>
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
  publicPreviewCard: {
    height: 330,
    borderRadius: 32,
    overflow: "hidden",
    marginBottom: 14,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.16,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 6,
  },
  publicPreviewImage: {
    borderRadius: 32,
  },
  publicOverlay: {
    flex: 1,
    padding: 18,
    justifyContent: "space-between",
  },
  previewTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  visibleBadge: {
    height: 30,
    paddingHorizontal: 11,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.22)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  visibleDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#10B981",
  },
  visibleText: {
    color: "#FFFFFF",
    fontSize: 10.5,
    fontWeight: "900",
  },
  verifiedBadge: {
    height: 30,
    paddingHorizontal: 11,
    borderRadius: 999,
    backgroundColor: "#A855F7",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  verifiedText: {
    color: "#FFFFFF",
    fontSize: 10.5,
    fontWeight: "900",
  },
  previewName: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "900",
  },
  previewLocation: {
    color: "rgba(255,255,255,0.88)",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 4,
  },
  previewStats: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  previewStat: {
    height: 30,
    paddingHorizontal: 10,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.18)",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  previewStatText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },
  visibilityCard: {
    minHeight: 76,
    borderRadius: 26,
    padding: 14,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  visibilityLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  visibilityIcon: {
    width: 44,
    height: 44,
    borderRadius: 17,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  visibilityTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  visibilitySubtitle: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  quickActions: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 18,
  },
  quickActionCard: {
    height: 72,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.86)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  quickActionText: {
    color: "#17123B",
    fontSize: 11,
    fontWeight: "900",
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
  sectionAction: {
    color: "#C25CE7",
    fontSize: 12,
    fontWeight: "900",
  },
  formCard: {
    borderRadius: 26,
    padding: 15,
    backgroundColor: "rgba(255,255,255,0.84)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    marginBottom: 18,
  },
  inputGroup: {
    marginBottom: 13,
  },
  inputLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },
  inputLabel: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "900",
  },
  input: {
    height: 46,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F1EDF7",
    paddingHorizontal: 14,
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "800",
  },
  textArea: {
    minHeight: 96,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F1EDF7",
    paddingHorizontal: 14,
    paddingTop: 12,
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "600",
    textAlignVertical: "top",
    lineHeight: 19,
  },
  inputDisabled: {
    backgroundColor: "rgba(255,255,255,0.68)",
    color: "#4C4868",
  },
  rateCard: {
    minHeight: 94,
    borderRadius: 26,
    padding: 15,
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  rateIcon: {
    width: 54,
    height: 54,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },
  rateContent: {
    flex: 1,
  },
  rateLabel: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "800",
  },
  rateValue: {
    color: "#17123B",
    fontSize: 23,
    fontWeight: "900",
    marginTop: 2,
  },
  rateMeta: {
    color: "#8B86A2",
    fontSize: 11,
    fontWeight: "700",
    marginTop: 3,
  },
  rateEditRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  currencyText: {
    color: "#17123B",
    fontSize: 22,
    fontWeight: "900",
  },
  rateInput: {
    minWidth: 52,
    color: "#17123B",
    fontSize: 23,
    fontWeight: "900",
    paddingHorizontal: 4,
  },
  perHourText: {
    color: "#17123B",
    fontSize: 17,
    fontWeight: "900",
  },
  minHourBox: {
    width: 72,
    borderRadius: 18,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    paddingVertical: 7,
  },
  minHourInput: {
    color: "#8B5CF6",
    fontSize: 16,
    fontWeight: "900",
    textAlign: "center",
    padding: 0,
  },
  minHourText: {
    color: "#6F6D91",
    fontSize: 9.5,
    fontWeight: "800",
  },
  servicesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 18,
  },
  serviceItem: {
    width: "47.8%",
  },
  serviceCard: {
    height: 82,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  serviceCardActive: {
    backgroundColor: "#A855F7",
  },
  serviceText: {
    color: "#17123B",
    fontSize: 12,
    fontWeight: "900",
  },
  serviceTextActive: {
    color: "#FFFFFF",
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
  galleryRow: {
    gap: 12,
    paddingBottom: 18,
  },
  galleryItem: {
    width: 122,
    height: 150,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
  },
  galleryImage: {
    width: "100%",
    height: "100%",
  },
  removePhotoButton: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(239,68,68,0.9)",
    alignItems: "center",
    justifyContent: "center",
  },
  mainPhotoBadge: {
    position: "absolute",
    left: 8,
    bottom: 8,
    height: 24,
    paddingHorizontal: 9,
    borderRadius: 12,
    backgroundColor: "rgba(23,18,59,0.7)",
    alignItems: "center",
    justifyContent: "center",
  },
  mainPhotoText: {
    color: "#FFFFFF",
    fontSize: 9.5,
    fontWeight: "900",
  },
  profileStrengthCard: {
    borderRadius: 26,
    padding: 16,
    backgroundColor: "rgba(255,255,255,0.84)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    marginBottom: 18,
  },
  strengthHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  strengthTitle: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
  },
  strengthSubtitle: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "700",
    marginTop: 2,
  },
  strengthPercent: {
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
    width: "92%",
    height: 8,
    borderRadius: 999,
  },
  checkList: {
    gap: 9,
  },
  checkItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  checkIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  checkIconActive: {
    backgroundColor: "#10B981",
  },
  checkText: {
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