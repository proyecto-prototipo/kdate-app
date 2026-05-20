import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  Modal,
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

const IS_DEMO_TIME = true;

// Para producción usa 7200 para 2 horas reales.
// Para probar rápido, en demo 120 segundos simulan una cita completa.
const CONTRACTED_SECONDS = IS_DEMO_TIME ? 10 : 7200;

const EXTENSION_OPTIONS = [
  {
    label: "15 min",
    minutes: 15,
    demoSeconds: 5,
    price: "S/ 45",
  },
  {
    label: "30 min",
    minutes: 30,
    demoSeconds: 10,
    price: "S/ 80",
  },
  {
    label: "60 min",
    minutes: 60,
    demoSeconds: 15,
    price: "S/ 150",
  },
];

type DateStatus =
  | "Cita confirmada"
  | "Esperando confirmación de llegada"
  | "Llegada parcial"
  | "Cita en curso"
  | "Tiempo cumplido"
  | "Extendida"
  | "Finalizada";

export default function CompanionDateActiveScreen() {
  const insets = useSafeAreaInsets();

  const [companionArrived, setCompanionArrived] = useState(false);
  const [clientArrived, setClientArrived] = useState(false);
  const [dateStarted, setDateStarted] = useState(false);
  const [dateFinished, setDateFinished] = useState(false);

  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [startedAtLabel, setStartedAtLabel] = useState("");
  const [extraSeconds, setExtraSeconds] = useState(0);
  const [extraLabel, setExtraLabel] = useState("");
  const [extraCost, setExtraCost] = useState("S/ 0");

  const [showExtendModal, setShowExtendModal] = useState(false);
  const [showSosModal, setShowSosModal] = useState(false);
  const [showArrivalLoader, setShowArrivalLoader] = useState(false);
  const [showClientLoader, setShowClientLoader] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;
  const heroScale = useRef(new Animated.Value(0.96)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const totalSeconds = CONTRACTED_SECONDS + extraSeconds;
  const remainingSeconds = Math.max(totalSeconds - elapsedSeconds, 0);
  const timeCompleted = dateStarted && elapsedSeconds >= totalSeconds;
  const progressPercent = Math.min(elapsedSeconds / totalSeconds, 1);
  const canFinish = dateStarted && timeCompleted && !dateFinished;

  const status: DateStatus = getDateStatus();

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
      Animated.spring(heroScale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim, heroScale]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 750,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [pulseAnim]);

  useEffect(() => {
    if (!dateStarted || dateFinished) return;

    const timer = setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev >= totalSeconds) {
          return totalSeconds;
        }

        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [dateStarted, dateFinished, totalSeconds]);

  useEffect(() => {
    if (companionArrived && clientArrived && !dateStarted) {
      setDateStarted(true);
      setStartedAtLabel(getCurrentTime());
      setElapsedSeconds(0);
    }
  }, [companionArrived, clientArrived, dateStarted]);

  function getDateStatus(): DateStatus {
    if (dateFinished) return "Finalizada";
    if (dateStarted && extraSeconds > 0 && elapsedSeconds < totalSeconds) {
      return "Extendida";
    }
    if (dateStarted && timeCompleted) return "Tiempo cumplido";
    if (dateStarted) return "Cita en curso";
    if (companionArrived || clientArrived) return "Llegada parcial";
    return "Esperando confirmación de llegada";
  }

  function getCurrentTime() {
    return new Date().toLocaleTimeString("es-PE", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function formatTime(total: number) {
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;

    const hh = String(hours).padStart(2, "0");
    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");

    return `${hh}:${mm}:${ss}`;
  }

  function handleConfirmCompanionArrival() {
    if (companionArrived) return;

    setShowArrivalLoader(true);

    setTimeout(() => {
      setCompanionArrived(true);
      setShowArrivalLoader(false);
    }, 900);
  }

  function handleSimulateClientArrival() {
    if (clientArrived) return;

    setShowClientLoader(true);

    setTimeout(() => {
      setClientArrived(true);
      setShowClientLoader(false);
    }, 900);
  }

  function handleExtendTime(
    minutes: number,
    demoSeconds: number,
    price: string,
  ) {
    const secondsToAdd = IS_DEMO_TIME ? demoSeconds : minutes * 60;

    setExtraSeconds((prev) => prev + secondsToAdd);

    setExtraLabel((prev) => {
      if (!prev) return `+${minutes} min`;
      return `${prev} + ${minutes} min`;
    });

    setExtraCost(price);
    setShowExtendModal(false);

    if (dateStarted && elapsedSeconds >= totalSeconds) {
      setElapsedSeconds(totalSeconds);
    }
  }

  function handleFinishDate() {
    if (!canFinish) return;
    setDateFinished(true);
  }

  const showFinalWarning =
    dateStarted &&
    !dateFinished &&
    remainingSeconds <= 15 &&
    remainingSeconds > 5;

  const showCriticalWarning =
    dateStarted &&
    !dateFinished &&
    remainingSeconds <= 5 &&
    remainingSeconds > 0;

  const showTimeCompletedWarning =
    dateStarted && !dateFinished && timeCompleted;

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

              <Text style={styles.headerTitle}>Seguimiento de cita</Text>

              <PressableScale onPress={() => router.push("/companion/chat")}>
                <View style={styles.chatButton}>
                  <Ionicons
                    name="chatbubble-outline"
                    size={21}
                    color="#17123B"
                  />
                </View>
              </PressableScale>
            </View>

            <Animated.View style={{ transform: [{ scale: heroScale }] }}>
              <LinearGradient
                colors={
                  dateFinished
                    ? ["#10B981", "#6E7DFF"]
                    : status === "Tiempo cumplido"
                      ? ["#F59E0B", "#E85CA8"]
                      : ["#6E7DFF", "#E85CA8"]
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.heroCard}
              >
                <View style={styles.heroTop}>
                  <View style={styles.statusBadge}>
                    <View
                      style={[
                        styles.statusDot,
                        dateStarted && !dateFinished && styles.statusDotLive,
                        dateFinished && styles.statusDotFinished,
                      ]}
                    />
                    <Text style={styles.statusBadgeText}>{status}</Text>
                  </View>

                  <View style={styles.sosSmall}>
                    <Ionicons
                      name="shield-checkmark"
                      size={14}
                      color="#FFFFFF"
                    />
                    <Text style={styles.sosSmallText}>Protegida</Text>
                  </View>
                </View>

                <View style={styles.peopleRow}>
                  <View style={styles.personBox}>
                    <Image
                      source={{
                        uri: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&q=90",
                      }}
                      style={styles.personImage}
                    />
                    <Text style={styles.personName}>Tú</Text>
                    <ArrivalPill confirmed={companionArrived} />
                  </View>

                  <View style={styles.connectionBox}>
                    <View style={styles.connectionLine} />
                    <View style={styles.connectionIcon}>
                      <Ionicons name="heart" size={15} color="#E85CA8" />
                    </View>
                  </View>

                  <View style={styles.personBox}>
                    <Image
                      source={{
                        uri: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=90",
                      }}
                      style={styles.personImage}
                    />
                    <Text style={styles.personName}>Daniel</Text>
                    <ArrivalPill confirmed={clientArrived} />
                  </View>
                </View>

                <Text style={styles.heroTitle}>
                  {dateStarted ? "Cita en curso" : "Esperando llegadas"}
                </Text>

                <Text style={styles.heroSubtitle}>
                  Cena gourmet · San Isidro · Duración contratada:{" "}
                  {IS_DEMO_TIME ? "2 min demo" : "2 horas"}
                </Text>
              </LinearGradient>
            </Animated.View>

            <View style={styles.timerCard}>
              <View style={styles.timerHeader}>
                <View>
                  <Text style={styles.timerLabel}>
                    {dateStarted ? "Cronómetro activo" : "Cronómetro bloqueado"}
                  </Text>
                  <Text style={styles.timerSubLabel}>
                    {dateStarted
                      ? `Inicio: ${startedAtLabel}`
                      : "Iniciará cuando ambos confirmen llegada"}
                  </Text>
                </View>

                <View style={styles.timerIcon}>
                  <Ionicons
                    name={dateStarted ? "timer-outline" : "lock-closed-outline"}
                    size={22}
                    color="#6E7DFF"
                  />
                </View>
              </View>

              <Animated.View
                style={[
                  styles.digitalTimerBox,
                  dateStarted &&
                    !dateFinished && { transform: [{ scale: pulseAnim }] },
                ]}
              >
                <Text style={styles.digitalTimer}>
                  {dateStarted ? formatTime(elapsedSeconds) : "00:00:00"}
                </Text>
              </Animated.View>

              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${progressPercent * 100}%`,
                    },
                  ]}
                />
              </View>

              <View style={styles.timerFooter}>
                <Text style={styles.timerFooterText}>
                  Restante: {formatTime(remainingSeconds)}
                </Text>

                {extraSeconds > 0 ? (
                  <Text style={styles.extraText}>Extendida {extraLabel}</Text>
                ) : (
                  <Text style={styles.extraText}>Sin extensión</Text>
                )}
              </View>
            </View>

            {showFinalWarning ? (
              <WarningBanner
                icon="time-outline"
                title="Tu cita está por finalizar"
                text="Falta poco para cumplir el tiempo contratado. Puedes extender el servicio si desean continuar."
                type="warning"
              />
            ) : null}

            {showCriticalWarning ? (
              <WarningBanner
                icon="alert-circle-outline"
                title="Últimos minutos disponibles"
                text="La cita está a punto de cumplir el tiempo contratado. Decide si deseas extender o esperar la habilitación de finalizar."
                type="danger"
              />
            ) : null}

            {showTimeCompletedWarning ? (
              <WarningBanner
                icon="checkmark-circle-outline"
                title="Tiempo contratado cumplido"
                text="La cita ya cumplió el tiempo contratado. Ahora puedes finalizar el servicio o extender el tiempo si ambas partes desean continuar."
                type="warning"
              />
            ) : null}

            <View style={styles.arrivalCard}>
              <Text style={styles.sectionTitle}>Estado de llegada</Text>

              <ArrivalRow
                label="Tú"
                subtitle="Acompañante"
                confirmed={companionArrived}
              />

              <ArrivalRow
                label="Daniel R."
                subtitle="Cliente"
                confirmed={clientArrived}
                noBorder
              />

              {!dateStarted ? (
                <Text style={styles.arrivalNote}>
                  La cita no iniciará hasta que ambas personas confirmen su
                  llegada.
                </Text>
              ) : null}
            </View>

            <View style={styles.rulesCard}>
              <RuleNotice
                title="Importante"
                text="La cita solo comenzará cuando ambas personas confirmen su llegada."
              />

              <RuleNotice
                title="Nota"
                text="Si solo una persona confirma llegada, el tiempo no comenzará a correr."
              />

              <RuleNotice
                title="Regla de inicio"
                text="Ambas confirmaciones son obligatorias para activar el cronómetro."
              />

              <RuleNotice
                title="Regla de finalización"
                text="La opción “Finalizar cita” solo aparecerá cuando se complete el tiempo contratado o una extensión aprobada."
              />

              <RuleNotice
                title="Tiempo adicional"
                text="Si la cita supera la duración contratada, se aplicará un cargo adicional por tiempo extra."
                noBorder
              />
            </View>

            <View style={styles.actionCard}>
              {!companionArrived ? (
                <PressableScale onPress={handleConfirmCompanionArrival}>
                  <LinearGradient
                    colors={["#6E7DFF", "#E85CA8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.primaryButton}
                  >
                    {showArrivalLoader ? (
                      <Text style={styles.primaryButtonText}>
                        Confirmando...
                      </Text>
                    ) : (
                      <>
                        <Ionicons
                          name="checkmark-circle-outline"
                          size={20}
                          color="#FFFFFF"
                        />
                        <Text style={styles.primaryButtonText}>
                          Llegada confirmada
                        </Text>
                      </>
                    )}
                  </LinearGradient>
                </PressableScale>
              ) : !clientArrived ? (
                <View>
                  <View style={styles.waitingBox}>
                    <Ionicons
                      name="hourglass-outline"
                      size={22}
                      color="#8B5CF6"
                    />
                    <Text style={styles.waitingTitle}>
                      Tu llegada ya fue confirmada
                    </Text>
                    <Text style={styles.waitingText}>
                      Falta que Daniel confirme su llegada para iniciar el
                      cronómetro.
                    </Text>
                  </View>

                  <PressableScale onPress={handleSimulateClientArrival}>
                    <View style={styles.simulateButton}>
                      {showClientLoader ? (
                        <Text style={styles.simulateButtonText}>
                          Esperando confirmación...
                        </Text>
                      ) : (
                        <Text style={styles.simulateButtonText}>
                          Simular confirmación del cliente
                        </Text>
                      )}
                    </View>
                  </PressableScale>
                </View>
              ) : (
                <View style={styles.startedBox}>
                  <Ionicons
                    name="checkmark-done-circle-outline"
                    size={24}
                    color="#10B981"
                  />
                  <Text style={styles.startedTitle}>
                    Ambas llegadas confirmadas
                  </Text>
                  <Text style={styles.startedText}>
                    La cita inició automáticamente y el cronómetro está activo.
                  </Text>
                </View>
              )}

              <View style={styles.actionGrid}>
                <PressableScale
                  onPress={() => setShowExtendModal(true)}
                  style={{ flex: 1 }}
                >
                  <View style={styles.secondaryButton}>
                    <Ionicons
                      name="add-circle-outline"
                      size={20}
                      color="#6E7DFF"
                    />
                    <Text style={styles.secondaryButtonText}>
                      Extender tiempo
                    </Text>
                  </View>
                </PressableScale>

                <PressableScale
                  onPress={() => setShowSosModal(true)}
                  style={{ flex: 1 }}
                >
                  <View style={styles.sosButton}>
                    <Ionicons
                      name="warning-outline"
                      size={20}
                      color="#FFFFFF"
                    />
                    <Text style={styles.sosButtonText}>SOS</Text>
                  </View>
                </PressableScale>
              </View>

              {!canFinish && dateStarted && !dateFinished ? (
                <View style={styles.lockedFinishBox}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={18}
                    color="#6F6D91"
                  />
                  <Text style={styles.lockedFinishText}>
                    Aún no puedes finalizar la cita. Esta opción se habilitará
                    cuando se complete el tiempo contratado.
                  </Text>
                </View>
              ) : null}

              {canFinish && !dateFinished ? (
                <PressableScale onPress={handleFinishDate}>
                  <LinearGradient
                    colors={["#10B981", "#6E7DFF"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.primaryButton}
                  >
                    <Ionicons name="flag-outline" size={20} color="#FFFFFF" />
                    <Text style={styles.primaryButtonText}>Finalizar cita</Text>
                  </LinearGradient>
                </PressableScale>
              ) : null}

              {dateFinished ? (
                <View>
                  <View style={styles.completedCard}>
                    <View style={styles.completedIcon}>
                      <Ionicons
                        name="checkmark-done"
                        size={30}
                        color="#FFFFFF"
                      />
                    </View>

                    <Text style={styles.completedTitle}>Cita finalizada</Text>
                    <Text style={styles.completedSubtitle}>
                      El servicio fue completado correctamente. El pago quedará
                      disponible según las reglas de KDate.
                    </Text>
                  </View>

                  <PressableScale
                    onPress={() => router.push("/companion/earnings")}
                  >
                    <LinearGradient
                      colors={["#6E7DFF", "#E85CA8"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.primaryButton}
                    >
                      <Ionicons
                        name="wallet-outline"
                        size={20}
                        color="#FFFFFF"
                      />
                      <Text style={styles.primaryButtonText}>
                        Ver ganancias
                      </Text>
                    </LinearGradient>
                  </PressableScale>
                </View>
              ) : null}
            </View>
          </Animated.View>
        </ScrollView>

        <ExtendModal
          visible={showExtendModal}
          onClose={() => setShowExtendModal(false)}
          onSelect={handleExtendTime}
          extraLabel={extraLabel}
          totalSeconds={totalSeconds}
          formatTime={formatTime}
        />

        <SosModal
          visible={showSosModal}
          onClose={() => setShowSosModal(false)}
        />
      </LinearGradient>
    </SafeAreaView>
  );
}

function ArrivalPill({ confirmed }: { confirmed: boolean }) {
  return (
    <View
      style={[styles.arrivalPill, confirmed && styles.arrivalPillConfirmed]}
    >
      <Text
        style={[
          styles.arrivalPillText,
          confirmed && styles.arrivalPillTextConfirmed,
        ]}
      >
        {confirmed ? "Confirmado" : "Pendiente"}
      </Text>
    </View>
  );
}

function ArrivalRow({
  label,
  subtitle,
  confirmed,
  noBorder,
}: {
  label: string;
  subtitle: string;
  confirmed: boolean;
  noBorder?: boolean;
}) {
  return (
    <View style={[styles.arrivalRow, noBorder && { borderBottomWidth: 0 }]}>
      <View style={styles.arrivalLeft}>
        <View
          style={[
            styles.arrivalStatusIcon,
            confirmed && styles.arrivalStatusIconConfirmed,
          ]}
        >
          <Ionicons
            name={confirmed ? "checkmark" : "time-outline"}
            size={17}
            color={confirmed ? "#FFFFFF" : "#8B5CF6"}
          />
        </View>

        <View>
          <Text style={styles.arrivalName}>{label}</Text>
          <Text style={styles.arrivalSubtitle}>{subtitle}</Text>
        </View>
      </View>

      <View
        style={[
          styles.arrivalStatusBadge,
          confirmed && styles.arrivalStatusBadgeConfirmed,
        ]}
      >
        <Text
          style={[
            styles.arrivalStatusText,
            confirmed && styles.arrivalStatusTextConfirmed,
          ]}
        >
          {confirmed ? "Confirmado" : "Pendiente"}
        </Text>
      </View>
    </View>
  );
}

function RuleNotice({
  title,
  text,
  noBorder,
}: {
  title: string;
  text: string;
  noBorder?: boolean;
}) {
  return (
    <View style={[styles.ruleNotice, noBorder && { borderBottomWidth: 0 }]}>
      <View style={styles.ruleIcon}>
        <Ionicons name="information-circle-outline" size={18} color="#6E7DFF" />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.ruleTitle}>{title}</Text>
        <Text style={styles.ruleText}>{text}</Text>
      </View>
    </View>
  );
}

function WarningBanner({
  title,
  text,
  icon,
  type,
}: {
  title: string;
  text: string;
  icon: keyof typeof Ionicons.glyphMap;
  type: "warning" | "danger";
}) {
  return (
    <View
      style={[
        styles.warningBanner,
        type === "danger" && styles.warningBannerDanger,
      ]}
    >
      <View
        style={[
          styles.warningIcon,
          type === "danger" && styles.warningIconDanger,
        ]}
      >
        <Ionicons
          name={icon}
          size={20}
          color={type === "danger" ? "#EF4444" : "#F59E0B"}
        />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.warningTitle}>{title}</Text>
        <Text style={styles.warningText}>{text}</Text>
      </View>
    </View>
  );
}

function ExtendModal({
  visible,
  onClose,
  onSelect,
  extraLabel,
  totalSeconds,
  formatTime,
}: {
  visible: boolean;
  onClose: () => void;
  onSelect: (minutes: number, demoSeconds: number, price: string) => void;
  extraLabel: string;
  totalSeconds: number;
  formatTime: (value: number) => string;
}) {
  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Extender tiempo</Text>

            <Pressable onPress={onClose}>
              <View style={styles.modalClose}>
                <Ionicons name="close" size={21} color="#17123B" />
              </View>
            </Pressable>
          </View>

          <Text style={styles.modalSubtitle}>
            Selecciona un bloque adicional. El cronómetro continuará con el
            nuevo tiempo agregado y la opción de finalizar se bloqueará hasta
            completar la extensión.
          </Text>

          <View style={styles.extensionList}>
            {EXTENSION_OPTIONS.map((option) => (
              <Pressable
                key={option.label}
                onPress={() =>
                  onSelect(option.minutes, option.demoSeconds, option.price)
                }
              >
                <View style={styles.extensionOption}>
                  <View>
                    <Text style={styles.extensionTitle}>{option.label}</Text>
                    <Text style={styles.extensionSubtitle}>
                      Costo adicional {option.price}
                    </Text>
                  </View>

                  <Ionicons
                    name="chevron-forward-outline"
                    size={20}
                    color="#6F6D91"
                  />
                </View>
              </Pressable>
            ))}
          </View>

          <View style={styles.extensionSummary}>
            <Text style={styles.extensionSummaryText}>
              Tiempo actual total: {formatTime(totalSeconds)}
            </Text>
            <Text style={styles.extensionSummaryText}>
              Extensión aplicada: {extraLabel || "Ninguna"}
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function SosModal({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  const [selectedReason, setSelectedReason] = useState("");

  const reasons = [
    "Me siento en riesgo",
    "El cliente no corresponde al perfil",
    "Necesito soporte inmediato",
    "Deseo reportar comportamiento inapropiado",
  ];

  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Alerta SOS</Text>

            <Pressable onPress={onClose}>
              <View style={styles.modalClose}>
                <Ionicons name="close" size={21} color="#17123B" />
              </View>
            </Pressable>
          </View>

          <Text style={styles.modalSubtitle}>
            Selecciona una opción para registrar la alerta. En una versión real,
            esto enviaría aviso a soporte y activaría protocolos de seguridad.
          </Text>

          <View style={styles.sosReasonList}>
            {reasons.map((reason) => {
              const selected = selectedReason === reason;

              return (
                <Pressable
                  key={reason}
                  onPress={() => setSelectedReason(reason)}
                >
                  <View
                    style={[
                      styles.sosReason,
                      selected && styles.sosReasonSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.sosReasonText,
                        selected && styles.sosReasonTextSelected,
                      ]}
                    >
                      {reason}
                    </Text>

                    {selected ? (
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color="#EF4444"
                      />
                    ) : null}
                  </View>
                </Pressable>
              );
            })}
          </View>

          <Pressable onPress={onClose}>
            <View style={styles.sosConfirmButton}>
              <Ionicons name="warning-outline" size={19} color="#FFFFFF" />
              <Text style={styles.sosConfirmText}>Enviar alerta SOS</Text>
            </View>
          </Pressable>
        </View>
      </View>
    </Modal>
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
  chatButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.82)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroCard: {
    minHeight: 230,
    borderRadius: 32,
    padding: 20,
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
  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  statusBadge: {
    height: 30,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.2)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#F59E0B",
  },
  statusDotLive: {
    backgroundColor: "#10B981",
  },
  statusDotFinished: {
    backgroundColor: "#FFFFFF",
  },
  statusBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  sosSmall: {
    height: 30,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.18)",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  sosSmallText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  peopleRow: {
    marginTop: 18,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  personBox: {
    alignItems: "center",
    width: 96,
  },
  personImage: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },
  personName: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
    marginTop: 6,
  },
  arrivalPill: {
    marginTop: 5,
    height: 24,
    paddingHorizontal: 9,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  arrivalPillConfirmed: {
    backgroundColor: "#DDF8EA",
  },
  arrivalPillText: {
    color: "#FFFFFF",
    fontSize: 9.5,
    fontWeight: "900",
  },
  arrivalPillTextConfirmed: {
    color: "#10B981",
  },
  connectionBox: {
    alignItems: "center",
    justifyContent: "center",
    width: 78,
  },
  connectionLine: {
    position: "absolute",
    height: 2,
    width: 72,
    backgroundColor: "rgba(255,255,255,0.42)",
  },
  connectionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "900",
    textAlign: "center",
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.86)",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 6,
    lineHeight: 17,
    textAlign: "center",
  },
  timerCard: {
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 16,
    marginBottom: 14,
  },
  timerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  timerLabel: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
  },
  timerSubLabel: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "700",
    marginTop: 2,
  },
  timerIcon: {
    width: 42,
    height: 42,
    borderRadius: 17,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  digitalTimerBox: {
    height: 76,
    borderRadius: 24,
    backgroundColor: "#17123B",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  digitalTimer: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "900",
    letterSpacing: 2,
  },
  progressTrack: {
    height: 9,
    borderRadius: 999,
    backgroundColor: "#F4E8FF",
    overflow: "hidden",
  },
  progressFill: {
    height: 9,
    borderRadius: 999,
    backgroundColor: "#8B5CF6",
  },
  timerFooter: {
    marginTop: 11,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  timerFooterText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "900",
  },
  extraText: {
    color: "#C25CE7",
    fontSize: 11.5,
    fontWeight: "900",
  },
  warningBanner: {
    borderRadius: 24,
    backgroundColor: "#FFF7DD",
    borderWidth: 1,
    borderColor: "#FDE68A",
    padding: 14,
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  warningBannerDanger: {
    backgroundColor: "#FFE2E2",
    borderColor: "#FECACA",
  },
  warningIcon: {
    width: 40,
    height: 40,
    borderRadius: 15,
    backgroundColor: "#FEF3C7",
    alignItems: "center",
    justifyContent: "center",
  },
  warningIconDanger: {
    backgroundColor: "#FEE2E2",
  },
  warningTitle: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  warningText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 16,
    marginTop: 3,
  },
  arrivalCard: {
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 15,
    marginBottom: 14,
  },
  sectionTitle: {
    color: "#17123B",
    fontSize: 17,
    fontWeight: "900",
    marginBottom: 8,
  },
  arrivalRow: {
    minHeight: 62,
    borderBottomWidth: 1,
    borderBottomColor: "#F0EFF5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  arrivalLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  arrivalStatusIcon: {
    width: 40,
    height: 40,
    borderRadius: 16,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  arrivalStatusIconConfirmed: {
    backgroundColor: "#10B981",
  },
  arrivalName: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  arrivalSubtitle: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "700",
    marginTop: 2,
  },
  arrivalStatusBadge: {
    height: 28,
    paddingHorizontal: 10,
    borderRadius: 14,
    backgroundColor: "#FFF7DD",
    alignItems: "center",
    justifyContent: "center",
  },
  arrivalStatusBadgeConfirmed: {
    backgroundColor: "#DDF8EA",
  },
  arrivalStatusText: {
    color: "#D97706",
    fontSize: 10.5,
    fontWeight: "900",
  },
  arrivalStatusTextConfirmed: {
    color: "#10B981",
  },
  arrivalNote: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 16,
    marginTop: 10,
  },
  rulesCard: {
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.86)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  ruleNotice: {
    minHeight: 70,
    borderBottomWidth: 1,
    borderBottomColor: "#F0EFF5",
    flexDirection: "row",
    alignItems: "center",
  },
  ruleIcon: {
    width: 38,
    height: 38,
    borderRadius: 15,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  ruleTitle: {
    color: "#17123B",
    fontSize: 13,
    fontWeight: "900",
  },
  ruleText: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    lineHeight: 15,
    marginTop: 2,
  },
  actionCard: {
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 15,
  },
  primaryButton: {
    height: 56,
    borderRadius: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginBottom: 12,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  waitingBox: {
    borderRadius: 24,
    backgroundColor: "#F4F3FF",
    padding: 15,
    alignItems: "center",
    marginBottom: 12,
  },
  waitingTitle: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "900",
    marginTop: 8,
  },
  waitingText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 16,
    marginTop: 4,
  },
  simulateButton: {
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F1EDF7",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  simulateButtonText: {
    color: "#8B5CF6",
    fontSize: 12.5,
    fontWeight: "900",
  },
  startedBox: {
    borderRadius: 24,
    backgroundColor: "#DDF8EA",
    padding: 15,
    alignItems: "center",
    marginBottom: 12,
  },
  startedTitle: {
    color: "#10B981",
    fontSize: 15,
    fontWeight: "900",
    marginTop: 8,
  },
  startedText: {
    color: "#047857",
    fontSize: 11.5,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 16,
    marginTop: 4,
  },
  actionGrid: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  secondaryButton: {
    height: 52,
    borderRadius: 26,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F1EDF7",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  secondaryButtonText: {
    color: "#6E7DFF",
    fontSize: 12.5,
    fontWeight: "900",
  },
  sosButton: {
    height: 52,
    borderRadius: 26,
    backgroundColor: "#EF4444",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  sosButtonText: {
    color: "#FFFFFF",
    fontSize: 12.5,
    fontWeight: "900",
  },
  lockedFinishBox: {
    borderRadius: 22,
    backgroundColor: "#F4F3FF",
    padding: 13,
    flexDirection: "row",
    gap: 9,
    marginBottom: 12,
  },
  lockedFinishText: {
    flex: 1,
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "700",
    lineHeight: 16,
  },
  completedCard: {
    borderRadius: 28,
    backgroundColor: "#DDF8EA",
    borderWidth: 1,
    borderColor: "#BBF7D0",
    padding: 18,
    alignItems: "center",
    marginBottom: 14,
  },
  completedIcon: {
    width: 58,
    height: 58,
    borderRadius: 22,
    backgroundColor: "#10B981",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  completedTitle: {
    color: "#047857",
    fontSize: 20,
    fontWeight: "900",
  },
  completedSubtitle: {
    color: "#047857",
    fontSize: 12.5,
    fontWeight: "700",
    lineHeight: 18,
    textAlign: "center",
    marginTop: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(23,18,59,0.42)",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  modalCard: {
    borderRadius: 30,
    backgroundColor: "#FFFFFF",
    padding: 18,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  modalTitle: {
    color: "#17123B",
    fontSize: 20,
    fontWeight: "900",
  },
  modalClose: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  modalSubtitle: {
    color: "#6F6D91",
    fontSize: 12.5,
    fontWeight: "600",
    lineHeight: 18,
    marginBottom: 14,
  },
  extensionList: {
    gap: 9,
  },
  extensionOption: {
    height: 68,
    borderRadius: 22,
    backgroundColor: "#F8F4FF",
    borderWidth: 1,
    borderColor: "#F1EDF7",
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  extensionTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  extensionSubtitle: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "700",
    marginTop: 3,
  },
  extensionSummary: {
    borderRadius: 20,
    backgroundColor: "#F4F3FF",
    padding: 12,
    marginTop: 12,
  },
  extensionSummaryText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "800",
    marginBottom: 3,
  },
  sosReasonList: {
    gap: 8,
    marginBottom: 14,
  },
  sosReason: {
    minHeight: 52,
    borderRadius: 18,
    backgroundColor: "#F8F4FF",
    borderWidth: 1,
    borderColor: "#F1EDF7",
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sosReasonSelected: {
    backgroundColor: "#FFE2E2",
    borderColor: "#FECACA",
  },
  sosReasonText: {
    color: "#17123B",
    fontSize: 12.5,
    fontWeight: "800",
    flex: 1,
  },
  sosReasonTextSelected: {
    color: "#EF4444",
  },
  sosConfirmButton: {
    height: 52,
    borderRadius: 26,
    backgroundColor: "#EF4444",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  sosConfirmText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
});
