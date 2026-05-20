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
import { useRouter } from "expo-router";

type SavedCard = {
  id: string;
  brand: string;
  bank: string;
  last4: string;
  expires: string;
  icon: keyof typeof Ionicons.glyphMap;
};

type OtherMethod = {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  connected: boolean;
};

const initialCards: SavedCard[] = [
  {
    id: "1",
    brand: "Visa",
    bank: "BBVA Débito",
    last4: "4821",
    expires: "08/28",
    icon: "card",
  },
  {
    id: "2",
    brand: "Mastercard",
    bank: "Interbank Crédito",
    last4: "7710",
    expires: "11/27",
    icon: "card-outline",
  },
];

const initialMethods: OtherMethod[] = [
  {
    id: "1",
    title: "Yape",
    subtitle: "Paga rápido con tu número asociado",
    icon: "phone-portrait-outline",
    color: "#8B5CF6",
    connected: true,
  },
  {
    id: "2",
    title: "Plin",
    subtitle: "Transferencia inmediata desde tu banco",
    icon: "swap-horizontal-outline",
    color: "#10B981",
    connected: false,
  },
];

export default function PaymentMethodsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;
  const cardScale = useRef(new Animated.Value(0.96)).current;

  const [cards, setCards] = useState<SavedCard[]>(initialCards);
  const [methods, setMethods] = useState<OtherMethod[]>(initialMethods);
  const [selectedCard, setSelectedCard] = useState("1");
  const [editMode, setEditMode] = useState(false);
  const [showAddCard, setShowAddCard] = useState(false);

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardBank, setCardBank] = useState("");

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 480,
        useNativeDriver: true,
      }),
      Animated.spring(translateAnim, {
        toValue: 0,
        friction: 7,
        tension: 75,
        useNativeDriver: true,
      }),
      Animated.spring(cardScale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim, cardScale]);

  function handleAddCard() {
    const cleanNumber = cardNumber.replace(/\s/g, "");

    if (!cardName.trim() || !cleanNumber.trim() || !cardExpiry.trim()) {
      return;
    }

    const newCard: SavedCard = {
      id: Date.now().toString(),
      brand: cleanNumber.startsWith("5") ? "Mastercard" : "Visa",
      bank: cardBank.trim() || "Nueva tarjeta",
      last4: cleanNumber.slice(-4),
      expires: cardExpiry,
      icon: cleanNumber.startsWith("5") ? "card-outline" : "card",
    };

    setCards((prev) => [...prev, newCard]);
    setSelectedCard(newCard.id);
    setShowAddCard(false);
    setCardName("");
    setCardNumber("");
    setCardExpiry("");
    setCardBank("");
  }

  function handleDeleteCard(id: string) {
    const filteredCards = cards.filter((card) => card.id !== id);
    setCards(filteredCards);

    if (selectedCard === id && filteredCards.length > 0) {
      setSelectedCard(filteredCards[0].id);
    }
  }

  function toggleMethod(id: string) {
    setMethods((prev) =>
      prev.map((method) =>
        method.id === id
          ? {
              ...method,
              connected: !method.connected,
            }
          : method
      )
    );
  }

  const selectedCardData = cards.find((card) => card.id === selectedCard);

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

              <Text style={styles.headerTitle}>Métodos de pago</Text>

              <PressableScale onPress={() => setShowAddCard(!showAddCard)}>
                <View style={styles.headerAction}>
                  <Ionicons
                    name={showAddCard ? "close" : "add"}
                    size={23}
                    color="#17123B"
                  />
                </View>
              </PressableScale>
            </View>

            <Animated.View style={{ transform: [{ scale: cardScale }] }}>
              <LinearGradient
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.walletCard}
              >
                <View style={styles.walletTop}>
                  <View>
                    <Text style={styles.walletLabel}>BALANCE DISPONIBLE</Text>
                    <Text style={styles.walletAmount}>S/ 1,280.00</Text>
                  </View>

                  <View style={styles.walletIcon}>
                    <Ionicons name="wallet-outline" size={26} color="#FFFFFF" />
                  </View>
                </View>

                <View style={styles.walletBottom}>
                  <View>
                    <Text style={styles.walletSmallLabel}>Método principal</Text>
                    <Text style={styles.walletMethod}>
                      {selectedCardData
                        ? `${selectedCardData.brand} terminada en ${selectedCardData.last4}`
                        : "Sin método principal"}
                    </Text>
                  </View>

                  <View style={styles.secureBadge}>
                    <Ionicons name="lock-closed" size={12} color="#FFFFFF" />
                    <Text style={styles.secureText}>Seguro</Text>
                  </View>
                </View>
              </LinearGradient>
            </Animated.View>

            {showAddCard ? (
              <View style={styles.addCardBox}>
                <View style={styles.addCardHeader}>
                  <View>
                    <Text style={styles.addCardTitle}>Nueva tarjeta</Text>
                    <Text style={styles.addCardSubtitle}>
                      Completa los datos para guardarla
                    </Text>
                  </View>

                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.addCardIcon}
                  >
                    <Ionicons name="card-outline" size={22} color="#FFFFFF" />
                  </LinearGradient>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Nombre del titular</Text>
                  <TextInput
                    value={cardName}
                    onChangeText={setCardName}
                    placeholder="Ej. Camila Pérez"
                    placeholderTextColor="#8B86A2"
                    style={styles.input}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Número de tarjeta</Text>
                  <TextInput
                    value={cardNumber}
                    onChangeText={setCardNumber}
                    placeholder="4567 8901 2345 6789"
                    placeholderTextColor="#8B86A2"
                    keyboardType="number-pad"
                    style={styles.input}
                  />
                </View>

                <View style={styles.formRow}>
                  <View style={[styles.inputGroup, { flex: 1 }]}>
                    <Text style={styles.inputLabel}>Vencimiento</Text>
                    <TextInput
                      value={cardExpiry}
                      onChangeText={setCardExpiry}
                      placeholder="08/28"
                      placeholderTextColor="#8B86A2"
                      style={styles.input}
                    />
                  </View>

                  <View style={[styles.inputGroup, { flex: 1 }]}>
                    <Text style={styles.inputLabel}>Banco</Text>
                    <TextInput
                      value={cardBank}
                      onChangeText={setCardBank}
                      placeholder="BBVA"
                      placeholderTextColor="#8B86A2"
                      style={styles.input}
                    />
                  </View>
                </View>

                <PressableScale onPress={handleAddCard}>
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.saveCardButton}
                  >
                    <Ionicons name="checkmark-circle-outline" size={20} color="#FFFFFF" />
                    <Text style={styles.saveCardText}>Guardar tarjeta</Text>
                  </LinearGradient>
                </PressableScale>
              </View>
            ) : null}

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Tarjetas guardadas</Text>

              <Pressable onPress={() => setEditMode(!editMode)}>
                <Text style={styles.sectionAction}>
                  {editMode ? "Listo" : "Editar"}
                </Text>
              </Pressable>
            </View>

            <View style={styles.cardsList}>
              {cards.map((card, index) => (
                <PaymentCard
                  key={card.id}
                  card={card}
                  index={index}
                  selected={selectedCard === card.id}
                  editMode={editMode}
                  onPress={() => setSelectedCard(card.id)}
                  onDelete={() => handleDeleteCard(card.id)}
                />
              ))}
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Otros métodos</Text>
            </View>

            <View style={styles.methodsList}>
              {methods.map((method, index) => (
                <MethodOption
                  key={method.id}
                  method={method}
                  index={index}
                  onPress={() => toggleMethod(method.id)}
                />
              ))}
            </View>

            <View style={styles.quickActions}>
              <PressableScale onPress={() => setShowAddCard(true)} style={{ flex: 1 }}>
                <View style={styles.quickActionCard}>
                  <LinearGradient
                    colors={["#EEF1FF", "#FCE7F3"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.quickActionIcon}
                  >
                    <Ionicons name="add-circle-outline" size={24} color="#6E7DFF" />
                  </LinearGradient>
                  <Text style={styles.quickActionTitle}>Agregar</Text>
                  <Text style={styles.quickActionSubtitle}>Nueva tarjeta</Text>
                </View>
              </PressableScale>

              <PressableScale onPress={() => setEditMode(true)} style={{ flex: 1 }}>
                <View style={styles.quickActionCard}>
                  <LinearGradient
                    colors={["#EEF1FF", "#FCE7F3"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.quickActionIcon}
                  >
                    <Ionicons name="create-outline" size={24} color="#E85CA8" />
                  </LinearGradient>
                  <Text style={styles.quickActionTitle}>Editar</Text>
                  <Text style={styles.quickActionSubtitle}>Tus métodos</Text>
                </View>
              </PressableScale>
            </View>

            <View style={styles.infoCard}>
              <View style={styles.infoIcon}>
                <Ionicons name="shield-checkmark-outline" size={22} color="#6E7DFF" />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.infoTitle}>Pagos protegidos por KDate</Text>
                <Text style={styles.infoText}>
                  Tu dinero se libera solo cuando la cita ha sido confirmada y completada correctamente.
                </Text>
              </View>
            </View>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function PaymentCard({
  card,
  index,
  selected,
  editMode,
  onPress,
  onDelete,
}: {
  card: SavedCard;
  index: number;
  selected: boolean;
  editMode: boolean;
  onPress: () => void;
  onDelete: () => void;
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
    }, index * 90);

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
        <View style={[styles.paymentCard, selected && styles.paymentCardSelected]}>
          <LinearGradient
            colors={selected ? ["#6E7DFF", "#E85CA8"] : ["#F4F3FF", "#FCE7F3"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardIconBox}
          >
            <Ionicons
              name={card.icon}
              size={23}
              color={selected ? "#FFFFFF" : "#6E7DFF"}
            />
          </LinearGradient>

          <View style={styles.paymentInfo}>
            <Text style={styles.paymentBrand}>
              {card.brand} · **** {card.last4}
            </Text>
            <Text style={styles.paymentMeta}>
              {card.bank} · vence {card.expires}
            </Text>
          </View>

          {editMode ? (
            <Pressable onPress={onDelete} style={styles.deleteButton}>
              <Ionicons name="trash-outline" size={17} color="#EF4444" />
            </Pressable>
          ) : (
            <View style={[styles.checkCircle, selected && styles.checkCircleActive]}>
              {selected ? (
                <Ionicons name="checkmark" size={15} color="#FFFFFF" />
              ) : null}
            </View>
          )}
        </View>
      </PressableScale>
    </Animated.View>
  );
}

function MethodOption({
  method,
  index,
  onPress,
}: {
  method: OtherMethod;
  index: number;
  onPress: () => void;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 320,
          useNativeDriver: true,
        }),
        Animated.spring(translate, {
          toValue: 0,
          friction: 7,
          tension: 75,
          useNativeDriver: true,
        }),
      ]).start();
    }, 220 + index * 80);

    return () => clearTimeout(timer);
  }, [index, opacity, translate]);

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY: translate }],
      }}
    >
      <PressableScale onPress={onPress}>
        <View style={styles.methodCard}>
          <View style={[styles.methodIcon, { backgroundColor: `${method.color}18` }]}>
            <Ionicons name={method.icon} size={22} color={method.color} />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.methodTitle}>{method.title}</Text>
            <Text style={styles.methodSubtitle}>{method.subtitle}</Text>
          </View>

          <View
            style={[
              styles.methodStatus,
              method.connected ? styles.connectedStatus : styles.disconnectedStatus,
            ]}
          >
            <Text
              style={[
                styles.methodStatusText,
                method.connected ? styles.connectedText : styles.disconnectedText,
              ]}
            >
              {method.connected ? "Conectado" : "Conectar"}
            </Text>
          </View>
        </View>
      </PressableScale>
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
    fontSize: 15,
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
  walletCard: {
    minHeight: 190,
    borderRadius: 30,
    padding: 22,
    marginBottom: 22,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 7,
  },
  walletTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 54,
  },
  walletLabel: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  walletAmount: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "900",
    letterSpacing: -0.8,
  },
  walletIcon: {
    width: 52,
    height: 52,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  walletBottom: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  walletSmallLabel: {
    color: "rgba(255,255,255,0.68)",
    fontSize: 11,
    fontWeight: "700",
    marginBottom: 3,
  },
  walletMethod: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  secureBadge: {
    height: 30,
    paddingHorizontal: 11,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.22)",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  secureText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  addCardBox: {
    borderRadius: 28,
    padding: 16,
    backgroundColor: "rgba(255,255,255,0.82)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    marginBottom: 22,
  },
  addCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  addCardTitle: {
    color: "#17123B",
    fontSize: 18,
    fontWeight: "900",
  },
  addCardSubtitle: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "700",
    marginTop: 3,
  },
  addCardIcon: {
    width: 46,
    height: 46,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "900",
    marginBottom: 6,
    marginLeft: 4,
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
    fontWeight: "700",
  },
  formRow: {
    flexDirection: "row",
    gap: 10,
  },
  saveCardButton: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  saveCardText: {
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
    fontSize: 18,
    fontWeight: "900",
  },
  sectionAction: {
    color: "#C25CE7",
    fontSize: 13,
    fontWeight: "900",
  },
  cardsList: {
    gap: 12,
    marginBottom: 22,
  },
  paymentCard: {
    minHeight: 76,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#A855F7",
    shadowOpacity: 0.07,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 3,
  },
  paymentCardSelected: {
    borderColor: "rgba(194,92,231,0.42)",
  },
  cardIconBox: {
    width: 48,
    height: 48,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentBrand: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
    marginBottom: 4,
  },
  paymentMeta: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "700",
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D8D3E8",
    alignItems: "center",
    justifyContent: "center",
  },
  checkCircleActive: {
    borderColor: "#E85CA8",
    backgroundColor: "#E85CA8",
  },
  deleteButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#FFE2E2",
    alignItems: "center",
    justifyContent: "center",
  },
  methodsList: {
    gap: 12,
    marginBottom: 18,
  },
  methodCard: {
    minHeight: 74,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.86)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#A855F7",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 7,
    },
    elevation: 2,
  },
  methodIcon: {
    width: 46,
    height: 46,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  methodTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
    marginBottom: 3,
  },
  methodSubtitle: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 16,
  },
  methodStatus: {
    height: 30,
    paddingHorizontal: 10,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  connectedStatus: {
    backgroundColor: "#DDF8EA",
  },
  disconnectedStatus: {
    backgroundColor: "#F4F3FF",
  },
  methodStatusText: {
    fontSize: 10,
    fontWeight: "900",
  },
  connectedText: {
    color: "#10B981",
  },
  disconnectedText: {
    color: "#8B5CF6",
  },
  quickActions: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 18,
  },
  quickActionCard: {
    minHeight: 108,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.82)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
  },
  quickActionIcon: {
    width: 42,
    height: 42,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 9,
  },
  quickActionTitle: {
    color: "#17123B",
    fontSize: 13,
    fontWeight: "900",
  },
  quickActionSubtitle: {
    color: "#6F6D91",
    fontSize: 10.5,
    fontWeight: "700",
    marginTop: 2,
  },
  infoCard: {
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.72)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  infoIcon: {
    width: 46,
    height: 46,
    borderRadius: 18,
    backgroundColor: "#EEF1FF",
    alignItems: "center",
    justifyContent: "center",
  },
  infoTitle: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
    marginBottom: 3,
  },
  infoText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 16,
  },
});