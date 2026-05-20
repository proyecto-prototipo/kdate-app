import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";

type PaymentMethod = {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  active: boolean;
};

type Movement = {
  id: string;
  title: string;
  subtitle: string;
  amount: string;
  status: "Liberado" | "Pendiente" | "Retirado";
  type: "earning" | "withdraw" | "pending";
  icon: keyof typeof Ionicons.glyphMap;
};

const initialMethods: PaymentMethod[] = [
  {
    id: "1",
    title: "Cuenta bancaria",
    subtitle: "BCP · **** 4821",
    icon: "business-outline",
    active: true,
  },
  {
    id: "2",
    title: "Yape",
    subtitle: "987 *** 321",
    icon: "phone-portrait-outline",
    active: false,
  },
  {
    id: "3",
    title: "Plin",
    subtitle: "No conectado",
    icon: "swap-horizontal-outline",
    active: false,
  },
];

const movements: Movement[] = [
  {
    id: "1",
    title: "Cena gourmet · Daniel R.",
    subtitle: "Hoy · 23:10",
    amount: "+ S/ 280",
    status: "Liberado",
    type: "earning",
    icon: "wine-outline",
  },
  {
    id: "2",
    title: "Evento corporativo · Luis G.",
    subtitle: "Ayer · 22:40",
    amount: "+ S/ 480",
    status: "Liberado",
    type: "earning",
    icon: "business-outline",
  },
  {
    id: "3",
    title: "Retiro a cuenta bancaria",
    subtitle: "Ayer · 09:20",
    amount: "- S/ 900",
    status: "Retirado",
    type: "withdraw",
    icon: "arrow-down-circle-outline",
  },
  {
    id: "4",
    title: "Café y caminata · Mateo L.",
    subtitle: "Pendiente de confirmación",
    amount: "+ S/ 140",
    status: "Pendiente",
    type: "pending",
    icon: "cafe-outline",
  },
];

const filters = ["Todos", "Liberados", "Pendientes", "Retiros"];

export default function CompanionEarningsScreen() {
  const insets = useSafeAreaInsets();

  const [activeFilter, setActiveFilter] = useState("Todos");
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [editMethod, setEditMethod] = useState(false);
  const [methods, setMethods] = useState(initialMethods);

  const [withdrawAmount, setWithdrawAmount] = useState("800");
  const [bankName, setBankName] = useState("BCP");
  const [accountNumber, setAccountNumber] = useState("191-4821-9021-77");
  const [holderName, setHolderName] = useState("Valentina Ríos");
  const [phoneNumber, setPhoneNumber] = useState("987654321");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;
  const balanceScale = useRef(new Animated.Value(0.96)).current;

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
      Animated.spring(balanceScale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim, balanceScale]);

  function setActiveMethod(id: string) {
    setMethods((prev) =>
      prev.map((method) => ({
        ...method,
        active: method.id === id,
      }))
    );
  }

  function handleWithdraw() {
    setShowWithdraw(false);
    setWithdrawAmount("");
  }

  const filteredMovements = movements.filter((movement) => {
    if (activeFilter === "Todos") return true;
    if (activeFilter === "Liberados") return movement.status === "Liberado";
    if (activeFilter === "Pendientes") return movement.status === "Pendiente";
    if (activeFilter === "Retiros") return movement.type === "withdraw";
    return true;
  });

  const activeMethod = methods.find((method) => method.active);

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

              <Text style={styles.headerTitle}>Ganancias y pagos</Text>

              <PressableScale onPress={() => setEditMethod(!editMethod)}>
                <View style={styles.headerAction}>
                  <Ionicons
                    name={editMethod ? "checkmark" : "create-outline"}
                    size={21}
                    color="#17123B"
                  />
                </View>
              </PressableScale>
            </View>

            <Animated.View style={{ transform: [{ scale: balanceScale }] }}>
              <LinearGradient
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.balanceCard}
              >
                <View style={styles.balanceTop}>
                  <View>
                    <Text style={styles.balanceLabel}>BALANCE DISPONIBLE</Text>
                    <Text style={styles.balanceAmount}>S/ 1,280.00</Text>
                    <Text style={styles.balanceMeta}>
                      Disponible para retiro inmediato
                    </Text>
                  </View>

                  <View style={styles.balanceIcon}>
                    <Ionicons name="wallet-outline" size={30} color="#FFFFFF" />
                  </View>
                </View>

                <View style={styles.balanceBottom}>
                  <View style={styles.securePill}>
                    <Ionicons name="shield-checkmark" size={13} color="#FFFFFF" />
                    <Text style={styles.secureText}>Pagos protegidos</Text>
                  </View>

                  <PressableScale onPress={() => setShowWithdraw(true)}>
                    <View style={styles.withdrawPill}>
                      <Text style={styles.withdrawPillText}>Retirar</Text>
                    </View>
                  </PressableScale>
                </View>
              </LinearGradient>
            </Animated.View>

            <View style={styles.metricsRow}>
              <MetricCard label="Hoy" value="S/ 480" icon="today-outline" active />
              <MetricCard label="Semana" value="S/ 2.3k" icon="calendar-outline" />
              <MetricCard label="Mes" value="S/ 7.8k" icon="trending-up-outline" />
            </View>

            {showWithdraw ? (
              <View style={styles.withdrawBox}>
                <View style={styles.withdrawHeader}>
                  <View>
                    <Text style={styles.withdrawTitle}>Solicitar retiro</Text>
                    <Text style={styles.withdrawSubtitle}>
                      Se enviará a {activeMethod?.title || "tu método activo"}
                    </Text>
                  </View>

                  <PressableScale onPress={() => setShowWithdraw(false)}>
                    <View style={styles.closeButton}>
                      <Ionicons name="close" size={18} color="#6F6D91" />
                    </View>
                  </PressableScale>
                </View>

                <View style={styles.amountInputBox}>
                  <Text style={styles.currencyLabel}>S/</Text>
                  <TextInput
                    value={withdrawAmount}
                    onChangeText={setWithdrawAmount}
                    keyboardType="number-pad"
                    placeholder="0"
                    placeholderTextColor="#8B86A2"
                    style={styles.amountInput}
                  />
                </View>

                <View style={styles.withdrawInfoRow}>
                  <InfoPill label="Disponible" value="S/ 1,280" />
                  <InfoPill label="Comisión" value="S/ 0.00" />
                  <InfoPill label="Tiempo" value="24h" />
                </View>

                <PressableScale onPress={handleWithdraw}>
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.confirmWithdrawButton}
                  >
                    <Ionicons name="arrow-down-circle-outline" size={20} color="#FFFFFF" />
                    <Text style={styles.confirmWithdrawText}>Confirmar retiro</Text>
                  </LinearGradient>
                </PressableScale>
              </View>
            ) : null}

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Método de cobro</Text>
              <PressableScale onPress={() => setEditMethod(!editMethod)}>
                <Text style={styles.sectionAction}>
                  {editMethod ? "Listo" : "Editar"}
                </Text>
              </PressableScale>
            </View>

            <View style={styles.methodsList}>
              {methods.map((method) => (
                <PressableScale
                  key={method.id}
                  onPress={() => setActiveMethod(method.id)}
                >
                  <View
                    style={[
                      styles.methodCard,
                      method.active && styles.methodCardActive,
                    ]}
                  >
                    <LinearGradient
                      colors={
                        method.active
                          ? ["#6E7DFF", "#E85CA8"]
                          : ["#F4F3FF", "#FCE7F3"]
                      }
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.methodIcon}
                    >
                      <Ionicons
                        name={method.icon}
                        size={22}
                        color={method.active ? "#FFFFFF" : "#6E7DFF"}
                      />
                    </LinearGradient>

                    <View style={styles.methodInfo}>
                      <Text style={styles.methodTitle}>{method.title}</Text>
                      <Text style={styles.methodSubtitle}>{method.subtitle}</Text>
                    </View>

                    {method.active ? (
                      <View style={styles.activeCheck}>
                        <Ionicons name="checkmark" size={15} color="#FFFFFF" />
                      </View>
                    ) : (
                      <View style={styles.emptyCheck} />
                    )}
                  </View>
                </PressableScale>
              ))}
            </View>

            {editMethod ? (
              <View style={styles.editBox}>
                <Text style={styles.editTitle}>Editar datos de cobro</Text>

                <InputField
                  label="Banco"
                  value={bankName}
                  onChangeText={setBankName}
                  icon="business-outline"
                />

                <InputField
                  label="Número de cuenta"
                  value={accountNumber}
                  onChangeText={setAccountNumber}
                  icon="card-outline"
                />

                <InputField
                  label="Titular"
                  value={holderName}
                  onChangeText={setHolderName}
                  icon="person-outline"
                />

                <InputField
                  label="Celular Yape / Plin"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  icon="phone-portrait-outline"
                  keyboardType="number-pad"
                />

                <PressableScale onPress={() => setEditMethod(false)}>
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.saveMethodButton}
                  >
                    <Text style={styles.saveMethodText}>Guardar método de cobro</Text>
                  </LinearGradient>
                </PressableScale>
              </View>
            ) : null}

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Resumen de pagos</Text>
            </View>

            <View style={styles.summaryGrid}>
              <SummaryCard label="Liberado" value="S/ 1,280" icon="checkmark-circle-outline" />
              <SummaryCard label="Pendiente" value="S/ 420" icon="time-outline" />
              <SummaryCard label="En garantía" value="S/ 280" icon="lock-closed-outline" />
              <SummaryCard label="Comisiones" value="S/ 0" icon="receipt-outline" />
            </View>

            <View style={styles.securityCard}>
              <View style={styles.securityIcon}>
                <Ionicons name="shield-checkmark-outline" size={24} color="#6E7DFF" />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.securityTitle}>Sistema de garantía KDate</Text>
                <Text style={styles.securityText}>
                  Los pagos se mantienen protegidos hasta que ambas partes confirmen
                  la cita. Luego, el monto se libera automáticamente a tu balance.
                </Text>
              </View>
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Movimientos</Text>
              <Text style={styles.sectionAction}>Exportar</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filtersRow}
            >
              {filters.map((filter) => {
                const isActive = filter === activeFilter;

                return (
                  <PressableScale key={filter} onPress={() => setActiveFilter(filter)}>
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

            <View style={styles.movementsList}>
              {filteredMovements.map((movement, index) => (
                <MovementCard key={movement.id} item={movement} delay={index * 90} />
              ))}
            </View>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function MetricCard({
  label,
  value,
  icon,
  active,
}: {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  active?: boolean;
}) {
  return (
    <View style={[styles.metricCard, active && styles.metricCardActive]}>
      <Ionicons
        name={icon}
        size={20}
        color={active ? "#FFFFFF" : "#6E7DFF"}
      />
      <Text style={[styles.metricValue, active && styles.metricValueActive]}>
        {value}
      </Text>
      <Text style={[styles.metricLabel, active && styles.metricLabelActive]}>
        {label}
      </Text>
    </View>
  );
}

function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoPill}>
      <Text style={styles.infoPillValue}>{value}</Text>
      <Text style={styles.infoPillLabel}>{label}</Text>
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
        <Ionicons name={icon} size={20} color="#6E7DFF" />
      </View>
      <Text style={styles.summaryValue}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

function InputField({
  label,
  value,
  onChangeText,
  icon,
  keyboardType,
}: {
  label: string;
  value: string;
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
        onChangeText={onChangeText}
        keyboardType={keyboardType || "default"}
        placeholderTextColor="#8B86A2"
        style={styles.input}
      />
    </View>
  );
}

function MovementCard({ item, delay }: { item: Movement; delay: number }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(18)).current;
  const scale = useRef(new Animated.Value(0.97)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 330,
          useNativeDriver: true,
        }),
        Animated.spring(translate, {
          toValue: 0,
          friction: 7,
          tension: 75,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }),
      ]).start();
    }, delay);

    return () => clearTimeout(timer);
  }, [delay, opacity, translate, scale]);

  const isWithdraw = item.type === "withdraw";
  const isPending = item.status === "Pendiente";

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY: translate }, { scale }],
      }}
    >
      <View style={styles.movementCard}>
        <View
          style={[
            styles.movementIcon,
            isWithdraw && styles.withdrawIcon,
            isPending && styles.pendingIcon,
          ]}
        >
          <Ionicons
            name={item.icon}
            size={21}
            color={isWithdraw ? "#EF4444" : isPending ? "#F59E0B" : "#10B981"}
          />
        </View>

        <View style={styles.movementInfo}>
          <Text style={styles.movementTitle}>{item.title}</Text>
          <Text style={styles.movementSubtitle}>{item.subtitle}</Text>

          <View
            style={[
              styles.statusBadge,
              item.status === "Liberado" && styles.releasedBadge,
              item.status === "Pendiente" && styles.pendingBadge,
              item.status === "Retirado" && styles.withdrawBadge,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                item.status === "Liberado" && styles.releasedText,
                item.status === "Pendiente" && styles.pendingText,
                item.status === "Retirado" && styles.withdrawText,
              ]}
            >
              {item.status}
            </Text>
          </View>
        </View>

        <Text
          style={[
            styles.movementAmount,
            isWithdraw && styles.movementAmountWithdraw,
            isPending && styles.movementAmountPending,
          ]}
        >
          {item.amount}
        </Text>
      </View>
    </Animated.View>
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
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.82)",
    alignItems: "center",
    justifyContent: "center",
  },
  balanceCard: {
    minHeight: 188,
    borderRadius: 32,
    padding: 22,
    marginBottom: 14,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 7,
  },
  balanceTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 38,
  },
  balanceLabel: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.6,
    marginBottom: 7,
  },
  balanceAmount: {
    color: "#FFFFFF",
    fontSize: 35,
    fontWeight: "900",
    letterSpacing: -0.8,
  },
  balanceMeta: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 5,
  },
  balanceIcon: {
    width: 56,
    height: 56,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  balanceBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  securePill: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.2)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  secureText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },
  withdrawPill: {
    height: 36,
    paddingHorizontal: 18,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  withdrawPillText: {
    color: "#8B5CF6",
    fontSize: 12,
    fontWeight: "900",
  },
  metricsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  metricCard: {
    flex: 1,
    height: 88,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    alignItems: "center",
    justifyContent: "center",
  },
  metricCardActive: {
    backgroundColor: "#A855F7",
  },
  metricValue: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "900",
    marginTop: 5,
  },
  metricValueActive: {
    color: "#FFFFFF",
  },
  metricLabel: {
    color: "#6F6D91",
    fontSize: 10.5,
    fontWeight: "800",
    marginTop: 2,
  },
  metricLabelActive: {
    color: "#FFFFFF",
  },
  withdrawBox: {
    borderRadius: 28,
    padding: 16,
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    marginBottom: 18,
  },
  withdrawHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  withdrawTitle: {
    color: "#17123B",
    fontSize: 18,
    fontWeight: "900",
  },
  withdrawSubtitle: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "700",
    marginTop: 3,
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  amountInputBox: {
    height: 72,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F1EDF7",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    marginBottom: 12,
  },
  currencyLabel: {
    color: "#8B5CF6",
    fontSize: 25,
    fontWeight: "900",
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    color: "#17123B",
    fontSize: 30,
    fontWeight: "900",
  },
  withdrawInfoRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
  },
  infoPill: {
    flex: 1,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  infoPillValue: {
    color: "#17123B",
    fontSize: 13,
    fontWeight: "900",
  },
  infoPillLabel: {
    color: "#6F6D91",
    fontSize: 9.5,
    fontWeight: "800",
    marginTop: 2,
  },
  confirmWithdrawButton: {
    height: 54,
    borderRadius: 27,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  confirmWithdrawText: {
    color: "#FFFFFF",
    fontSize: 14,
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
  sectionAction: {
    color: "#C25CE7",
    fontSize: 12,
    fontWeight: "900",
  },
  methodsList: {
    gap: 11,
    marginBottom: 18,
  },
  methodCard: {
    minHeight: 76,
    borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  methodCardActive: {
    borderColor: "rgba(194,92,231,0.4)",
  },
  methodIcon: {
    width: 48,
    height: 48,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  methodInfo: {
    flex: 1,
  },
  methodTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  methodSubtitle: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "700",
    marginTop: 3,
  },
  activeCheck: {
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: "#10B981",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyCheck: {
    width: 25,
    height: 25,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#DDD7EA",
  },
  editBox: {
    borderRadius: 28,
    padding: 16,
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    marginBottom: 18,
  },
  editTitle: {
    color: "#17123B",
    fontSize: 17,
    fontWeight: "900",
    marginBottom: 13,
  },
  inputGroup: {
    marginBottom: 12,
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
    height: 48,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F1EDF7",
    paddingHorizontal: 14,
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "800",
  },
  saveMethodButton: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  saveMethodText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  summaryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 18,
  },
  summaryCard: {
    width: "47.8%",
    height: 104,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 13,
    justifyContent: "center",
  },
  summaryIcon: {
    width: 36,
    height: 36,
    borderRadius: 14,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  summaryValue: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
  },
  summaryLabel: {
    color: "#6F6D91",
    fontSize: 10.5,
    fontWeight: "800",
    marginTop: 2,
  },
  securityCard: {
    minHeight: 88,
    borderRadius: 26,
    padding: 14,
    backgroundColor: "rgba(255,255,255,0.82)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 18,
  },
  securityIcon: {
    width: 46,
    height: 46,
    borderRadius: 18,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  securityTitle: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
    marginBottom: 3,
  },
  securityText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 16,
  },
  filtersRow: {
    gap: 8,
    paddingBottom: 14,
  },
  filterActive: {
    height: 34,
    paddingHorizontal: 17,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  filterActiveText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  filterInactive: {
    height: 34,
    paddingHorizontal: 17,
    borderRadius: 17,
    backgroundColor: "rgba(255,255,255,0.86)",
    alignItems: "center",
    justifyContent: "center",
  },
  filterInactiveText: {
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "900",
  },
  movementsList: {
    gap: 12,
  },
  movementCard: {
    minHeight: 82,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#C56BE7",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 7,
    },
    elevation: 2,
  },
  movementIcon: {
    width: 46,
    height: 46,
    borderRadius: 18,
    backgroundColor: "#DDF8EA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  withdrawIcon: {
    backgroundColor: "#FFE2E2",
  },
  pendingIcon: {
    backgroundColor: "#FEF3C7",
  },
  movementInfo: {
    flex: 1,
  },
  movementTitle: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  movementSubtitle: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "700",
    marginTop: 3,
  },
  statusBadge: {
    alignSelf: "flex-start",
    marginTop: 7,
    height: 24,
    paddingHorizontal: 9,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  releasedBadge: {
    backgroundColor: "#DDF8EA",
  },
  pendingBadge: {
    backgroundColor: "#FEF3C7",
  },
  withdrawBadge: {
    backgroundColor: "#FFE2E2",
  },
  statusText: {
    fontSize: 10,
    fontWeight: "900",
  },
  releasedText: {
    color: "#10B981",
  },
  pendingText: {
    color: "#D97706",
  },
  withdrawText: {
    color: "#EF4444",
  },
  movementAmount: {
    color: "#10B981",
    fontSize: 15,
    fontWeight: "900",
    marginLeft: 8,
  },
  movementAmountWithdraw: {
    color: "#EF4444",
  },
  movementAmountPending: {
    color: "#D97706",
  },
});