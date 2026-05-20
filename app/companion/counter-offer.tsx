import React, { useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";

function normalizeParam(value: string | string[] | undefined, fallback = "") {
  if (Array.isArray(value)) return value[0] ?? fallback;
  return value ?? fallback;
}

function parseAmount(value: string) {
  const num = Number(value.replace("S/", "").replace(/\s/g, ""));
  return Number.isNaN(num) ? 280 : num;
}

export default function CompanionCounterOfferScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();

  const name = normalizeParam(params.name, "Daniel R.");
  const activity = normalizeParam(params.activity, "Cena gourmet");
  const date = normalizeParam(params.date, "Hoy · 20:00");
  const duration = normalizeParam(params.duration, "3h");
  const location = normalizeParam(params.location, "2.1 km");
  const venue = normalizeParam(params.venue, "Astrid & Gastón");
  const rating = normalizeParam(params.rating, "4.9");
  const image = normalizeParam(
    params.image,
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=90",
  );
  const amountParam = normalizeParam(params.amount, "S/ 280");

  const basePrice = useMemo(() => parseAmount(amountParam), [amountParam]);

  const [currentPrice, setCurrentPrice] = useState(basePrice);

  const priceOptions = useMemo(() => {
    const options = [
      basePrice,
      basePrice + 20,
      basePrice + 50,
      basePrice + 100,
    ];
    return Array.from(new Set(options));
  }, [basePrice]);

  function increasePrice() {
    setCurrentPrice((prev) => prev + 5);
  }

  function decreasePrice() {
    setCurrentPrice((prev) => Math.max(50, prev - 5));
  }

  function handleAcceptOrSend() {
    if (currentPrice === basePrice) {
      Alert.alert(
        "Solicitud aceptada",
        `Aceptaste la solicitud por S/ ${currentPrice}.`,
      );
    } else {
      Alert.alert(
        "Contraoferta enviada",
        `Enviaste una contraoferta por S/ ${currentPrice}.`,
      );
    }

    router.back();
  }

  function handleReject() {
    Alert.alert(
      "Rechazar solicitud",
      "¿Estás segura de que deseas rechazar esta solicitud?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Sí, rechazar",
          style: "destructive",
          onPress: () => router.back(),
        },
      ],
    );
  }

  const mainButtonText =
    currentPrice === basePrice
      ? `Aceptar S/ ${currentPrice}`
      : `Enviar contraoferta S/ ${currentPrice}`;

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
            paddingHorizontal: 20,
          }}
        >
          {/* Header */}
          <View style={styles.header}>
            <Pressable onPress={() => router.back()}>
              <View style={styles.backButton}>
                <Ionicons name="chevron-back" size={24} color="#17123B" />
              </View>
            </Pressable>

            <Text style={styles.headerTitle}>Tu oferta</Text>

            <View style={styles.headerPlaceholder} />
          </View>

          {/* Card solicitud */}
          <View style={styles.requestCard}>
            <View style={styles.topRow}>
              <View style={styles.personRow}>
                <Image source={{ uri: image }} style={styles.avatar} />

                <View style={{ flex: 1 }}>
                  <Text style={styles.nameText}>{name}</Text>
                  <Text style={styles.activityText}>{activity}</Text>
                </View>
              </View>

              <View style={styles.ratingRow}>
                <Ionicons name="star" size={14} color="#F59E0B" />
                <Text style={styles.ratingText}>{rating}</Text>
              </View>
            </View>

            <View style={styles.metaRow}>
              <View style={styles.metaChip}>
                <Ionicons name="calendar-outline" size={13} color="#7B7694" />
                <Text style={styles.metaText}>{date}</Text>
              </View>

              <View style={styles.metaChip}>
                <Ionicons name="time-outline" size={13} color="#7B7694" />
                <Text style={styles.metaText}>{duration}</Text>
              </View>

              <View style={styles.metaChip}>
                <Ionicons name="location-outline" size={13} color="#7B7694" />
                <Text style={styles.metaText}>{location}</Text>
              </View>
            </View>

            <Text style={styles.venueText}>{venue}</Text>
          </View>

          {/* Precio del invitador */}
          <View style={styles.priceHeader}>
            <View>
              <Text style={styles.sectionLabel}>PRECIO DEL INVITADOR</Text>
              <Text style={styles.basePriceText}>S/ {basePrice}</Text>
            </View>

            <View style={styles.baseBadge}>
              <Text style={styles.baseBadgeText}>Precio base</Text>
            </View>
          </View>

          {/* Tu tarifa */}
          <View style={styles.offerCard}>
            <Text style={styles.offerLabel}>TU TARIFA</Text>

            <View style={styles.priceControlRow}>
              <Pressable onPress={decreasePrice}>
                <View style={styles.circleButtonLight}>
                  <Ionicons name="remove" size={28} color="#A8A2BC" />
                </View>
              </Pressable>

              <View style={styles.priceCenter}>
                <Text style={styles.currentPriceText}>S/ {currentPrice}</Text>
                <Text style={styles.adjustHelper}>Ajusta de S/ 5 en S/ 5</Text>
              </View>

              <Pressable onPress={increasePrice}>
                <LinearGradient
                  colors={["#6E7DFF", "#E85CA8"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.circleButtonGradient}
                >
                  <Ionicons name="add" size={28} color="#FFFFFF" />
                </LinearGradient>
              </Pressable>
            </View>

            <View style={styles.quickOptionsRow}>
              {priceOptions.map((price) => {
                const isActive = currentPrice === price;

                return (
                  <Pressable key={price} onPress={() => setCurrentPrice(price)}>
                    {isActive ? (
                      <LinearGradient
                        colors={["#6E7DFF", "#E85CA8"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.quickOptionActive}
                      >
                        <Text style={styles.quickOptionTextActive}>
                          S/ {price}
                        </Text>
                      </LinearGradient>
                    ) : (
                      <View style={styles.quickOption}>
                        <Text style={styles.quickOptionText}>S/ {price}</Text>
                      </View>
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>

          <Text style={styles.helperText}>
            El invitador verá tu perfil y monto. Puede aceptar o elegir otra
            oferta.
          </Text>

          {/* Botones */}
          <View style={styles.bottomButtons}>
            <Pressable onPress={handleAcceptOrSend}>
              <LinearGradient
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.mainButton}
              >
                <Ionicons
                  name={
                    currentPrice === basePrice ? "checkmark" : "send-outline"
                  }
                  size={18}
                  color="#FFFFFF"
                />
                <Text style={styles.mainButtonText}>{mainButtonText}</Text>
              </LinearGradient>
            </Pressable>

            <Pressable onPress={handleReject} style={styles.rejectButton}>
              <Text style={styles.rejectText}>Rechazar solicitud</Text>
            </Pressable>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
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
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.84)",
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
  requestCard: {
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    padding: 16,
    marginBottom: 18,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  personRow: {
    flexDirection: "row",
    flex: 1,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginRight: 12,
  },
  nameText: {
    color: "#17123B",
    fontSize: 14.5,
    fontWeight: "900",
    marginBottom: 3,
  },
  activityText: {
    color: "#8B5CF6",
    fontSize: 14,
    fontWeight: "900",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    color: "#17123B",
    fontSize: 12,
    fontWeight: "900",
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 14,
    marginBottom: 10,
  },
  metaChip: {
    minHeight: 28,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: "#F3F0F8",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  metaText: {
    color: "#6F6D91",
    fontSize: 11.2,
    fontWeight: "700",
  },
  venueText: {
    color: "#8B86A2",
    fontSize: 12,
    fontWeight: "600",
  },
  priceHeader: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  sectionLabel: {
    color: "#7B7694",
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0.4,
    marginBottom: 4,
  },
  basePriceText: {
    color: "#17123B",
    fontSize: 22,
    fontWeight: "900",
  },
  baseBadge: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: "#DDF8EA",
  },
  baseBadgeText: {
    color: "#10B981",
    fontSize: 11,
    fontWeight: "900",
  },
  offerCard: {
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    padding: 20,
  },
  offerLabel: {
    textAlign: "center",
    color: "#7B7694",
    fontSize: 13,
    fontWeight: "900",
    marginBottom: 18,
  },
  priceControlRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  circleButtonLight: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#F4F1F8",
    alignItems: "center",
    justifyContent: "center",
  },
  circleButtonGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  priceCenter: {
    alignItems: "center",
    justifyContent: "center",
  },
  currentPriceText: {
    color: "#A855F7",
    fontSize: 44,
    fontWeight: "900",
    letterSpacing: -1,
  },
  adjustHelper: {
    color: "#8B86A2",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 2,
  },
  quickOptionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  quickOption: {
    minWidth: 72,
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: "#F3F0F8",
    alignItems: "center",
    justifyContent: "center",
  },
  quickOptionActive: {
    minWidth: 72,
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  quickOptionText: {
    color: "#17123B",
    fontSize: 13,
    fontWeight: "900",
  },
  quickOptionTextActive: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },
  helperText: {
    color: "#8B86A2",
    fontSize: 12.5,
    fontWeight: "600",
    lineHeight: 19,
    textAlign: "center",
    marginTop: 14,
    marginBottom: 26,
    paddingHorizontal: 12,
  },
  bottomButtons: {
    marginTop: 40,
  },
  mainButton: {
    height: 56,
    borderRadius: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#D946EF",
    shadowOpacity: 0.22,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 6,
  },
  mainButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
  rejectButton: {
    marginTop: 18,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
  },
  rejectText: {
    color: "#6F6D91",
    fontSize: 15,
    fontWeight: "800",
  },
});
