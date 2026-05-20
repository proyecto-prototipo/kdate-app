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

export default function InvitePaymentPolicyScreen() {
  const insets = useSafeAreaInsets();

  const [saveReceipts, setSaveReceipts] = useState(true);
  const [paymentAlerts, setPaymentAlerts] = useState(true);
  const [refundAlerts, setRefundAlerts] = useState(true);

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

            <Text style={styles.headerTitle}>Política de pagos</Text>

            <View style={styles.placeholder} />
          </View>

          <LinearGradient
            colors={["#6E7DFF", "#E85CA8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            <View>
              <Text style={styles.heroLabel}>PAGOS KDATE</Text>
              <Text style={styles.heroTitle}>
                Garantías, cobros y reembolsos
              </Text>
              <Text style={styles.heroSubtitle}>
                Reglas claras para proteger tus pagos y cada cita confirmada.
              </Text>
            </View>

            <View style={styles.heroIcon}>
              <Ionicons name="card-outline" size={30} color="#FFFFFF" />
            </View>
          </LinearGradient>

          <View style={styles.summaryRow}>
            <SummaryCard
              label="Garantía"
              value="Activa"
              icon="lock-closed-outline"
            />
            <SummaryCard
              label="Reembolso"
              value="Según caso"
              icon="refresh-circle-outline"
            />
            <SummaryCard
              label="Recibos"
              value="Digital"
              icon="receipt-outline"
            />
          </View>

          <InfoSection
            title="1. Pago en garantía"
            text="Cuando confirmas una cita, el monto queda retenido en garantía. Esto protege tu pago hasta que el servicio sea realizado correctamente o exista una validación del estado de la cita."
          />

          <InfoSection
            title="2. Confirmación del servicio"
            text="El pago se mantiene protegido durante el proceso de coordinación, check-in y desarrollo de la cita. El sistema valida horarios, confirmaciones de llegada y finalización del servicio."
          />

          <InfoSection
            title="3. Liberación del pago"
            text="El pago se libera a la acompañante cuando la cita finaliza correctamente, se cumple el tiempo contratado y no existe ningún reporte activo o disputa pendiente."
          />

          <InfoSection
            title="4. Cancelaciones"
            text="Si cancelas una cita con anticipación suficiente, el monto puede devolverse total o parcialmente según las reglas del servicio. Si la cancelación ocurre muy cerca de la hora pactada, puede aplicarse una penalidad."
          />

          <InfoSection
            title="5. Reembolsos"
            text="Los reembolsos aplican cuando una cita no se realiza por causas válidas, incumplimiento comprobado o error en el servicio. KDate podrá revisar mensajes, horarios, check-in y evidencias antes de aprobar una devolución."
          />

          <InfoSection
            title="6. Extensiones de tiempo"
            text="Si ambas partes desean continuar después del tiempo contratado, se puede solicitar una extensión. El costo adicional se mostrará antes de confirmar el nuevo bloque de tiempo."
          />

          <InfoSection
            title="7. Disputas"
            text="Si reportas un problema durante o después de la cita, KDate puede retener temporalmente el pago mientras revisa la evidencia, el estado del check-in, mensajes y comportamiento de ambas partes."
          />

          <InfoSection
            title="8. Métodos de pago"
            text="El usuario es responsable de registrar métodos de pago válidos. KDate puede solicitar validaciones adicionales para proteger la cuenta y evitar pagos no autorizados."
          />

          <View style={styles.controlsCard}>
            <PaymentSwitch
              title="Guardar recibos"
              subtitle="Conservar recibos digitales de cada cita"
              icon="receipt-outline"
              value={saveReceipts}
              onValueChange={setSaveReceipts}
            />

            <PaymentSwitch
              title="Alertas de pago"
              subtitle="Avisarme cuando un pago sea confirmado"
              icon="notifications-outline"
              value={paymentAlerts}
              onValueChange={setPaymentAlerts}
            />

            <PaymentSwitch
              title="Alertas de reembolso"
              subtitle="Avisarme cuando una devolución cambie de estado"
              icon="refresh-outline"
              value={refundAlerts}
              onValueChange={setRefundAlerts}
              noBorder
            />
          </View>

          <View style={styles.timelineCard}>
            <Text style={styles.timelineTitle}>Flujo de pago</Text>

            <TimelineItem
              icon="checkmark-circle-outline"
              title="Confirmas la cita"
              text="Seleccionas acompañante, horario, lugar y duración."
              active
            />

            <TimelineItem
              icon="card-outline"
              title="Realizas el pago"
              text="El monto se registra y queda protegido en garantía."
              active
            />

            <TimelineItem
              icon="lock-closed-outline"
              title="Pago retenido"
              text="El dinero queda seguro hasta validar el servicio."
              active
            />

            <TimelineItem
              icon="timer-outline"
              title="Cita completada"
              text="Ambas partes confirman llegada y se cumple el tiempo contratado."
              active
            />

            <TimelineItem
              icon="wallet-outline"
              title="Pago liberado"
              text="El monto se libera a la acompañante si no hay reportes."
              active
              noLine
            />
          </View>

          <View style={styles.noticeCard}>
            <Ionicons
              name="information-circle-outline"
              size={22}
              color="#6E7DFF"
            />
            <Text style={styles.noticeText}>
              Esta política es parte del prototipo KDate. Para producción debe
              ser revisada y validada legalmente.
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

function PaymentSwitch({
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

function TimelineItem({
  icon,
  title,
  text,
  active,
  noLine,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  text: string;
  active?: boolean;
  noLine?: boolean;
}) {
  return (
    <View style={styles.timelineItem}>
      <View style={styles.timelineLeft}>
        <View
          style={[styles.timelineIcon, active && styles.timelineIconActive]}
        >
          <Ionicons
            name={icon}
            size={18}
            color={active ? "#FFFFFF" : "#6E7DFF"}
          />
        </View>

        {!noLine && <View style={styles.timelineLine} />}
      </View>

      <View style={styles.timelineContent}>
        <Text style={styles.timelineItemTitle}>{title}</Text>
        <Text style={styles.timelineText}>{text}</Text>
      </View>
    </View>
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
    backgroundColor: "rgba(255,255,255,0.82)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
  },
  placeholder: {
    width: 42,
    height: 42,
  },
  heroCard: {
    minHeight: 150,
    borderRadius: 30,
    padding: 20,
    marginBottom: 14,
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
    fontSize: 23,
    fontWeight: "900",
    marginTop: 6,
    maxWidth: 225,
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
  summaryRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    height: 86,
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
    fontSize: 14.5,
    fontWeight: "900",
  },
  summaryLabel: {
    color: "#6F6D91",
    fontSize: 9.5,
    fontWeight: "800",
    marginTop: 2,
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
  timelineCard: {
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 16,
    marginBottom: 16,
  },
  timelineTitle: {
    color: "#17123B",
    fontSize: 17,
    fontWeight: "900",
    marginBottom: 14,
  },
  timelineItem: {
    flexDirection: "row",
    minHeight: 68,
  },
  timelineLeft: {
    alignItems: "center",
    marginRight: 12,
  },
  timelineIcon: {
    width: 36,
    height: 36,
    borderRadius: 15,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  timelineIconActive: {
    backgroundColor: "#8B5CF6",
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: "#E7E1F2",
    marginTop: 4,
  },
  timelineContent: {
    flex: 1,
    paddingBottom: 13,
  },
  timelineItemTitle: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  timelineText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 16,
    marginTop: 3,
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
