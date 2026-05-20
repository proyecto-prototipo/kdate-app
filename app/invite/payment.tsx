import { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

type PaymentMethod = "card" | "yape" | "wallet";

export default function PaymentScreen() {
  const insets = useSafeAreaInsets();

  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("card");
  const [verificationCode, setVerificationCode] = useState("");
  const [operationNumber, setOperationNumber] = useState("");
  const [phoneLastDigits, setPhoneLastDigits] = useState("");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(28)).current;
  const cardScale = useRef(new Animated.Value(0.97)).current;
  const bottomTranslate = useRef(new Animated.Value(28)).current;
  const pulseScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 480,
          useNativeDriver: true,
        }),
        Animated.timing(translateAnim, {
          toValue: 0,
          duration: 480,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.spring(cardScale, {
          toValue: 1,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }),
        Animated.spring(bottomTranslate, {
          toValue: 0,
          friction: 7,
          tension: 80,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseScale, {
          toValue: 1.06,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseScale, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [fadeAnim, translateAnim, cardScale, bottomTranslate, pulseScale]);

  const amounts = useMemo(() => {
    const fare = 300;
    const serviceFee = 15;
    const total = fare + serviceFee;
    const walletBalance = 512;
    const walletRemaining = walletBalance - total;

    return {
      fare,
      serviceFee,
      total,
      walletBalance,
      walletRemaining,
    };
  }, []);

  function handlePay() {
    if (isProcessingPayment) return;

    if (selectedMethod === "yape") {
      if (verificationCode.trim().length < 6) {
        Alert.alert(
          "Código incompleto",
          "Ingresa el código de verificación de Yape para continuar.",
        );
        return;
      }

      if (operationNumber.trim().length < 6) {
        Alert.alert(
          "Número de operación incompleto",
          "Ingresa el número de operación que aparece en tu comprobante de Yape.",
        );
        return;
      }

      if (phoneLastDigits.trim().length !== 3) {
        Alert.alert(
          "Celular incompleto",
          "Ingresa los últimos 3 dígitos del celular con el que realizaste el Yape.",
        );
        return;
      }
    }

    if (selectedMethod === "wallet" && amounts.walletRemaining < 0) {
      Alert.alert(
        "Saldo insuficiente",
        "Tu Wallet no tiene saldo suficiente para completar este pago.",
      );
      return;
    }

    setIsProcessingPayment(true);

    setTimeout(() => {
      router.replace("/invite/chat");
    }, 1800);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <LinearGradient
        colors={["#EEF1FF", "#F8F4FF", "#F8D3E3"]}
        locations={[0, 0.48, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Animated.View
            style={[
              styles.container,
              {
                opacity: fadeAnim,
                transform: [{ translateY: translateAnim }],
              },
            ]}
          >
            <View style={styles.topBar}>
              <PressableScale onPress={() => router.back()}>
                <View style={styles.backButton}>
                  <Ionicons name="chevron-back" size={24} color="#17123B" />
                </View>
              </PressableScale>

              <Text style={styles.topTitle}>Pagar</Text>

              <View style={styles.topPlaceholder} />
            </View>

            <Text style={styles.title}>Confirma y paga</Text>
            <Text style={styles.subtitle}>
              Tu pago queda en custodia hasta finalizar la cita.
            </Text>

            <Text style={styles.sectionLabel}>MÉTODO</Text>

            <View style={styles.methodRow}>
              <PaymentMethodButton
                label="Tarjeta"
                icon="card-outline"
                active={selectedMethod === "card"}
                onPress={() => setSelectedMethod("card")}
              />

              <PaymentMethodButton
                label="Yape"
                icon="phone-portrait-outline"
                active={selectedMethod === "yape"}
                onPress={() => setSelectedMethod("yape")}
              />

              <PaymentMethodButton
                label="Wallet"
                icon="wallet-outline"
                active={selectedMethod === "wallet"}
                onPress={() => setSelectedMethod("wallet")}
              />
            </View>

            {selectedMethod === "card" ? (
              <Animated.View style={{ transform: [{ scale: cardScale }] }}>
                <LinearGradient
                  colors={["#6E7DFF", "#A868F0", "#E85CA8"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.creditCard}
                >
                  <View style={styles.cardTopRow}>
                    <View>
                      <Text style={styles.creditCardSmallLabel}>
                        Tarjeta principal
                      </Text>
                      <Text style={styles.creditCardBrand}>Kdate Card</Text>
                    </View>

                    <Animated.View
                      style={[
                        styles.cardVerifiedBadge,
                        {
                          transform: [{ scale: pulseScale }],
                        },
                      ]}
                    >
                      <Ionicons
                        name="shield-checkmark"
                        size={16}
                        color="#FFFFFF"
                      />
                    </Animated.View>
                  </View>

                  <Text style={styles.cardNumber}>•••• •••• •••• 4827</Text>

                  <View style={styles.cardBottomRow}>
                    <View>
                      <Text style={styles.creditCardMetaLabel}>TITULAR</Text>
                      <Text style={styles.creditCardMetaValue}>DANIEL R.</Text>
                    </View>

                    <View>
                      <Text style={styles.creditCardMetaLabel}>VENCE</Text>
                      <Text style={styles.creditCardMetaValue}>12/27</Text>
                    </View>
                  </View>
                </LinearGradient>

                <View style={styles.cardInfoBox}>
                  <View style={styles.cardInfoIcon}>
                    <Ionicons
                      name="lock-closed-outline"
                      size={18}
                      color="#6E7DFF"
                    />
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardInfoTitle}>
                      Pago seguro con custodia
                    </Text>
                    <Text style={styles.cardInfoText}>
                      El monto se retiene y solo se libera cuando finalice la
                      cita.
                    </Text>
                  </View>
                </View>
              </Animated.View>
            ) : null}

            {selectedMethod === "yape" ? (
              <Animated.View style={{ transform: [{ scale: cardScale }] }}>
                <View style={styles.yapeCard}>
                  <View style={styles.yapeTopRow}>
                    <View style={styles.yapeIconWrap}>
                      <Ionicons
                        name="phone-portrait-outline"
                        size={22}
                        color="#A855F7"
                      />
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text style={styles.yapeTitle}>Pago con Yape</Text>
                      <Text style={styles.yapeSubtitle}>
                        Realiza el pago en Yape y registra los datos de tu
                        comprobante.
                      </Text>
                    </View>
                  </View>

                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.yapeAmountBox}
                  >
                    <View>
                      <Text style={styles.yapeAmountLabel}>Monto a yapear</Text>
                      <Text style={styles.yapeAmountValue}>
                        S/ {amounts.total}
                      </Text>
                    </View>

                    <View style={styles.yapeQrPlaceholder}>
                      <Ionicons
                        name="qr-code-outline"
                        size={26}
                        color="#FFFFFF"
                      />
                    </View>
                  </LinearGradient>

                  <View style={styles.yapeInfoBox}>
                    <View style={styles.yapeInfoRow}>
                      <Text style={styles.yapeInfoLabel}>Número afiliado</Text>
                      <Text style={styles.yapeInfoValue}>+51 987 654 321</Text>
                    </View>

                    <View style={styles.yapeDivider} />

                    <View style={styles.yapeInfoRow}>
                      <Text style={styles.yapeInfoLabel}>Titular</Text>
                      <Text style={styles.yapeInfoValue}>KDATE PREMIUM</Text>
                    </View>
                  </View>

                  <View style={styles.instructionCard}>
                    <View style={styles.instructionIcon}>
                      <Ionicons
                        name="information-circle-outline"
                        size={19}
                        color="#7C3AED"
                      />
                    </View>

                    <Text style={styles.instructionText}>
                      Abre Yape, realiza el pago por el monto indicado y copia
                      los datos de tu comprobante.
                    </Text>
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>
                      Código de verificación
                    </Text>

                    <View style={styles.inputContainer}>
                      <Ionicons
                        name="key-outline"
                        size={20}
                        color="#7B7694"
                        style={styles.inputIcon}
                      />

                      <TextInput
                        value={verificationCode}
                        onChangeText={setVerificationCode}
                        placeholder="Ej. 123456"
                        placeholderTextColor="#8D89A7"
                        keyboardType="number-pad"
                        maxLength={8}
                        style={styles.input}
                      />
                    </View>

                    <Text style={styles.helperText}>
                      Código generado por Yape para validar la operación.
                    </Text>
                  </View>

                  <View style={styles.doubleInputRow}>
                    <View style={styles.doubleInputItem}>
                      <Text style={styles.inputLabel}>N° operación</Text>

                      <View style={styles.inputContainerSmall}>
                        <Ionicons
                          name="receipt-outline"
                          size={18}
                          color="#7B7694"
                          style={styles.inputIcon}
                        />

                        <TextInput
                          value={operationNumber}
                          onChangeText={setOperationNumber}
                          placeholder="000000"
                          placeholderTextColor="#8D89A7"
                          keyboardType="number-pad"
                          maxLength={12}
                          style={styles.input}
                        />
                      </View>
                    </View>

                    <View style={styles.doubleInputItem}>
                      <Text style={styles.inputLabel}>Últimos 3 dígitos</Text>

                      <View style={styles.inputContainerSmall}>
                        <Ionicons
                          name="call-outline"
                          size={18}
                          color="#7B7694"
                          style={styles.inputIcon}
                        />

                        <TextInput
                          value={phoneLastDigits}
                          onChangeText={setPhoneLastDigits}
                          placeholder="321"
                          placeholderTextColor="#8D89A7"
                          keyboardType="number-pad"
                          maxLength={3}
                          style={styles.input}
                        />
                      </View>
                    </View>
                  </View>
                </View>
              </Animated.View>
            ) : null}

            {selectedMethod === "wallet" ? (
              <Animated.View style={{ transform: [{ scale: cardScale }] }}>
                <View style={styles.walletCard}>
                  <View style={styles.walletTopRow}>
                    <View style={styles.walletIconWrap}>
                      <Ionicons
                        name="wallet-outline"
                        size={22}
                        color="#6E7DFF"
                      />
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text style={styles.walletTitle}>Wallet Kdate</Text>
                      <Text style={styles.walletSubtitle}>
                        Usa tu saldo disponible para pagar más rápido.
                      </Text>
                    </View>
                  </View>

                  <LinearGradient
                    colors={["#EEF1FF", "#FFF1F8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.walletBalanceBox}
                  >
                    <View>
                      <Text style={styles.walletBalanceLabel}>
                        Saldo disponible
                      </Text>
                      <Text style={styles.walletBalanceValue}>
                        S/ {amounts.walletBalance}
                      </Text>
                    </View>

                    <View style={styles.walletMiniIcon}>
                      <Ionicons
                        name="sparkles-outline"
                        size={24}
                        color="#C25CE7"
                      />
                    </View>
                  </LinearGradient>

                  <View style={styles.walletResumeBox}>
                    <View style={styles.walletResumeRow}>
                      <Text style={styles.walletResumeLabel}>Pago actual</Text>
                      <Text style={styles.walletResumeValue}>
                        - S/ {amounts.total}
                      </Text>
                    </View>

                    <View style={styles.walletResumeDivider} />

                    <View style={styles.walletResumeRow}>
                      <Text style={styles.walletResumeLabel}>
                        Saldo después del pago
                      </Text>
                      <Text
                        style={[
                          styles.walletResumeValue,
                          amounts.walletRemaining < 0 && styles.walletNegative,
                        ]}
                      >
                        S/ {amounts.walletRemaining}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.walletNote}>
                    <Ionicons name="flash-outline" size={17} color="#E85CA8" />
                    <Text style={styles.walletNoteText}>
                      Con Wallet el pago se confirma al instante y queda en
                      custodia.
                    </Text>
                  </View>
                </View>
              </Animated.View>
            ) : null}

            <View style={styles.summaryCard}>
              <PriceRow label="Tarifa" value={`S/${amounts.fare}`} />

              <PriceRow
                label="Tarifa de servicio"
                value={`S/${amounts.serviceFee}`}
              />

              <View style={styles.divider} />

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>S/ {amounts.total}</Text>
              </View>
            </View>

            <View style={styles.protectedRow}>
              <Ionicons
                name="shield-checkmark-outline"
                size={16}
                color="#22C55E"
              />
              <Text style={styles.protectedText}>
                Pago protegido. Liberamos los fondos al finalizar.
              </Text>
            </View>
          </Animated.View>
        </ScrollView>

        <Animated.View
          style={[
            styles.bottomBar,
            { transform: [{ translateY: bottomTranslate }] },
          ]}
        >
          <PressableScale onPress={handlePay} style={{ width: "100%" }}>
            <LinearGradient
              colors={["#5E73F2", "#E85CA8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.payButton}
            >
              {isProcessingPayment ? (
                <View style={styles.processingRow}>
                  <Ionicons name="sync-outline" size={18} color="#FFFFFF" />
                  <Text style={styles.payButtonText}>Procesando pago...</Text>
                </View>
              ) : (
                <Text style={styles.payButtonText}>
                  Pagar S/ {amounts.total}
                </Text>
              )}
            </LinearGradient>
          </PressableScale>
        </Animated.View>
      </LinearGradient>
    </SafeAreaView>
  );
}

function PaymentMethodButton({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <PressableScale onPress={onPress} style={styles.methodButtonWrapper}>
      <View style={[styles.methodButton, active && styles.methodButtonActive]}>
        <Ionicons name={icon} size={22} color="#17123B" />
        <Text style={styles.methodText}>{label}</Text>
      </View>
    </PressableScale>
  );
}

function PriceRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.priceRow}>
      <Text style={styles.priceRowLabel}>{label}</Text>
      <Text style={styles.priceRowValue}>{value}</Text>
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
      toValue: 0.98,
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
    backgroundColor: "#F7F2FA",
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  container: {
    paddingHorizontal: 18,
    paddingTop: 14,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.75)",
    alignItems: "center",
    justifyContent: "center",
  },
  topTitle: {
    fontSize: 17,
    color: "#17123B",
    fontWeight: "900",
  },
  topPlaceholder: {
    width: 42,
    height: 42,
  },
  title: {
    fontSize: 24,
    lineHeight: 30,
    color: "#17123B",
    fontWeight: "900",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: "#6F6D91",
    fontWeight: "500",
    marginBottom: 18,
  },
  sectionLabel: {
    color: "#7B7694",
    fontSize: 12,
    fontWeight: "900",
    marginBottom: 10,
    letterSpacing: 0.4,
  },
  methodRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
  },
  methodButtonWrapper: {
    flex: 1,
  },
  methodButton: {
    minHeight: 60,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.86)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingVertical: 8,
  },
  methodButtonActive: {
    borderColor: "#C25CE7",
    borderWidth: 1.5,
    backgroundColor: "#FFFFFF",
  },
  methodText: {
    color: "#17123B",
    fontSize: 12,
    fontWeight: "800",
  },
  creditCard: {
    borderRadius: 28,
    padding: 16,
    minHeight: 136,
    marginBottom: 14,
    justifyContent: "space-between",
    shadowColor: "#D946EF",
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 5,
  },
  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  creditCardSmallLabel: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 12,
    fontWeight: "700",
  },
  creditCardBrand: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
    marginTop: 2,
  },
  cardVerifiedBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "rgba(255,255,255,0.22)",
    alignItems: "center",
    justifyContent: "center",
  },
  cardNumber: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: 2.5,
    marginVertical: 10,
  },
  cardBottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  creditCardMetaLabel: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 11,
    fontWeight: "700",
    marginBottom: 2,
  },
  creditCardMetaValue: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  cardInfoBox: {
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    padding: 14,
    flexDirection: "row",
    gap: 12,
    marginBottom: 14,
  },
  cardInfoIcon: {
    width: 38,
    height: 38,
    borderRadius: 15,
    backgroundColor: "#EEF1FF",
    alignItems: "center",
    justifyContent: "center",
  },
  cardInfoTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
    marginBottom: 4,
  },
  cardInfoText: {
    color: "#6F6D91",
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: "500",
  },
  yapeCard: {
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    padding: 16,
    marginBottom: 14,
  },
  yapeTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 14,
  },
  yapeIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: "#F8EEFF",
    alignItems: "center",
    justifyContent: "center",
  },
  yapeTitle: {
    color: "#17123B",
    fontSize: 17,
    fontWeight: "900",
    marginBottom: 2,
  },
  yapeSubtitle: {
    color: "#6F6D91",
    fontSize: 13,
    lineHeight: 19,
    fontWeight: "500",
  },
  yapeAmountBox: {
    minHeight: 92,
    borderRadius: 22,
    padding: 16,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  yapeAmountLabel: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 4,
  },
  yapeAmountValue: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "900",
  },
  yapeQrPlaceholder: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  yapeInfoBox: {
    borderRadius: 18,
    backgroundColor: "#FAF7FD",
    padding: 12,
    marginBottom: 14,
  },
  yapeInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  yapeInfoLabel: {
    color: "#8B86A2",
    fontSize: 11,
    fontWeight: "700",
  },
  yapeInfoValue: {
    color: "#17123B",
    fontSize: 13,
    fontWeight: "900",
  },
  yapeDivider: {
    height: 1,
    backgroundColor: "#ECE7F4",
    marginVertical: 10,
  },
  instructionCard: {
    borderRadius: 18,
    backgroundColor: "#F8F3FF",
    padding: 12,
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  instructionIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#EFE4FF",
    alignItems: "center",
    justifyContent: "center",
  },
  instructionText: {
    flex: 1,
    color: "#6F6D91",
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: "600",
  },
  inputGroup: {
    width: "100%",
  },
  inputLabel: {
    color: "#17123B",
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 8,
  },
  inputContainer: {
    height: 54,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#ECE7F4",
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  inputContainerSmall: {
    height: 50,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#ECE7F4",
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: "#17123B",
    fontSize: 15,
    fontWeight: "600",
  },
  helperText: {
    marginTop: 8,
    color: "#8B86A2",
    fontSize: 12,
    lineHeight: 17,
    fontWeight: "500",
  },
  doubleInputRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
  },
  doubleInputItem: {
    flex: 1,
  },
  walletCard: {
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    padding: 16,
    marginBottom: 14,
  },
  walletTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 14,
  },
  walletIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: "#EEF1FF",
    alignItems: "center",
    justifyContent: "center",
  },
  walletTitle: {
    color: "#17123B",
    fontSize: 17,
    fontWeight: "900",
    marginBottom: 2,
  },
  walletSubtitle: {
    color: "#6F6D91",
    fontSize: 13,
    lineHeight: 19,
    fontWeight: "500",
  },
  walletBalanceBox: {
    borderRadius: 22,
    padding: 16,
    minHeight: 104,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  walletBalanceLabel: {
    color: "#8B86A2",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 4,
  },
  walletBalanceValue: {
    color: "#6E7DFF",
    fontSize: 32,
    fontWeight: "900",
  },
  walletMiniIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.86)",
    alignItems: "center",
    justifyContent: "center",
  },
  walletResumeBox: {
    borderRadius: 18,
    backgroundColor: "#FAF7FD",
    padding: 12,
    marginBottom: 12,
  },
  walletResumeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  walletResumeLabel: {
    color: "#6F6D91",
    fontSize: 13,
    fontWeight: "600",
  },
  walletResumeValue: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  walletResumeDivider: {
    height: 1,
    backgroundColor: "#ECE7F4",
    marginVertical: 10,
  },
  walletNegative: {
    color: "#F43F5E",
  },
  walletNote: {
    borderRadius: 18,
    backgroundColor: "#FFF5FB",
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  walletNoteText: {
    flex: 1,
    color: "#6F6D91",
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: "600",
  },
  summaryCard: {
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    padding: 16,
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  priceRowLabel: {
    color: "#6F6D91",
    fontSize: 15,
    fontWeight: "500",
  },
  priceRowValue: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: "#E8E2F0",
    marginTop: 4,
    marginBottom: 10,
    borderStyle: "dashed",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  totalLabel: {
    color: "#17123B",
    fontSize: 18,
    fontWeight: "900",
  },
  totalValue: {
    color: "#A855F7",
    fontSize: 28,
    fontWeight: "900",
  },
  protectedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 18,
    paddingHorizontal: 2,
  },
  protectedText: {
    color: "#7B7694",
    fontSize: 12.5,
    fontWeight: "500",
    flex: 1,
  },
  bottomBar: {
    position: "absolute",
    left: 18,
    right: 18,
    bottom: 18,
  },
  payButton: {
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#D946EF",
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 6,
  },
  payButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "900",
  },
  processingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
});
