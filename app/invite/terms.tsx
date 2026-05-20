import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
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

export default function InviteTermsScreen() {
  const insets = useSafeAreaInsets();
  const [accepted, setAccepted] = useState(false);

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

            <Text style={styles.headerTitle}>Términos</Text>

            <View style={styles.placeholder} />
          </View>

          <LinearGradient
            colors={["#6E7DFF", "#E85CA8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            <View>
              <Text style={styles.heroLabel}>KDATE</Text>
              <Text style={styles.heroTitle}>Términos y condiciones</Text>
              <Text style={styles.heroSubtitle}>
                Reglas generales para invitar, reservar y usar la plataforma de
                forma segura.
              </Text>
            </View>

            <View style={styles.heroIcon}>
              <Ionicons
                name="document-text-outline"
                size={30}
                color="#FFFFFF"
              />
            </View>
          </LinearGradient>

          <InfoSection
            title="1. Uso de la plataforma"
            text="KDate permite conectar usuarios que desean invitar con acompañantes disponibles para citas, eventos o experiencias sociales dentro de un entorno seguro, privado y verificado."
          />

          <InfoSection
            title="2. Registro de cuenta"
            text="El usuario debe proporcionar información real, actualizada y verificable. El uso de datos falsos, perfiles duplicados o información engañosa puede generar la suspensión o eliminación de la cuenta."
          />

          <InfoSection
            title="3. Verificación de identidad"
            text="Para proteger a la comunidad, KDate puede solicitar validación mediante DNI, fotografía del documento y reconocimiento facial. Esta validación ayuda a reducir riesgos y mejorar la confianza entre usuarios."
          />

          <InfoSection
            title="4. Solicitudes y reservas"
            text="Las solicitudes deben contener información clara sobre fecha, hora, ubicación, duración, tipo de cita y condiciones del servicio. La reserva se considera válida cuando ambas partes aceptan los detalles."
          />

          <InfoSection
            title="5. Pagos y garantía"
            text="Los pagos pueden mantenerse en garantía hasta que el servicio sea completado o confirmado. Las extensiones de tiempo, cargos adicionales, devoluciones o retenciones se gestionan según las políticas de pago de KDate."
          />

          <InfoSection
            title="6. Check-in y confirmación de llegada"
            text="La cita solo inicia cuando ambas personas confirman su llegada. Si solo una parte confirma, el cronómetro no comenzará. Esta regla protege a ambas partes y evita cobros o inicios indebidos."
          />

          <InfoSection
            title="7. Conducta del usuario"
            text="No se permite acoso, violencia, discriminación, amenazas, suplantación de identidad, lenguaje ofensivo, presión indebida ni el uso de la plataforma para fines distintos a los permitidos."
          />

          <InfoSection
            title="8. Cancelaciones"
            text="Las cancelaciones pueden estar sujetas a revisión según el tiempo de aviso, el estado de la cita, el motivo de cancelación y las políticas internas de KDate."
          />

          <InfoSection
            title="9. Seguridad durante la cita"
            text="KDate puede ofrecer funciones como botón SOS, avisos de seguridad, seguimiento del tiempo y reportes. El usuario debe actuar con responsabilidad y respetar las condiciones acordadas."
          />

          <InfoSection
            title="10. Suspensión de cuenta"
            text="KDate puede suspender cuentas que incumplan las normas, generen reportes frecuentes, intenten manipular pagos, suplanten identidades o representen un riesgo para otros usuarios."
          />

          <View style={styles.acceptCard}>
            <Pressable onPress={() => setAccepted(!accepted)}>
              <View style={styles.checkRow}>
                <View
                  style={[styles.checkBox, accepted && styles.checkBoxActive]}
                >
                  {accepted && (
                    <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                  )}
                </View>

                <Text style={styles.checkText}>
                  Declaro haber leído y aceptado los términos y condiciones de
                  KDate.
                </Text>
              </View>
            </Pressable>
          </View>

          <Pressable onPress={() => router.back()}>
            <LinearGradient
              colors={
                accepted ? ["#6E7DFF", "#E85CA8"] : ["#C9C5D8", "#C9C5D8"]
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.acceptButton}
            >
              <Text style={styles.acceptButtonText}>
                {accepted ? "Aceptar y continuar" : "Entendido"}
              </Text>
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
    fontSize: 16,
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
  acceptCard: {
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
    marginBottom: 16,
  },
  checkRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  checkBox: {
    width: 26,
    height: 26,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#DDD7EA",
    alignItems: "center",
    justifyContent: "center",
  },
  checkBoxActive: {
    backgroundColor: "#8B5CF6",
    borderColor: "#8B5CF6",
  },
  checkText: {
    flex: 1,
    color: "#4C4868",
    fontSize: 12,
    fontWeight: "700",
    lineHeight: 17,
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
