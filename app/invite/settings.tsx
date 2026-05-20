import React, { useState } from "react";
import {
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
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { router } from "expo-router";

export default function InviteSettingsScreen() {
  const insets = useSafeAreaInsets();

  const [editMode, setEditMode] = useState(false);

  const [fullName, setFullName] = useState("Daniel Romero");
  const [email, setEmail] = useState("daniel@kdate.com");
  const [phone, setPhone] = useState("987654321");
  const [documentNumber, setDocumentNumber] = useState("74859621");
  const [birthDate, setBirthDate] = useState("12/05/1998");
  const [city, setCity] = useState("Lima");
  const [district, setDistrict] = useState("Miraflores");

  const [profileVisible, setProfileVisible] = useState(true);
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);
  const [allowLocation, setAllowLocation] = useState(true);
  const [onlyVerifiedCompanions, setOnlyVerifiedCompanions] = useState(true);
  const [twoStepVerification, setTwoStepVerification] = useState(false);

  const [notifications, setNotifications] = useState(true);
  const [dateAlerts, setDateAlerts] = useState(true);
  const [messageAlerts, setMessageAlerts] = useState(true);
  const [paymentAlerts, setPaymentAlerts] = useState(true);
  const [reminderAlerts, setReminderAlerts] = useState(true);

  const [darkMode, setDarkMode] = useState(false);

  const [supportSubject, setSupportSubject] = useState("");
  const [supportMessage, setSupportMessage] = useState("");

  function handleSave() {
    setEditMode(false);
  }

  function handleSendSupport() {
    setSupportSubject("");
    setSupportMessage("");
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

            <Text style={styles.headerTitle}>Configuración</Text>

            <Pressable
              onPress={editMode ? handleSave : () => setEditMode(true)}
            >
              <View style={styles.headerAction}>
                <Text style={styles.headerActionText}>
                  {editMode ? "Guardar" : "Editar"}
                </Text>
              </View>
            </Pressable>
          </View>

          <LinearGradient
            colors={["#6E7DFF", "#E85CA8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.mainCard}
          >
            <View>
              <Text style={styles.mainLabel}>CUENTA KDATE</Text>
              <Text style={styles.mainTitle}>{fullName}</Text>
              <Text style={styles.mainSubtitle}>
                Perfil verificado · Modo invitar activo
              </Text>
            </View>

            <View style={styles.mainIcon}>
              <Ionicons name="settings-outline" size={28} color="#FFFFFF" />
            </View>
          </LinearGradient>

          <SectionTitle title="Datos personales" />

          <View style={styles.formCard}>
            <InputField
              label="Nombre completo"
              value={fullName}
              onChangeText={setFullName}
              editable={editMode}
              icon="person-outline"
            />

            <InputField
              label="Correo electrónico"
              value={email}
              onChangeText={setEmail}
              editable={editMode}
              icon="mail-outline"
              keyboardType="email-address"
            />

            <InputField
              label="Teléfono"
              value={phone}
              onChangeText={setPhone}
              editable={editMode}
              icon="call-outline"
              keyboardType="phone-pad"
            />

            <InputField
              label="DNI"
              value={documentNumber}
              onChangeText={setDocumentNumber}
              editable={editMode}
              icon="id-card-outline"
              keyboardType="number-pad"
            />

            <InputField
              label="Fecha de nacimiento"
              value={birthDate}
              onChangeText={setBirthDate}
              editable={editMode}
              icon="calendar-outline"
            />

            <InputField
              label="Ciudad"
              value={city}
              onChangeText={setCity}
              editable={editMode}
              icon="business-outline"
            />

            <InputField
              label="Distrito"
              value={district}
              onChangeText={setDistrict}
              editable={editMode}
              icon="location-outline"
              noMargin
            />
          </View>

          <SectionTitle title="Privacidad y seguridad" />

          <View style={styles.switchCard}>
            <SettingSwitch
              title="Perfil visible"
              subtitle="Permite que acompañantes vean tus datos básicos"
              icon="eye-outline"
              value={profileVisible}
              onValueChange={setProfileVisible}
            />

            <SettingSwitch
              title="Mostrar estado en línea"
              subtitle="Indica si estás disponible para coordinar citas"
              icon="radio-outline"
              value={showOnlineStatus}
              onValueChange={setShowOnlineStatus}
            />

            <SettingSwitch
              title="Permitir ubicación"
              subtitle="Usarla para sugerencias cercanas y check-in"
              icon="location-outline"
              value={allowLocation}
              onValueChange={setAllowLocation}
            />

            <SettingSwitch
              title="Solo acompañantes verificadas"
              subtitle="Mostrar y contactar perfiles validados"
              icon="shield-checkmark-outline"
              value={onlyVerifiedCompanions}
              onValueChange={setOnlyVerifiedCompanions}
            />

            <SettingSwitch
              title="Verificación en dos pasos"
              subtitle="Aumenta la seguridad de tu cuenta"
              icon="lock-closed-outline"
              value={twoStepVerification}
              onValueChange={setTwoStepVerification}
              noBorder
            />
          </View>

          <SectionTitle title="Notificaciones" />

          <View style={styles.switchCard}>
            <SettingSwitch
              title="Notificaciones generales"
              subtitle="Activar o pausar todos los avisos"
              icon="notifications-outline"
              value={notifications}
              onValueChange={setNotifications}
            />

            <SettingSwitch
              title="Confirmaciones de cita"
              subtitle="Avisos cuando una solicitud sea aceptada"
              icon="calendar-outline"
              value={dateAlerts}
              onValueChange={setDateAlerts}
            />

            <SettingSwitch
              title="Mensajes"
              subtitle="Alertas de nuevos chats"
              icon="chatbubble-outline"
              value={messageAlerts}
              onValueChange={setMessageAlerts}
            />

            <SettingSwitch
              title="Pagos y cobros"
              subtitle="Confirmaciones de pagos, extensiones y recibos"
              icon="card-outline"
              value={paymentAlerts}
              onValueChange={setPaymentAlerts}
            />

            <SettingSwitch
              title="Recordatorios de cita"
              subtitle="Alertas antes del check-in o inicio del servicio"
              icon="alarm-outline"
              value={reminderAlerts}
              onValueChange={setReminderAlerts}
              noBorder
            />
          </View>

          <SectionTitle title="Apariencia" />

          <View style={styles.switchCard}>
            <SettingSwitch
              title="Modo oscuro"
              subtitle="Cambiar apariencia de la app"
              icon="moon-outline"
              value={darkMode}
              onValueChange={setDarkMode}
              noBorder
            />
          </View>

          <SectionTitle title="Ayuda y soporte" />

          <View style={styles.supportCard}>
            <Text style={styles.supportTitle}>¿Necesitas ayuda?</Text>
            <Text style={styles.supportSubtitle}>
              Envía una consulta al equipo de soporte de KDate.
            </Text>

            <View style={styles.inputGroup}>
              <View style={styles.inputLabelRow}>
                <Ionicons
                  name="help-circle-outline"
                  size={16}
                  color="#6E7DFF"
                />
                <Text style={styles.inputLabel}>Asunto</Text>
              </View>

              <TextInput
                value={supportSubject}
                onChangeText={setSupportSubject}
                placeholder="Ej. Problema con un pago"
                placeholderTextColor="#8B86A2"
                style={styles.input}
              />
            </View>

            <View style={styles.inputGroup}>
              <View style={styles.inputLabelRow}>
                <Ionicons
                  name="document-text-outline"
                  size={16}
                  color="#6E7DFF"
                />
                <Text style={styles.inputLabel}>Mensaje</Text>
              </View>

              <TextInput
                value={supportMessage}
                onChangeText={setSupportMessage}
                placeholder="Describe brevemente tu consulta..."
                placeholderTextColor="#8B86A2"
                multiline
                style={styles.textArea}
              />
            </View>

            <Pressable onPress={handleSendSupport}>
              <LinearGradient
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.supportButton}
              >
                <Ionicons name="send-outline" size={18} color="#FFFFFF" />
                <Text style={styles.supportButtonText}>Enviar consulta</Text>
              </LinearGradient>
            </Pressable>
          </View>

          <SectionTitle title="Términos y políticas" />

          <View style={styles.policyCard}>
            <PolicyItem
              title="Términos y condiciones"
              subtitle="Reglas generales de uso de KDate"
              icon="document-text-outline"
              onPress={() => router.push("/invite/terms")}
            />

            <PolicyItem
              title="Política de privacidad"
              subtitle="Uso y protección de tus datos"
              icon="shield-outline"
              onPress={() => router.push("/invite/privacy-policy")}
            />

            <PolicyItem
              title="Política de pagos"
              subtitle="Pagos, garantías, extensiones y reembolsos"
              icon="card-outline"
              onPress={() => router.push("/invite/payment-policy")}
              noBorder
            />
          </View>

          <Pressable onPress={() => router.push("/auth/login")}>
            <View style={styles.logoutButton}>
              <Ionicons name="log-out-outline" size={20} color="#F25EA0" />
              <Text style={styles.logoutText}>Cerrar sesión</Text>
            </View>
          </Pressable>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

function InputField({
  label,
  value,
  onChangeText,
  editable,
  icon,
  keyboardType,
  noMargin,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  editable: boolean;
  icon: keyof typeof Ionicons.glyphMap;
  keyboardType?: "default" | "email-address" | "phone-pad" | "number-pad";
  noMargin?: boolean;
}) {
  return (
    <View style={[styles.inputGroup, noMargin && { marginBottom: 0 }]}>
      <View style={styles.inputLabelRow}>
        <Ionicons name={icon} size={16} color="#6E7DFF" />
        <Text style={styles.inputLabel}>{label}</Text>
      </View>

      <TextInput
        value={value}
        editable={editable}
        onChangeText={onChangeText}
        keyboardType={keyboardType || "default"}
        placeholderTextColor="#8B86A2"
        style={[styles.input, !editable && styles.inputDisabled]}
      />
    </View>
  );
}

function SettingSwitch({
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

function PolicyItem({
  title,
  subtitle,
  icon,
  noBorder,
  onPress,
}: {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  noBorder?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress}>
      <View style={[styles.policyItem, noBorder && { borderBottomWidth: 0 }]}>
        <View style={styles.policyLeft}>
          <View style={styles.policyIcon}>
            <Ionicons name={icon} size={20} color="#6E7DFF" />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.policyTitle}>{title}</Text>
            <Text style={styles.policySubtitle}>{subtitle}</Text>
          </View>
        </View>

        <Ionicons name="chevron-forward-outline" size={18} color="#6F6D91" />
      </View>
    </Pressable>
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
  mainCard: {
    minHeight: 130,
    borderRadius: 30,
    padding: 20,
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  mainLabel: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  mainTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
    marginTop: 6,
  },
  mainSubtitle: {
    color: "rgba(255,255,255,0.86)",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 4,
  },
  mainIcon: {
    width: 54,
    height: 54,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  sectionHeader: {
    marginBottom: 10,
  },
  sectionTitle: {
    color: "#17123B",
    fontSize: 19,
    fontWeight: "900",
  },
  formCard: {
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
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
  inputDisabled: {
    backgroundColor: "rgba(255,255,255,0.68)",
    color: "#4C4868",
  },
  textArea: {
    minHeight: 100,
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
  switchCard: {
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    paddingHorizontal: 14,
    marginBottom: 18,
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
    fontSize: 14,
    fontWeight: "900",
  },
  switchSubtitle: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  supportCard: {
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
    marginBottom: 18,
  },
  supportTitle: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
  },
  supportSubtitle: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 16,
    marginTop: 3,
    marginBottom: 14,
  },
  supportButton: {
    height: 52,
    borderRadius: 26,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  supportButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  policyCard: {
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    paddingHorizontal: 14,
    marginBottom: 18,
  },
  policyItem: {
    minHeight: 72,
    borderBottomWidth: 1,
    borderBottomColor: "#F0EFF5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  policyLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  policyIcon: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  policyTitle: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  policySubtitle: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  logoutButton: {
    height: 58,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  logoutText: {
    color: "#F25EA0",
    fontSize: 14,
    fontWeight: "900",
  },
});
