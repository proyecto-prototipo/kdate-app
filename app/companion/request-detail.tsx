import { useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

function normalizeParam(value: string | string[] | undefined, fallback = "") {
  if (Array.isArray(value)) return value[0] ?? fallback;
  return value ?? fallback;
}

export default function CompanionRequestDetailScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();

  const [acceptedModal, setAcceptedModal] = useState(false);

  const name = normalizeParam(params.name, "Daniel R.");
  const activity = normalizeParam(params.activity, "Cena gourmet");
  const date = normalizeParam(params.date, "Hoy · 20:00");
  const duration = normalizeParam(params.duration, "3 horas");
  const location = normalizeParam(
    params.location,
    "Astrid & Gastón · San Isidro",
  );
  const rating = normalizeParam(params.rating, "4.9");
  const amount = normalizeParam(params.amount, "S/ 280");
  const image = normalizeParam(
    params.image,
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=90",
  );

  function goToCounterOffer() {
    router.push({
      pathname: "/companion/counter-offer",
      params: {
        name,
        activity,
        date,
        duration,
        location,
        rating,
        amount,
        image,
        venue: "Astrid & Gastón",
      },
    });
  }

  function acceptRequest() {
    setAcceptedModal(true);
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
            paddingBottom: insets.bottom + 28,
            paddingHorizontal: 20,
          }}
        >
          <View style={styles.header}>
            <Pressable onPress={() => router.back()}>
              <View style={styles.circleButton}>
                <Ionicons name="chevron-back" size={24} color="#17123B" />
              </View>
            </Pressable>

            <Text style={styles.headerTitle}>Detalle de solicitud</Text>

            <Pressable>
              <View style={styles.circleButton}>
                <Ionicons name="heart-outline" size={22} color="#17123B" />
              </View>
            </Pressable>
          </View>

          <View style={styles.profileCard}>
            <View>
              <Image source={{ uri: image }} style={styles.avatar} />
              <View style={styles.verifiedMini}>
                <Ionicons name="shield-checkmark" size={10} color="#FFFFFF" />
              </View>
            </View>

            <View style={styles.profileInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.nameText}>{name}</Text>

                <View style={styles.soonBadge}>
                  <Ionicons name="flash-outline" size={10} color="#F59E0B" />
                  <Text style={styles.soonText}>Pronto</Text>
                </View>
              </View>

              <Text style={styles.ratingText}>⭐ {rating} · 18 citas</Text>

              <View style={styles.badgesRow}>
                <View style={styles.greenBadge}>
                  <Text style={styles.greenBadgeText}>Verificado</Text>
                </View>

                <View style={styles.grayBadge}>
                  <Text style={styles.grayBadgeText}>Pago confirmado</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.detailCard}>
            <View style={styles.activityHeader}>
              <Text style={styles.activityEmoji}>🍷</Text>
              <Text style={styles.activityTitle}>{activity}</Text>
            </View>

            <Text style={styles.descriptionText}>
              Cena tranquila y buena conversación. Prefiero alguien con
              experiencia en vinos.
            </Text>

            <InfoRow icon="calendar-outline" text={date} />
            <InfoRow icon="time-outline" text={duration} />
            <InfoRow icon="location-outline" text={location} />
          </View>

          <View style={styles.preferencesCard}>
            <Text style={styles.preferenceLabel}>
              PREFERENCIAS DEL SOLICITANTE
            </Text>

            <View style={styles.preferencesRow}>
              <View style={styles.preferencePill}>
                <Text style={styles.preferenceText}>Elegante</Text>
              </View>

              <View style={styles.preferencePill}>
                <Text style={styles.preferenceText}>Vinos</Text>
              </View>

              <View style={styles.preferencePill}>
                <Text style={styles.preferenceText}>Inglés</Text>
              </View>
            </View>
          </View>

          <LinearGradient
            colors={["#6E7DFF", "#E85CA8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.budgetCard}
          >
            <Text style={styles.budgetLabel}>PRESUPUESTO SUGERIDO</Text>
            <Text style={styles.budgetAmount}>{amount}</Text>
            <Text style={styles.budgetText}>
              Acepta el monto o envía una contraoferta rápida.
            </Text>
          </LinearGradient>

          <View style={styles.bottomActions}>
            <Pressable
              onPress={goToCounterOffer}
              style={styles.secondaryButton}
            >
              <Text style={styles.secondaryButtonText}>Contraofertar</Text>
            </Pressable>

            <Pressable
              onPress={acceptRequest}
              style={styles.primaryButtonWrapper}
            >
              <LinearGradient
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.primaryButton}
              >
                <Text style={styles.primaryButtonText}>Aceptar {amount}</Text>
              </LinearGradient>
            </Pressable>
          </View>
        </ScrollView>

        <AcceptedModal
          visible={acceptedModal}
          name={name}
          activity={activity}
          amount={amount}
          onClose={() => setAcceptedModal(false)}
          onGoChat={() => {
            setAcceptedModal(false);
            router.push("/companion/chat");
          }}
        />
      </LinearGradient>
    </SafeAreaView>
  );
}

function InfoRow({
  icon,
  text,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
}) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <Ionicons name={icon} size={18} color="#6E7DFF" />
      </View>
      <Text style={styles.infoText}>{text}</Text>
    </View>
  );
}

function AcceptedModal({
  visible,
  name,
  activity,
  amount,
  onClose,
  onGoChat,
}: {
  visible: boolean;
  name: string;
  activity: string;
  amount: string;
  onClose: () => void;
  onGoChat: () => void;
}) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <LinearGradient
            colors={["#6E7DFF", "#E85CA8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.modalIcon}
          >
            <Ionicons
              name="checkmark-circle-outline"
              size={44}
              color="#FFFFFF"
            />
          </LinearGradient>

          <Text style={styles.modalTitle}>Solicitud aceptada</Text>

          <Text style={styles.modalText}>
            Aceptaste la solicitud de {name} para {activity} por {amount}. Ahora
            pueden coordinar por el chat.
          </Text>

          <Pressable onPress={onGoChat} style={{ width: "100%" }}>
            <LinearGradient
              colors={["#6E7DFF", "#E85CA8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.modalPrimary}
            >
              <Ionicons name="chatbubble-outline" size={18} color="#FFFFFF" />
              <Text style={styles.modalPrimaryText}>Ir al chat</Text>
            </LinearGradient>
          </Pressable>

          <Pressable onPress={onClose} style={styles.modalSecondary}>
            <Text style={styles.modalSecondaryText}>Seguir viendo detalle</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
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
    marginBottom: 18,
  },
  circleButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.82)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: "#17123B",
    fontSize: 15.5,
    fontWeight: "900",
  },
  profileCard: {
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 22,
    marginRight: 14,
  },
  verifiedMini: {
    position: "absolute",
    right: 8,
    bottom: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  profileInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 2,
  },
  nameText: {
    color: "#17123B",
    fontSize: 21,
    fontWeight: "900",
  },
  soonBadge: {
    height: 22,
    paddingHorizontal: 8,
    borderRadius: 11,
    backgroundColor: "#FFE8C2",
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  soonText: {
    color: "#F59E0B",
    fontSize: 9,
    fontWeight: "900",
  },
  ratingText: {
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 8,
  },
  badgesRow: {
    flexDirection: "row",
    gap: 7,
  },
  greenBadge: {
    height: 24,
    paddingHorizontal: 9,
    borderRadius: 12,
    backgroundColor: "#DDF8EA",
    justifyContent: "center",
  },
  greenBadgeText: {
    color: "#10B981",
    fontSize: 10,
    fontWeight: "900",
  },
  grayBadge: {
    height: 24,
    paddingHorizontal: 9,
    borderRadius: 12,
    backgroundColor: "#F4F3FF",
    justifyContent: "center",
  },
  grayBadgeText: {
    color: "#17123B",
    fontSize: 10,
    fontWeight: "900",
  },
  detailCard: {
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    padding: 18,
    marginBottom: 14,
  },
  activityHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    gap: 8,
  },
  activityEmoji: {
    fontSize: 20,
  },
  activityTitle: {
    color: "#17123B",
    fontSize: 22,
    fontWeight: "900",
  },
  descriptionText: {
    color: "#6F6D91",
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 22,
    marginBottom: 18,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 12,
  },
  infoIcon: {
    width: 34,
    height: 34,
    borderRadius: 13,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  infoText: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "800",
    flex: 1,
  },
  preferencesCard: {
    borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    padding: 16,
    marginBottom: 12,
  },
  preferenceLabel: {
    color: "#7B7694",
    fontSize: 11,
    fontWeight: "900",
    marginBottom: 10,
  },
  preferencesRow: {
    flexDirection: "row",
    gap: 8,
  },
  preferencePill: {
    height: 30,
    paddingHorizontal: 13,
    borderRadius: 15,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  preferenceText: {
    color: "#17123B",
    fontSize: 11,
    fontWeight: "900",
  },
  budgetCard: {
    minHeight: 112,
    borderRadius: 25,
    padding: 18,
    marginBottom: 70,
    justifyContent: "center",
  },
  budgetLabel: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 11,
    fontWeight: "900",
    marginBottom: 4,
  },
  budgetAmount: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "900",
  },
  budgetText: {
    color: "rgba(255,255,255,0.88)",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 2,
  },
  bottomActions: {
    flexDirection: "row",
    gap: 10,
  },
  secondaryButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  primaryButtonWrapper: {
    flex: 1,
  },
  primaryButton: {
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(23,18,59,0.42)",
    justifyContent: "center",
    paddingHorizontal: 22,
  },
  modalCard: {
    borderRadius: 32,
    backgroundColor: "#FFFFFF",
    padding: 22,
    alignItems: "center",
  },
  modalIcon: {
    width: 82,
    height: 82,
    borderRadius: 41,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  modalTitle: {
    color: "#17123B",
    fontSize: 22,
    fontWeight: "900",
  },
  modalText: {
    color: "#6F6D91",
    fontSize: 13,
    fontWeight: "600",
    lineHeight: 19,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 18,
  },
  modalPrimary: {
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
  modalSecondary: {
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
});
