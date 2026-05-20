import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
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

import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const messages = [
  {
    id: "1",
    type: "received",
    text: "Hola Valentina, confirmo la cena de hoy a las 8pm. ¿Todo bien por tu lado?",
    time: "18:32",
  },
  {
    id: "2",
    type: "sent",
    text: "¡Hola Daniel! Sí, todo confirmado. Llegaré 10 minutos antes al punto acordado ✨",
    time: "18:35",
  },
  {
    id: "3",
    type: "received",
    text: "Perfecto. Ya está reservado el lugar y el pago figura en garantía.",
    time: "18:36",
  },
  {
    id: "4",
    type: "sent",
    text: "Excelente, gracias por confirmar. Te aviso cuando esté en camino.",
    time: "18:38",
  },
];

const quickReplies = ["Estoy en camino", "Llego en 10 min", "Confirmado ✨"];

export default function CompanionChatScreen() {
  const insets = useSafeAreaInsets();

  const [message, setMessage] = useState("");
  const [chatMessages, setChatMessages] = useState(messages);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [showTools, setShowTools] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;
  const ctaScale = useRef(new Animated.Value(0.96)).current;
  const composerTranslate = useRef(new Animated.Value(24)).current;

  useEffect(() => {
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
      Animated.spring(ctaScale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
      Animated.spring(composerTranslate, {
        toValue: 0,
        friction: 7,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim, ctaScale, composerTranslate]);

  useEffect(() => {
    const keyboardShow = Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardVisible(true);
    });

    const keyboardHide = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardVisible(false);
    });

    return () => {
      keyboardShow.remove();
      keyboardHide.remove();
    };
  }, []);

  function getCurrentTime() {
    return new Date().toLocaleTimeString("es-PE", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function handleSend() {
    if (!message.trim()) return;

    const newMessage = {
      id: String(Date.now()),
      type: "sent",
      text: message.trim(),
      time: getCurrentTime(),
    };

    setChatMessages((prev) => [...prev, newMessage]);
    setMessage("");
    setShowTools(false);
  }

  function handleStartCheckIn() {
    router.push("/companion/date-active");
  }

  function handleSendLocation() {
    const locationMessage = {
      id: String(Date.now()),
      type: "sent",
      text: "📍 Te comparto mi ubicación actual: estoy cerca del punto acordado.",
      time: getCurrentTime(),
    };

    setChatMessages((prev) => [...prev, locationMessage]);
    setShowTools(false);
  }

  function handleSendQuickReply(reply: string) {
    const quickMessage = {
      id: String(Date.now()),
      type: "sent",
      text: reply,
      time: getCurrentTime(),
    };

    setChatMessages((prev) => [...prev, quickMessage]);
    setShowTools(false);
  }

  function handleSupportMessage() {
    setMessage("Tengo una consulta sobre los detalles de la cita.");
    setShowTools(false);
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <LinearGradient
        colors={["#EEF1FF", "#F9F4FF", "#F8CFE1"]}
        locations={[0, 0.52, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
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
            <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
              <PressableScale onPress={() => router.back()}>
                <View style={styles.backButton}>
                  <Ionicons name="chevron-back" size={24} color="#17123B" />
                </View>
              </PressableScale>

              <View style={styles.userInfo}>
                <Image
                  source={{
                    uri: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=90",
                  }}
                  style={styles.avatar}
                />

                <View>
                  <Text style={styles.userName}>Daniel R.</Text>
                  <View style={styles.onlineRow}>
                    <View style={styles.onlineDot} />
                    <Text style={styles.onlineText}>Cliente confirmado</Text>
                  </View>
                </View>
              </View>

              <View style={styles.headerActions}>
                <PressableScale onPress={() => {}}>
                  <View style={styles.circleButton}>
                    <Ionicons name="call-outline" size={20} color="#17123B" />
                  </View>
                </PressableScale>

                <PressableScale onPress={() => {}}>
                  <View style={styles.circleButton}>
                    <Ionicons
                      name="shield-checkmark-outline"
                      size={20}
                      color="#17123B"
                    />
                  </View>
                </PressableScale>
              </View>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[
                styles.scrollContent,
                {
                  paddingBottom: keyboardVisible
                    ? insets.bottom + 96
                    : insets.bottom + 120,
                },
              ]}
            >
              <View style={styles.dateCard}>
                <LinearGradient
                  colors={["#6E7DFF", "#E85CA8"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.dateIcon}
                >
                  <Ionicons name="wine-outline" size={22} color="#FFFFFF" />
                </LinearGradient>

                <View style={{ flex: 1 }}>
                  <View style={styles.dateTitleRow}>
                    <Text style={styles.dateTitle}>Cena gourmet</Text>

                    <View style={styles.paymentBadge}>
                      <Ionicons name="lock-closed" size={10} color="#10B981" />
                      <Text style={styles.paymentBadgeText}>Pago seguro</Text>
                    </View>
                  </View>

                  <Text style={styles.dateMeta}>
                    Hoy · 20:00 - 23:00 · San Isidro
                  </Text>
                </View>

                <Text style={styles.priceText}>S/ 280</Text>
              </View>

              <Animated.View
                style={[
                  styles.ctaCardWrapper,
                  { transform: [{ scale: ctaScale }] },
                ]}
              >
                <LinearGradient
                  colors={["rgba(110,125,255,0.18)", "rgba(232,92,168,0.18)"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.ctaCard}
                >
                  <View style={styles.ctaTopRow}>
                    <View style={styles.ctaBadge}>
                      <Ionicons
                        name="sparkles-outline"
                        size={14}
                        color="#FFFFFF"
                      />
                      <Text style={styles.ctaBadgeText}>GESTIÓN DE CITA</Text>
                    </View>

                    <Text style={styles.ctaStatus}>En espera</Text>
                  </View>

                  <Text style={styles.ctaTitle}>Todo listo para atender</Text>

                  <Text style={styles.ctaSubtitle}>
                    Cuando estés cerca del punto acordado, inicia el check-in
                    para activar el seguimiento y confirmar tu llegada.
                  </Text>

                  <View style={styles.actionGrid}>
                    <PressableScale
                      onPress={handleStartCheckIn}
                      style={{ flex: 1 }}
                    >
                      <LinearGradient
                        colors={["#5E73F2", "#E85CA8"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.primaryAction}
                      >
                        <Ionicons
                          name="checkmark-circle-outline"
                          size={18}
                          color="#FFFFFF"
                        />
                        <Text style={styles.primaryActionText}>
                          Iniciar check-in
                        </Text>
                      </LinearGradient>
                    </PressableScale>

                    <PressableScale
                      onPress={handleSendLocation}
                      style={{ flex: 1 }}
                    >
                      <View style={styles.secondaryAction}>
                        <Ionicons
                          name="location-outline"
                          size={18}
                          color="#6E7DFF"
                        />
                        <Text style={styles.secondaryActionText}>
                          Enviar ubicación
                        </Text>
                      </View>
                    </PressableScale>
                  </View>

                  <Text style={styles.ctaHelperText}>
                    KDate protegerá la cita hasta que ambas partes confirmen.
                  </Text>
                </LinearGradient>
              </Animated.View>

              <View style={styles.quickRepliesRow}>
                {quickReplies.map((reply) => (
                  <PressableScale
                    key={reply}
                    onPress={() => handleSendQuickReply(reply)}
                  >
                    <View style={styles.quickReply}>
                      <Text style={styles.quickReplyText}>{reply}</Text>
                    </View>
                  </PressableScale>
                ))}
              </View>

              <View style={styles.messagesBlock}>
                {chatMessages.map((item, index) => (
                  <ChatBubble key={item.id} item={item} delay={index * 120} />
                ))}
              </View>
            </ScrollView>

            <Animated.View
              style={[
                styles.bottomArea,
                {
                  marginBottom: keyboardVisible
                    ? insets.bottom
                    : insets.bottom + 86,
                  transform: [{ translateY: composerTranslate }],
                },
              ]}
            >
              {showTools ? (
                <View style={styles.toolsPanel}>
                  <PressableScale
                    onPress={handleSendLocation}
                    style={{ flex: 1 }}
                  >
                    <View style={styles.toolButton}>
                      <Ionicons
                        name="location-outline"
                        size={21}
                        color="#6E7DFF"
                      />
                      <Text style={styles.toolText}>Ubicación</Text>
                    </View>
                  </PressableScale>

                  <PressableScale
                    onPress={handleStartCheckIn}
                    style={{ flex: 1 }}
                  >
                    <View style={styles.toolButton}>
                      <Ionicons
                        name="checkmark-circle-outline"
                        size={21}
                        color="#10B981"
                      />
                      <Text style={styles.toolText}>Check-in</Text>
                    </View>
                  </PressableScale>

                  <PressableScale
                    onPress={handleSupportMessage}
                    style={{ flex: 1 }}
                  >
                    <View style={styles.toolButton}>
                      <Ionicons
                        name="help-circle-outline"
                        size={21}
                        color="#E85CA8"
                      />
                      <Text style={styles.toolText}>Consulta</Text>
                    </View>
                  </PressableScale>
                </View>
              ) : null}

              <View style={styles.inputRow}>
                <PressableScale onPress={() => setShowTools(!showTools)}>
                  <View style={styles.plusButton}>
                    <Ionicons
                      name={showTools ? "close" : "add"}
                      size={24}
                      color="#17123B"
                    />
                  </View>
                </PressableScale>

                <View style={styles.messageInputWrapper}>
                  <TextInput
                    value={message}
                    onChangeText={setMessage}
                    placeholder="Escribe al cliente..."
                    placeholderTextColor="#7B7694"
                    style={styles.messageInput}
                    onFocus={() => setShowTools(false)}
                    returnKeyType="send"
                    onSubmitEditing={handleSend}
                  />
                </View>

                <PressableScale onPress={handleSend}>
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.sendButton}
                  >
                    <Ionicons name="send-outline" size={21} color="#FFFFFF" />
                  </LinearGradient>
                </PressableScale>
              </View>
            </Animated.View>
          </Animated.View>
        </KeyboardAvoidingView>

        {!keyboardVisible && <BottomNav />}
      </LinearGradient>
    </SafeAreaView>
  );
}

function ChatBubble({
  item,
  delay,
}: {
  item: {
    id: string;
    type: string;
    text: string;
    time: string;
  };
  delay: number;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(18)).current;
  const scale = useRef(new Animated.Value(0.96)).current;

  const isSent = item.type === "sent";

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 360,
          useNativeDriver: true,
        }),
        Animated.spring(translate, {
          toValue: 0,
          friction: 7,
          tension: 80,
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

  return (
    <Animated.View
      style={[
        styles.messageWrapper,
        isSent ? styles.messageWrapperSent : styles.messageWrapperReceived,
        {
          opacity,
          transform: [{ translateY: translate }, { scale }],
        },
      ]}
    >
      {isSent ? (
        <LinearGradient
          colors={["#6E7DFF", "#E85CA8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.sentBubble}
        >
          <Text style={styles.sentText}>{item.text}</Text>
          <Text style={styles.sentTime}>{item.time}</Text>
        </LinearGradient>
      ) : (
        <View style={styles.receivedBubble}>
          <Text style={styles.receivedText}>{item.text}</Text>
          <Text style={styles.receivedTime}>{item.time}</Text>
        </View>
      )}
    </Animated.View>
  );
}

function BottomNav() {
  const insets = useSafeAreaInsets();

  const items = [
    { label: "Inicio", icon: "home-outline", route: "/companion/home" },
    {
      label: "Solicitudes",
      icon: "clipboard-outline",
      route: "/companion/requests",
    },
    { label: "Chat", icon: "chatbubble-outline", route: "/companion/chat" },
    {
      label: "Avisos",
      icon: "notifications-outline",
      route: "/companion/notifications",
    },
    { label: "Perfil", icon: "person-outline", route: "/companion/profile" },
  ];

  const [activeIndex, setActiveIndex] = useState(2);
  const scaleAnim = useRef(items.map(() => new Animated.Value(1))).current;
  const opacityAnim = useRef(items.map(() => new Animated.Value(1))).current;

  const handlePress = (index: number, route: string) => {
    Animated.parallel([
      Animated.spring(scaleAnim[index], {
        toValue: 1.1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim[index], {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();

    items.forEach((_, i) => {
      if (i !== index) {
        Animated.parallel([
          Animated.spring(scaleAnim[i], {
            toValue: 1,
            friction: 6,
            tension: 80,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim[i], {
            toValue: 0.7,
            duration: 200,
            useNativeDriver: true,
          }),
        ]).start();
      }
    });

    setActiveIndex(index);
    router.push(route);
  };

  return (
    <View
      style={[styles.bottomNavWrapper, { paddingBottom: insets.bottom + 2 }]}
    >
      <View style={styles.bottomNav}>
        {items.map((item, index) => {
          const isActive = index === activeIndex;

          return (
            <PressableScale
              key={item.label}
              onPress={() => handlePress(index, item.route)}
              style={styles.navItem}
            >
              <Animated.View
                style={{
                  transform: [{ scale: scaleAnim[index] }],
                  opacity: opacityAnim[index],
                }}
              >
                {isActive ? (
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.navItemActive}
                  >
                    <Ionicons
                      name={item.icon as keyof typeof Ionicons.glyphMap}
                      size={22}
                      color="#FFFFFF"
                    />
                    <Text style={styles.navTextActive}>{item.label}</Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.navItemInactive}>
                    <Ionicons
                      name={item.icon as keyof typeof Ionicons.glyphMap}
                      size={21}
                      color="#5F5B7C"
                    />
                    <Text style={styles.navText}>{item.label}</Text>
                  </View>
                )}
              </Animated.View>
            </PressableScale>
          );
        })}
      </View>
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
    backgroundColor: "#F7F2FA",
  },
  gradient: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 18,
    paddingBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.58)",
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.82)",
    alignItems: "center",
    justifyContent: "center",
  },
  userInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 10,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 10,
  },
  userName: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
  },
  onlineRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 3,
  },
  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#10B981",
    marginRight: 5,
  },
  onlineText: {
    color: "#10B981",
    fontSize: 11,
    fontWeight: "800",
  },
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  circleButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.78)",
    alignItems: "center",
    justifyContent: "center",
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 12,
  },
  dateCard: {
    marginTop: 14,
    minHeight: 68,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.82)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 10,
  },
  dateIcon: {
    width: 44,
    height: 44,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  dateTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginBottom: 3,
  },
  dateTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  dateMeta: {
    color: "#7B7694",
    fontSize: 11.5,
    fontWeight: "600",
  },
  paymentBadge: {
    height: 22,
    paddingHorizontal: 7,
    borderRadius: 11,
    backgroundColor: "#DDF8EA",
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  paymentBadgeText: {
    color: "#10B981",
    fontSize: 9,
    fontWeight: "900",
  },
  priceText: {
    color: "#C25CE7",
    fontSize: 17,
    fontWeight: "900",
  },
  ctaCardWrapper: {
    marginTop: 14,
  },
  ctaCard: {
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    backgroundColor: "rgba(255,255,255,0.72)",
  },
  ctaTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    alignItems: "center",
  },
  ctaBadge: {
    alignSelf: "flex-start",
    height: 30,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: "#A855F7",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  ctaBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },
  ctaStatus: {
    color: "#C25CE7",
    fontSize: 12,
    fontWeight: "900",
  },
  ctaTitle: {
    color: "#17123B",
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 6,
  },
  ctaSubtitle: {
    color: "#6F6D91",
    fontSize: 13.2,
    lineHeight: 19,
    marginBottom: 14,
    fontWeight: "500",
  },
  actionGrid: {
    flexDirection: "row",
    gap: 10,
  },
  primaryAction: {
    height: 50,
    borderRadius: 25,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  primaryActionText: {
    color: "#FFFFFF",
    fontSize: 12.5,
    fontWeight: "900",
  },
  secondaryAction: {
    height: 50,
    borderRadius: 25,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F1EDF7",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  secondaryActionText: {
    color: "#6E7DFF",
    fontSize: 12.5,
    fontWeight: "900",
  },
  ctaHelperText: {
    marginTop: 10,
    color: "#8B86A2",
    fontSize: 11.5,
    fontWeight: "600",
    textAlign: "center",
  },
  quickRepliesRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 14,
  },
  quickReply: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 17,
    backgroundColor: "rgba(255,255,255,0.9)",
    alignItems: "center",
    justifyContent: "center",
  },
  quickReplyText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "800",
  },
  messagesBlock: {
    paddingTop: 18,
  },
  messageWrapper: {
    marginBottom: 12,
    maxWidth: "78%",
  },
  messageWrapperReceived: {
    alignSelf: "flex-start",
  },
  messageWrapperSent: {
    alignSelf: "flex-end",
  },
  receivedBubble: {
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 22,
    borderTopLeftRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  sentBubble: {
    borderRadius: 22,
    borderTopRightRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  receivedText: {
    color: "#4C4868",
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "500",
  },
  sentText: {
    color: "#FFFFFF",
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
  },
  receivedTime: {
    color: "#8B86A2",
    fontSize: 10,
    fontWeight: "600",
    marginTop: 5,
  },
  sentTime: {
    color: "rgba(255,255,255,0.72)",
    fontSize: 10,
    fontWeight: "700",
    marginTop: 5,
  },
  bottomArea: {
    backgroundColor: "rgba(255,255,255,0.72)",
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 14,
  },
  toolsPanel: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  toolButton: {
    height: 62,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F1EDF7",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  toolText: {
    color: "#17123B",
    fontSize: 10.5,
    fontWeight: "900",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  plusButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  messageInputWrapper: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F1EDF7",
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  messageInput: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "500",
  },
  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
  },
  bottomNavWrapper: {
    position: "absolute",
    left: 18,
    right: 18,
    bottom: 18,
  },
  bottomNav: {
    height: 66,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 8,
  },
  navItem: {
    flex: 1,
  },
  navItemActive: {
    height: 52,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  navItemInactive: {
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  navTextActive: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
    marginTop: 2,
  },
  navText: {
    color: "#5F5B7C",
    fontSize: 10,
    fontWeight: "700",
    marginTop: 2,
  },
});
