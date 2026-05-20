import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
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

type HistoryStatus = "Completada" | "Cancelada" | "Próxima";

type HistoryItem = {
  id: string;
  title: string;
  companion: string;
  activity: string;
  date: string;
  hour: string;
  location: string;
  amount: string;
  duration: string;
  status: HistoryStatus;
  statusType: "completed" | "cancelled" | "upcoming";
  rating: number;
  icon: keyof typeof Ionicons.glyphMap;
  note: string;
};

const historyItems: HistoryItem[] = [
  {
    id: "1",
    title: "Cena gourmet · Valentina",
    companion: "Valentina",
    activity: "Cena gourmet",
    date: "20 Abr",
    hour: "20:00",
    location: "Astrid & Gastón · San Isidro",
    amount: "S/ 245",
    duration: "3h",
    status: "Completada",
    statusType: "completed",
    rating: 5,
    icon: "wine-outline",
    note: "Cita finalizada correctamente. Pago procesado y calificación registrada.",
  },
  {
    id: "2",
    title: "Café & caminata · Camila",
    companion: "Camila",
    activity: "Café & caminata",
    date: "12 Abr",
    hour: "17:30",
    location: "Barranco · Lima",
    amount: "S/ 120",
    duration: "2h",
    status: "Completada",
    statusType: "completed",
    rating: 5,
    icon: "cafe-outline",
    note: "Servicio completado dentro del tiempo contratado.",
  },
  {
    id: "3",
    title: "Evento corporativo · Sofía",
    companion: "Sofía",
    activity: "Evento corporativo",
    date: "5 Abr",
    hour: "19:00",
    location: "Miraflores · Lima",
    amount: "S/ 480",
    duration: "4h",
    status: "Completada",
    statusType: "completed",
    rating: 5,
    icon: "ticket-outline",
    note: "Cita completada con valoración positiva.",
  },
  {
    id: "4",
    title: "Drinks · Andrés",
    companion: "Andrés",
    activity: "Drinks",
    date: "28 Mar",
    hour: "22:00",
    location: "Rooftop · San Isidro",
    amount: "—",
    duration: "2h",
    status: "Cancelada",
    statusType: "cancelled",
    rating: 0,
    icon: "sparkles-outline",
    note: "La cita fue cancelada antes del horario programado.",
  },
];

const filters = ["Todas", "Completadas", "Canceladas"];

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [activeFilter, setActiveFilter] = useState("Todas");
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);
  const [successMessage, setSuccessMessage] = useState("");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;
  const heroScale = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 450,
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

  const filteredItems = historyItems.filter((item) => {
    if (activeFilter === "Todas") return true;
    if (activeFilter === "Completadas") return item.statusType === "completed";
    if (activeFilter === "Canceladas") return item.statusType === "cancelled";
    return true;
  });

  function handleReceipt() {
    setSuccessMessage("Recibo generado correctamente.");
    setTimeout(() => setSuccessMessage(""), 2200);
  }

  function handleRepeatDate() {
    setSelectedItem(null);
    router.push("/invite/create-request" as any);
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
              paddingTop: insets.top + 18,
              paddingBottom: insets.bottom + 40,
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
              <Pressable
                onPress={() => router.back()}
                style={styles.backButton}
              >
                <Ionicons name="chevron-back" size={24} color="#17123B" />
              </Pressable>

              <Text style={styles.headerTitle}>Historial de citas</Text>

              <Pressable onPress={handleReceipt} style={styles.headerButton}>
                <Ionicons name="receipt-outline" size={21} color="#17123B" />
              </Pressable>
            </View>

            <Animated.View style={{ transform: [{ scale: heroScale }] }}>
              <LinearGradient
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.heroCard}
              >
                <View>
                  <Text style={styles.heroLabel}>RESUMEN DE ACTIVIDAD</Text>
                  <Text style={styles.heroTitle}>24 citas realizadas</Text>
                  <Text style={styles.heroSubtitle}>
                    S/ 6,850 invertidos · Rating promedio 4.9
                  </Text>
                </View>

                <View style={styles.heroIcon}>
                  <Ionicons name="time-outline" size={30} color="#FFFFFF" />
                </View>
              </LinearGradient>
            </Animated.View>

            {successMessage ? (
              <View style={styles.successBanner}>
                <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                <Text style={styles.successText}>{successMessage}</Text>
              </View>
            ) : null}

            <View style={styles.summaryRow}>
              <SummaryCard
                label="Completadas"
                value="21"
                icon="checkmark-circle-outline"
              />
              <SummaryCard
                label="Canceladas"
                value="3"
                icon="close-circle-outline"
              />
              <SummaryCard label="Promedio" value="5.0★" icon="star-outline" />
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filtersRow}
            >
              {filters.map((filter) => {
                const isActive = activeFilter === filter;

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
                        style={styles.filterActive}
                      >
                        <Text style={styles.filterActiveText}>{filter}</Text>
                      </LinearGradient>
                    ) : (
                      <View style={styles.filterInactive}>
                        <Text style={styles.filterInactiveText}>{filter}</Text>
                      </View>
                    )}
                  </PressableScale>
                );
              })}
            </ScrollView>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Citas recientes</Text>
              <Text style={styles.sectionCount}>
                {filteredItems.length} registros
              </Text>
            </View>

            <View style={styles.list}>
              {filteredItems.map((item, index) => (
                <HistoryCard
                  key={item.id}
                  item={item}
                  index={index}
                  onPress={() => setSelectedItem(item)}
                />
              ))}
            </View>
          </Animated.View>
        </ScrollView>

        <HistoryDetailModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onRepeat={handleRepeatDate}
          onReceipt={handleReceipt}
        />
      </LinearGradient>
    </SafeAreaView>
  );
}

function HistoryCard({
  item,
  index,
  onPress,
}: {
  item: HistoryItem;
  index: number;
  onPress: () => void;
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
    }, index * 80);

    return () => clearTimeout(timer);
  }, [index, opacity, translate, scale]);

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY: translate }, { scale }],
      }}
    >
      <PressableScale onPress={onPress}>
        <View style={styles.historyCard}>
          <LinearGradient
            colors={["#F4F3FF", "#FFF1FB"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.leftIcon}
          >
            <Ionicons name={item.icon} size={23} color="#E85CA8" />
          </LinearGradient>

          <View style={styles.cardInfo}>
            <View style={styles.cardTopRow}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <StatusBadge statusType={item.statusType} status={item.status} />
            </View>

            <Text style={styles.cardDate}>
              {item.date} · {item.hour}
            </Text>

            <Text style={styles.locationText}>{item.location}</Text>

            <View style={styles.cardFooter}>
              <View style={styles.footerPill}>
                <Ionicons name="time-outline" size={13} color="#6F6D91" />
                <Text style={styles.footerPillText}>{item.duration}</Text>
              </View>

              {item.rating > 0 ? (
                <View style={styles.footerPill}>
                  <Ionicons name="star" size={13} color="#F59E0B" />
                  <Text style={styles.footerPillText}>{item.rating}.0</Text>
                </View>
              ) : null}

              <Text style={styles.amountText}>{item.amount}</Text>
            </View>
          </View>
        </View>
      </PressableScale>
    </Animated.View>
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
        <Ionicons name={icon} size={18} color="#6E7DFF" />
      </View>

      <Text style={styles.summaryValue}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

function StatusBadge({
  statusType,
  status,
}: {
  statusType: string;
  status: string;
}) {
  const completed = statusType === "completed";
  const cancelled = statusType === "cancelled";

  return (
    <View
      style={[
        styles.statusBadge,
        completed && styles.completedBadge,
        cancelled && styles.cancelledBadge,
      ]}
    >
      <Text
        style={[
          styles.statusText,
          completed && styles.completedText,
          cancelled && styles.cancelledText,
        ]}
      >
        {status}
      </Text>
    </View>
  );
}

function HistoryDetailModal({
  item,
  onClose,
  onRepeat,
  onReceipt,
}: {
  item: HistoryItem | null;
  onClose: () => void;
  onRepeat: () => void;
  onReceipt: () => void;
}) {
  if (!item) return null;

  return (
    <Modal transparent visible={!!item} animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Detalle de cita</Text>

            <Pressable onPress={onClose}>
              <View style={styles.modalClose}>
                <Ionicons name="close" size={21} color="#17123B" />
              </View>
            </Pressable>
          </View>

          <LinearGradient
            colors={["#6E7DFF", "#E85CA8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.modalHero}
          >
            <View style={styles.modalHeroIcon}>
              <Ionicons name={item.icon} size={26} color="#FFFFFF" />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.modalHeroTitle}>{item.activity}</Text>
              <Text style={styles.modalHeroSubtitle}>{item.companion}</Text>
            </View>
          </LinearGradient>

          <View style={styles.detailBox}>
            <DetailRow
              icon="calendar-outline"
              label="Fecha"
              value={`${item.date} · ${item.hour}`}
            />
            <DetailRow
              icon="location-outline"
              label="Lugar"
              value={item.location}
            />
            <DetailRow
              icon="time-outline"
              label="Duración"
              value={item.duration}
            />
            <DetailRow icon="card-outline" label="Monto" value={item.amount} />
            <DetailRow
              icon="document-text-outline"
              label="Nota"
              value={item.note}
              noBorder
            />
          </View>

          <View style={styles.modalActions}>
            {item.statusType === "completed" ? (
              <PressableScale onPress={onRepeat} style={{ flex: 1 }}>
                <LinearGradient
                  colors={["#6E7DFF", "#E85CA8"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.modalPrimaryButton}
                >
                  <Text style={styles.modalPrimaryText}>Repetir cita</Text>
                </LinearGradient>
              </PressableScale>
            ) : null}

            <PressableScale onPress={onReceipt} style={{ flex: 1 }}>
              <View style={styles.modalSecondaryButton}>
                <Ionicons name="receipt-outline" size={18} color="#6E7DFF" />
                <Text style={styles.modalSecondaryText}>Recibo</Text>
              </View>
            </PressableScale>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function DetailRow({
  icon,
  label,
  value,
  noBorder,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  noBorder?: boolean;
}) {
  return (
    <View style={[styles.detailRow, noBorder && { borderBottomWidth: 0 }]}>
      <View style={styles.detailIcon}>
        <Ionicons name={icon} size={18} color="#6E7DFF" />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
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
  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.82)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroCard: {
    minHeight: 145,
    borderRadius: 30,
    padding: 20,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#C56BE7",
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 7,
  },
  heroLabel: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
    marginTop: 6,
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.86)",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 5,
    maxWidth: 230,
    lineHeight: 17,
  },
  heroIcon: {
    width: 54,
    height: 54,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  successBanner: {
    borderRadius: 20,
    backgroundColor: "#DDF8EA",
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },
  successText: {
    color: "#047857",
    fontSize: 12,
    fontWeight: "800",
    flex: 1,
  },
  summaryRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    height: 88,
    borderRadius: 23,
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    alignItems: "center",
    justifyContent: "center",
  },
  summaryIcon: {
    width: 31,
    height: 31,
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
  filtersRow: {
    gap: 9,
    paddingBottom: 16,
  },
  filterActive: {
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  filterActiveText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  filterInactive: {
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.86)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    alignItems: "center",
    justifyContent: "center",
  },
  filterInactiveText: {
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "800",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    alignItems: "center",
  },
  sectionTitle: {
    color: "#17123B",
    fontSize: 18,
    fontWeight: "900",
  },
  sectionCount: {
    color: "#C25CE7",
    fontSize: 12,
    fontWeight: "900",
  },
  list: {
    gap: 12,
  },
  historyCard: {
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 13,
    flexDirection: "row",
    shadowColor: "#A855F7",
    shadowOpacity: 0.07,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
  leftIcon: {
    width: 54,
    height: 54,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
  },
  cardTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  cardTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
    flex: 1,
  },
  cardDate: {
    color: "#8B86A2",
    fontSize: 11,
    fontWeight: "700",
    marginTop: 5,
  },
  locationText: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 3,
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 7,
  },
  footerPill: {
    height: 27,
    paddingHorizontal: 8,
    borderRadius: 14,
    backgroundColor: "#F4F3FF",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  footerPillText: {
    color: "#6F6D91",
    fontSize: 10.5,
    fontWeight: "900",
  },
  amountText: {
    marginLeft: "auto",
    color: "#C25CE7",
    fontSize: 14,
    fontWeight: "900",
  },
  statusBadge: {
    height: 26,
    paddingHorizontal: 9,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  completedBadge: {
    backgroundColor: "#DDF8EA",
  },
  cancelledBadge: {
    backgroundColor: "#FFE2E2",
  },
  statusText: {
    fontSize: 10,
    fontWeight: "900",
  },
  completedText: {
    color: "#10B981",
  },
  cancelledText: {
    color: "#EF4444",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(23,18,59,0.42)",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  modalCard: {
    borderRadius: 30,
    backgroundColor: "#FFFFFF",
    padding: 18,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  modalTitle: {
    color: "#17123B",
    fontSize: 20,
    fontWeight: "900",
  },
  modalClose: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  modalHero: {
    minHeight: 90,
    borderRadius: 24,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  modalHeroIcon: {
    width: 52,
    height: 52,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.22)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  modalHeroTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "900",
  },
  modalHeroSubtitle: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 3,
  },
  detailBox: {
    borderRadius: 24,
    backgroundColor: "#F8F4FF",
    paddingHorizontal: 13,
    marginBottom: 14,
  },
  detailRow: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#EEE7F8",
  },
  detailIcon: {
    width: 38,
    height: 38,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  detailLabel: {
    color: "#6F6D91",
    fontSize: 10.5,
    fontWeight: "800",
  },
  detailValue: {
    color: "#17123B",
    fontSize: 12.5,
    fontWeight: "900",
    marginTop: 2,
    lineHeight: 17,
  },
  modalActions: {
    flexDirection: "row",
    gap: 10,
  },
  modalPrimaryButton: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  modalPrimaryText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },
  modalSecondaryButton: {
    height: 52,
    borderRadius: 26,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
  },
  modalSecondaryText: {
    color: "#6E7DFF",
    fontSize: 13,
    fontWeight: "900",
  },
});
