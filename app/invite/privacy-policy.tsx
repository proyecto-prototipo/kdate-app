import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { router } from "expo-router";

export default function InvitePrivacyPolicyScreen() {
  const insets = useSafeAreaInsets();

  const [shareLocation, setShareLocation] = useState(true);
  const [shareAnalytics, setShareAnalytics] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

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
          <View style={styles.header}>
            <Pressable onPress={() => router.back()}>
              <View style={styles.backButton}>
                <Ionicons name="chevron-back" size={24} color="#17123B" />
              </View>
            </Pressable>

            <Text style={styles.headerTitle}>Seguridad y privacidad</Text>

            <View style={styles.placeholder} />
          </View>

          <LinearGradient
            colors={["#6E7DFF", "#E85CA8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            <View>
              <Text style={styles.heroLabel}>PROTECCIÓN KDATE</Text>
              <Text style={styles.heroTitle}>Tu seguridad es prioridad</Text>
              <Text style={styles.heroSubtitle}>
                Controla tus datos, permisos y medidas de protección al invitar
                acompañantes dentro de la app.
              </Text>
            </View>

            <View style={styles.heroIcon}>
              <Ionicons
                name="shield-checkmark-outline"
                size={30}
                color="#FFFFFF"
              />
            </View>
          </LinearGradient>

          <InfoSection
            title="1. Datos que protegemos"
            text="KDate protege datos como nombre, correo, teléfono, documento de identidad, ubicación, fotos, métodos de pago, historial de citas, chats y actividad dentro de la plataforma."
          />

          <InfoSection
            title="2. Verificación de identidad"
            text="El DNI y reconocimiento facial se utilizan para confirmar que tu cuenta pertenece a una persona real. Estos datos no se muestran públicamente ni se comparten con acompañantes."
          />

          <InfoSection
            title="3. Ubicación"
            text="La ubicación se usa para calcular cercanía, sugerencias disponibles, check-in y seguridad durante una cita. Puedes activar o desactivar este permiso cuando lo necesites."
          />

          <InfoSection
            title="4. Seguridad en citas"
            text="KDate recomienda realizar encuentros en lugares públicos, mantener la comunicación dentro de la app y respetar las reglas de check-in, inicio y finalización de cita."
          />

          <InfoSection
            title="5. Pagos protegidos"
            text="Los pagos se gestionan mediante garantía para reducir riesgos entre usuarios. La acompañante no puede ver los datos sensibles de tu tarjeta o método de pago."
          />

          <InfoSection
            title="6. Reportes y bloqueos"
            text="Puedes reportar perfiles, bloquear usuarios y solicitar revisión del equipo de soporte en caso de incidentes, comportamientos sospechosos o incumplimiento de reglas."
          />

          <View style={styles.controlsCard}>
            <PrivacySwitch
              title="Compartir ubicación"
              subtitle="Usarla para check-in, cercanía y seguridad"
              icon="location-outline"
              value={shareLocation}
              onValueChange={setShareLocation}
            />

            <PrivacySwitch
              title="Datos de uso y analítica"
              subtitle="Ayuda a mejorar la experiencia de la app"
              icon="analytics-outline"
              value={shareAnalytics}
              onValueChange={setShareAnalytics}
            />

            <PrivacySwitch
              title="Comunicaciones promocionales"
              subtitle="Recibir novedades, beneficios y recomendaciones"
              icon="megaphone-outline"
              value={marketingConsent}
              onValueChange={setMarketingConsent}
              noBorder
            />
          </View>

          <View style={styles.noticeCard}>
            <Ionicons
              name="information-circle-outline"
              size={22}
              color="#6E7DFF"
            />
            <Text style={styles.noticeText}>
              Esta pantalla es un modelo para prototipo. Para producción, debe
              ser revisada por un especialista legal y adaptada a la normativa
              vigente.
            </Text>
          </View>

          <Pressable onPress={() => router.back()}>
            <LinearGradient
              colors={["#6E7DFF", "#E85CA8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.acceptButton}
            >
              <Text style={styles.acceptButtonText}>Entendido</Text>
            </LinearGradient>
          </Pressable>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function InfoSection({ title, text }: { title: string; text: string }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.paragraph}>{text}</Text>
    </View>
  );
}

function PrivacySwitch({
  title,
  subtitle,
  icon,
  value,
  onValueChange,
  noBorder,
}: {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  value: boolean;
  onValueChange: (value: boolean) => void;
  noBorder?: boolean;
}) {
  return (
    <View style={[styles.switchItem, noBorder && { borderBottomWidth: 0 }]}>
      <View style={styles.switchLeft}>
        <View style={styles.switchIcon}>
          <Ionicons name={icon} size={20} color="#6E7DFF" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.switchTitle}>{title}</Text>
          <Text style={styles.switchSubtitle}>{subtitle}</Text>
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

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8F4FF" },
  gradient: { flex: 1 },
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
  placeholder: { width: 42, height: 42 },
  heroCard: {
    minHeight: 142,
    borderRadius: 30,
    padding: 20,
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
    maxWidth: 230,
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.86)",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 5,
    lineHeight: 17,
    maxWidth: 230,
  },
  heroIcon: {
    width: 54,
    height: 54,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  section: {
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 15,
    marginBottom: 12,
  },
  sectionTitle: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 6,
  },
  paragraph: {
    color: "#6F6D91",
    fontSize: 12.5,
    fontWeight: "600",
    lineHeight: 19,
  },
  controlsCard: {
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    paddingHorizontal: 14,
    marginTop: 6,
    marginBottom: 16,
  },
  switchItem: {
    minHeight: 74,
    borderBottomWidth: 1,
    borderBottomColor: "#F0EFF5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  switchLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  switchIcon: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  switchTitle: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  switchSubtitle: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  noticeCard: {
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.86)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  noticeText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 17,
    flex: 1,
  },
  acceptButton: {
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
  },
  acceptButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
});
