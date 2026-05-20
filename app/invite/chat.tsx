import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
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
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const messages = [
  {
    id: "1",
    type: "received",
    text: "¡Hola! Confirmando para hoy a las 8pm 🌟",
    time: "18:42",
  },
  {
    id: "2",
    type: "sent",
    text: "Perfecto, ya dejé todos los detalles listos. Nos vemos en el lugar acordado.",
    time: "18:44",
  },
  {
    id: "3",
    type: "received",
    text: "Genial, estaré lista. Llevo vestido azul.",
    time: "18:45",
  },
  {
    id: "4",
    type: "sent",
    text: "Te aviso cuando esté abajo 💫",
    time: "18:46",
  },
];

export default function InviteChatScreen() {
  const insets = useSafeAreaInsets();
  
  const [message, setMessage] = useState("");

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

  function handleSend() {
    if (!message.trim()) return;
    setMessage("");
  }

  function handleStartDate() {
    router.push("/invite/date-active");
  }

  return (
    <SafeAreaView style={styles.safeArea}>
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
            <View style={styles.header}>
              <PressableScale onPress={() => router.back()}>
                <View style={styles.backButton}>
                  <Ionicons name="chevron-back" size={24} color="#17123B" />
                </View>
              </PressableScale>

              <View style={styles.userInfo}>
                <Image
                  source={{
                    uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=90",
                  }}
                  style={styles.avatar}
                />

                <View>
                  <Text style={styles.userName}>Valentina</Text>
                  <View style={styles.onlineRow}>
                    <View style={styles.onlineDot} />
                    <Text style={styles.onlineText}>En línea</Text>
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
                      name="videocam-outline"
                      size={20}
                      color="#17123B"
                    />
                  </View>
                </PressableScale>
              </View>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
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
                  <Text style={styles.dateTitle}>Cena gourmet · Hoy 20:00</Text>
                  <Text style={styles.dateMeta}>Astrid & Gastón · 3h · S/280</Text>
                </View>

                <PressableScale onPress={() => {}}>
                  <View style={styles.verifiedPill}>
                    <Text style={styles.verifiedText}>Ver cita</Text>
                  </View>
                </PressableScale>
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
                      <Ionicons name="checkmark-circle-outline" size={14} color="#FFFFFF" />
                      <Text style={styles.ctaBadgeText}>CHECK-IN DE CITA</Text>
                    </View>
                  </View>

                  <Text style={styles.ctaTitle}>Todo listo para comenzar</Text>

                  <Text style={styles.ctaSubtitle}>
                    Al dar clic se activará el check-in de la cita y empezará el seguimiento
                    del encuentro dentro de Kdate.
                  </Text>

                  <GlowButton
                    title="Iniciar cita"
                    onPress={handleStartDate}
                    icon="sparkles-outline"
                  />

                  <Text style={styles.ctaHelperText}>
                    Tu acompañante verá la confirmación al instante.
                  </Text>

                </LinearGradient>
              </Animated.View>

              <View style={styles.messagesBlock}>
                {messages.map((item, index) => (
                  <ChatBubble key={item.id} item={item} delay={index * 120} />
                ))}
              </View>
            </ScrollView>

            <Animated.View
              style={[
                styles.bottomArea,
                {
                  transform: [{ translateY: composerTranslate }],
                },
              ]}
            >
              <View style={styles.inputRow}>
                <PressableScale onPress={() => {}}>
                  <View style={styles.plusButton}>
                    <Ionicons name="add" size={24} color="#17123B" />
                  </View>
                </PressableScale>

                <View style={styles.messageInputWrapper}>
                  <TextInput
                    value={message}
                    onChangeText={setMessage}
                    placeholder="Escribe un mensaje..."
                    placeholderTextColor="#7B7694"
                    style={styles.messageInput}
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
        
      </LinearGradient>
    </SafeAreaView>
  );
}

function GlowButton({
  title,
  onPress,
  icon,
}: {
  title: string;
  onPress: () => void;
  icon: keyof typeof Ionicons.glyphMap;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const glow = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glow, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(glow, {
          toValue: 0.7,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [glow]);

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
    <Animated.View
      style={[
        styles.glowWrapper,
        {
          opacity: glow,
          transform: [{ scale }],
        },
      ]}
    >
      <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut}>
        <LinearGradient
          colors={["#5E73F2", "#E85CA8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.ctaButton}
        >
          <Ionicons name={icon} size={18} color="#FFFFFF" />
          <Text style={styles.ctaButtonText}>{title}</Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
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
    paddingTop: 14,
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
    paddingBottom: 20,
  },
  dateCard: {
    marginTop: 14,
    minHeight: 60,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.78)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 10,
  },
  dateIcon: {
    width: 42,
    height: 42,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  dateTitle: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  dateMeta: {
    color: "#7B7694",
    fontSize: 11.5,
    fontWeight: "600",
    marginTop: 2,
  },
  verifiedPill: {
    height: 34,
    paddingHorizontal: 13,
    borderRadius: 17,
    backgroundColor: "#A855F7",
    alignItems: "center",
    justifyContent: "center",
  },
  verifiedText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  ctaCardWrapper: {
    marginTop: 14,
  },
  ctaCard: {
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    backgroundColor: "rgba(255,255,255,0.72)",
  },
  ctaTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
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
  ctaTitle: {
    color: "#17123B",
    fontSize: 19,
    fontWeight: "900",
    marginBottom: 6,
  },
  ctaSubtitle: {
    color: "#6F6D91",
    fontSize: 13.5,
    lineHeight: 20,
    marginBottom: 14,
    fontWeight: "500",
  },
  glowWrapper: {
    borderRadius: 24,
    shadowColor: "#D946EF",
    shadowOpacity: 0.28,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 8,
  },
  ctaButton: {
    height: 54,
    borderRadius: 27,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  ctaButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },
  ctaHelperText: {
    marginTop: 10,
    color: "#8B86A2",
    fontSize: 11.5,
    fontWeight: "600",
    textAlign: "center",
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
});