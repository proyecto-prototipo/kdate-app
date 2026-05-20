import React from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

const historyItems = [
  {
    id: "1",
    title: "Cena gourmet · Valentina",
    date: "20 Abr",
    amount: "S/ 245",
    status: "Completada",
    statusType: "completed",
    rating: 5,
  },
  {
    id: "2",
    title: "Café & caminata · Camila",
    date: "12 Abr",
    amount: "S/ 120",
    status: "Completada",
    statusType: "completed",
    rating: 5,
  },
  {
    id: "3",
    title: "Evento corporativo · Sofía",
    date: "5 Abr",
    amount: "S/ 480",
    status: "Completada",
    statusType: "completed",
    rating: 5,
  },
  {
    id: "4",
    title: "Drinks · Andrés",
    date: "28 Mar",
    amount: "—",
    status: "Cancelada",
    statusType: "cancelled",
    rating: 0,
  },
];

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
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
          <View style={styles.header}>
            <Pressable onPress={() => router.back()} style={styles.backButton}>
              <Ionicons name="chevron-back" size={24} color="#17123B" />
            </Pressable>

            <Text style={styles.headerTitle}>Historial</Text>

            <View style={styles.headerPlaceholder} />
          </View>

          <View style={styles.list}>
            {historyItems.map((item) => (
              <View key={item.id} style={styles.historyCard}>
                <View style={styles.leftIcon}>
                  <Ionicons name="wine" size={22} color="#E85CA8" />
                </View>

                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardDate}>{item.date}</Text>

                  {item.rating > 0 ? (
                    <View style={styles.starsRow}>
                      {Array.from({ length: item.rating }).map((_, index) => (
                        <Ionicons
                          key={index}
                          name="star"
                          size={13}
                          color="#F59E0B"
                        />
                      ))}
                    </View>
                  ) : null}
                </View>

                <View style={styles.cardRight}>
                  <Text style={styles.amountText}>{item.amount}</Text>

                  <View
                    style={[
                      styles.statusBadge,
                      item.statusType === "completed"
                        ? styles.completedBadge
                        : styles.cancelledBadge,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        item.statusType === "completed"
                          ? styles.completedText
                          : styles.cancelledText,
                      ]}
                    >
                      {item.status}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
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
    borderRadius: 34,
    overflow: "hidden",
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
    fontSize: 15,
    fontWeight: "900",
  },
  headerPlaceholder: {
    width: 42,
    height: 42,
  },
  list: {
    gap: 14,
  },
  historyCard: {
    minHeight: 72,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#C56BE7",
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 3,
  },
  leftIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F4E8FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    color: "#17123B",
    fontSize: 13,
    fontWeight: "900",
    marginBottom: 2,
  },
  cardDate: {
    color: "#8B86A2",
    fontSize: 10.5,
    fontWeight: "700",
    marginBottom: 4,
  },
  starsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 1,
  },
  cardRight: {
    alignItems: "flex-end",
    justifyContent: "center",
    marginLeft: 8,
  },
  amountText: {
    color: "#17123B",
    fontSize: 13,
    fontWeight: "900",
    marginBottom: 8,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  completedBadge: {
    backgroundColor: "#DDF8EA",
  },
  cancelledBadge: {
    backgroundColor: "#FFE2E2",
  },
  statusText: {
    fontSize: 9.5,
    fontWeight: "900",
  },
  completedText: {
    color: "#10B981",
  },
  cancelledText: {
    color: "#EF4444",
  },
});