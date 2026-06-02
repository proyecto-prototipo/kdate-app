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
  | "QR validado"
  | "Cita en curso"
  | "Tiempo cumplido"
  | "Extendida"
  | "Finalizada";

export default function CompanionDateActiveScreen() {
  const insets = useSafeAreaInsets();

  const [companionArrived, setCompanionArrived] = useState(false);
  const [clientArrived, setClientArrived] = useState(false);
  const [clientQrValidated, setClientQrValidated] = useState(false);

  const [dateStarted, setDateStarted] = useState(false);
  const [dateFinished, setDateFinished] = useState(false);

  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [startedAtLabel, setStartedAtLabel] = useState("");
  const [extraSeconds, setExtraSeconds] = useState(0);
  const [extraLabel, setExtraLabel] = useState("");
  const [extraCost, setExtraCost] = useState("S/ 0");

  const [showExtendModal, setShowExtendModal] = useState(false);
  const [showSosModal, setShowSosModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [showArrivalLoader, setShowArrivalLoader] = useState(false);
  const [showQrLoader, setShowQrLoader] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;
  const heroScale = useRef(new Animated.Value(0.96)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const scannerLine = useRef(new Animated.Value(0)).current;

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
    Animated.loop(
      Animated.sequence([
        Animated.timing(scannerLine, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(scannerLine, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [scannerLine]);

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
    if (
      companionArrived &&
      clientArrived &&
      clientQrValidated &&
      !dateStarted
    ) {
      setDateStarted(true);
      setStartedAtLabel(getCurrentTime());
      setElapsedSeconds(0);
    }
  }, [companionArrived, clientArrived, clientQrValidated, dateStarted]);

  function getDateStatus(): DateStatus {
    if (dateFinished) return "Finalizada";
    if (dateStarted && extraSeconds > 0 && elapsedSeconds < totalSeconds) {
      return "Extendida";
    }
    if (dateStarted && timeCompleted) return "Tiempo cumplido";
    if (dateStarted) return "Cita en curso";
    if (clientQrValidated && companionArrived) return "QR validado";
    if (companionArrived || clientArrived || clientQrValidated)
      return "Llegada parcial";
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

  function handleOpenQrScanner() {
    if (clientQrValidated) return;
    setShowQrModal(true);
  }

  function handleSimulateQrScan() {
    if (clientQrValidated) return;

    setShowQrLoader(true);

    setTimeout(() => {
      setClientQrValidated(true);
      setClientArrived(true);
      setShowQrLoader(false);
      setShowQrModal(false);
    }, 1200);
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

  const scannerTranslateY = scannerLine.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 170],
  });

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
                    <ArrivalPill confirmed={clientQrValidated} label="QR" />
                  </View>
                </View>

                <Text style={styles.heroTitle}>
                  {dateStarted ? "Cita en curso" : "Validación de llegada"}
                </Text>

                <Text style={styles.heroSubtitle}>
                  Cena gourmet · San Isidro · Duración contratada:{" "}
                  {IS_DEMO_TIME ? "10 seg demo" : "2 horas"}
                </Text>
              </LinearGradient>
            </Animated.View>

            <View style={styles.qrInfoCard}>
              <View style={styles.qrInfoIcon}>
                <Ionicons name="qr-code-outline" size={24} color="#6E7DFF" />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.qrInfoTitle}>Validación con QR</Text>
                <Text style={styles.qrInfoText}>
                  El cliente debe mostrar su QR desde el modo “Quiero invitar”.
                  Tú lo escaneas para confirmar que ambos están presentes antes
                  de iniciar el cronómetro.
                </Text>
              </View>
            </View>

            <View style={styles.timerCard}>
              <View style={styles.timerHeader}>
                <View>
                  <Text style={styles.timerLabel}>
                    {dateStarted ? "Cronómetro activo" : "Cronómetro bloqueado"}
                  </Text>
                  <Text style={styles.timerSubLabel}>
                    {dateStarted
                      ? `Inicio: ${startedAtLabel}`
                      : "Iniciará cuando tu llegada y el QR del cliente estén validados"}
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
                title="Últimos segundos disponibles"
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
              <Text style={styles.sectionTitle}>Estado de validación</Text>

              <ArrivalRow
                label="Tú"
                subtitle="Acompañante"
                confirmed={companionArrived}
              />

              <ArrivalRow
                label="Daniel R."
                subtitle="Cliente · QR requerido"
                confirmed={clientQrValidated}
                noBorder
              />

              {!dateStarted ? (
                <Text style={styles.arrivalNote}>
                  La cita no iniciará hasta confirmar tu llegada y escanear el
                  QR del cliente.
                </Text>
              ) : null}
            </View>

            <View style={styles.rulesCard}>
              <RuleNotice
                title="Importante"
                text="El QR evita inicios falsos y confirma que el cliente está físicamente presente."
              />

              <RuleNotice
                title="Lector QR"
                text="La acompañante escanea el QR del cliente desde esta pantalla para validar el check-in."
              />

              <RuleNotice
                title="QR del cliente"
                text="El cliente ve su código QR en el rol “Quiero invitar” y debe mostrarlo al llegar."
              />

              <RuleNotice
                title="Regla de inicio"
                text="El cronómetro solo inicia cuando la llegada de la acompañante y el QR del cliente están validados."
              />

              <RuleNotice
                title="Regla de finalización"
                text="La opción “Finalizar cita” solo aparecerá cuando se complete el tiempo contratado o una extensión aprobada."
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
                          Confirmar mi llegada
                        </Text>
                      </>
                    )}
                  </LinearGradient>
                </PressableScale>
              ) : !clientQrValidated ? (
                <View>
                  <View style={styles.waitingBox}>
                    <Ionicons
                      name="qr-code-outline"
                      size={24}
                      color="#8B5CF6"
                    />
                    <Text style={styles.waitingTitle}>
                      Tu llegada ya fue confirmada
                    </Text>
                    <Text style={styles.waitingText}>
                      Ahora escanea el QR del cliente para iniciar la cita de
                      forma segura.
                    </Text>
                  </View>

                  <PressableScale onPress={handleOpenQrScanner}>
                    <LinearGradient
                      colors={["#6E7DFF", "#E85CA8"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.scanQrButton}
                    >
                      <Ionicons name="scan-outline" size={20} color="#FFFFFF" />
                      <Text style={styles.scanQrText}>
                        Escanear QR del cliente
                      </Text>
                    </LinearGradient>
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
                    Check-in validado correctamente
                  </Text>
                  <Text style={styles.startedText}>
                    El QR del cliente fue aprobado. La cita inició
                    automáticamente y el cronómetro está activo.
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
                    color="#8B86A2"
                  />
                  <Text style={styles.lockedFinishText}>
                    Aún no puedes finalizar la cita. Esta opción se habilitará
                    al completar el tiempo contratado.
                  </Text>
                </View>
              ) : null}

              {canFinish ? (
                <PressableScale onPress={handleFinishDate}>
                  <LinearGradient
                    colors={["#10B981", "#6E7DFF"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.finishButton}
                  >
                    <Ionicons
                      name="checkmark-done-outline"
                      size={20}
                      color="#FFFFFF"
                    />
                    <Text style={styles.finishButtonText}>Finalizar cita</Text>
                  </LinearGradient>
                </PressableScale>
              ) : null}

              {dateFinished ? (
                <View style={styles.finishedBox}>
                  <Ionicons name="sparkles-outline" size={24} color="#10B981" />
                  <Text style={styles.finishedTitle}>Cita finalizada</Text>
                  <Text style={styles.finishedText}>
                    El servicio fue cerrado correctamente. La ganancia quedará
                    en revisión para liberación.
                  </Text>
                </View>
              ) : null}
            </View>
          </Animated.View>
        </ScrollView>

        <QrScannerModal
          visible={showQrModal}
          loading={showQrLoader}
          scannerTranslateY={scannerTranslateY}
          onClose={() => setShowQrModal(false)}
          onScan={handleSimulateQrScan}
        />

        <ExtendTimeModal
          visible={showExtendModal}
          extraCost={extraCost}
          onClose={() => setShowExtendModal(false)}
          onSelect={handleExtendTime}
        />

        <SosModal
          visible={showSosModal}
          onClose={() => setShowSosModal(false)}
        />
      </LinearGradient>
    </SafeAreaView>
  );
}

function ArrivalPill({
  confirmed,
  label,
}: {
  confirmed: boolean;
  label?: string;
}) {
  return (
    <View
      style={[
        styles.arrivalPill,
        confirmed ? styles.arrivalPillOk : styles.arrivalPillPending,
      ]}
    >
      <Ionicons
        name={confirmed ? "checkmark-circle" : "time-outline"}
        size={11}
        color={confirmed ? "#10B981" : "#F59E0B"}
      />
      <Text
        style={[
          styles.arrivalPillText,
          confirmed ? styles.arrivalPillTextOk : styles.arrivalPillTextPending,
        ]}
      >
        {confirmed ? (label ? `${label} validado` : "Confirmado") : "Pendiente"}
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
            styles.arrivalIcon,
            confirmed ? styles.arrivalIconOk : styles.arrivalIconPending,
          ]}
        >
          <Ionicons
            name={confirmed ? "checkmark-outline" : "time-outline"}
            size={18}
            color={confirmed ? "#10B981" : "#F59E0B"}
          />
        </View>

        <View>
          <Text style={styles.arrivalLabel}>{label}</Text>
          <Text style={styles.arrivalSubtitle}>{subtitle}</Text>
        </View>
      </View>

      <Text
        style={[
          styles.arrivalStatus,
          confirmed ? styles.arrivalStatusOk : styles.arrivalStatusPending,
        ]}
      >
        {confirmed ? "Validado" : "Pendiente"}
      </Text>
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
    <View style={[styles.ruleItem, noBorder && { borderBottomWidth: 0 }]}>
      <Ionicons name="information-circle-outline" size={18} color="#6E7DFF" />
      <View style={{ flex: 1 }}>
        <Text style={styles.ruleTitle}>{title}</Text>
        <Text style={styles.ruleText}>{text}</Text>
      </View>
    </View>
  );
}

function WarningBanner({
  icon,
  title,
  text,
  type,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  text: string;
  type: "warning" | "danger";
}) {
  const isDanger = type === "danger";

  return (
    <View
      style={[
        styles.warningBanner,
        isDanger ? styles.warningDanger : styles.warningNormal,
      ]}
    >
      <Ionicons
        name={icon}
        size={22}
        color={isDanger ? "#EF4444" : "#F59E0B"}
      />

      <View style={{ flex: 1 }}>
        <Text style={[styles.warningTitle, isDanger && { color: "#EF4444" }]}>
          {title}
        </Text>
        <Text style={styles.warningText}>{text}</Text>
      </View>
    </View>
  );
}

function QrScannerModal({
  visible,
  loading,
  scannerTranslateY,
  onClose,
  onScan,
}: {
  visible: boolean;
  loading: boolean;
  scannerTranslateY: Animated.AnimatedInterpolation<string | number>;
  onClose: () => void;
  onScan: () => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalBackdrop}>
        <View style={styles.qrModalCard}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Escanear QR del cliente</Text>

            <Pressable onPress={onClose}>
              <View style={styles.modalCloseButton}>
                <Ionicons name="close" size={21} color="#17123B" />
              </View>
            </Pressable>
          </View>

          <Text style={styles.modalSubtitle}>
            Apunta el lector al QR que aparece en el celular del cliente. Esta
            validación confirma que ambos están en el punto de encuentro.
          </Text>

          <View style={styles.scannerBox}>
            <View style={styles.scannerCornerTopLeft} />
            <View style={styles.scannerCornerTopRight} />
            <View style={styles.scannerCornerBottomLeft} />
            <View style={styles.scannerCornerBottomRight} />

            <Animated.View
              style={[
                styles.scannerLine,
                { transform: [{ translateY: scannerTranslateY }] },
              ]}
            />

            <View style={styles.qrSimulation}>
              <Ionicons name="qr-code-outline" size={82} color="#FFFFFF" />
              <Text style={styles.qrSimulationText}>KDATE-QR-2948</Text>
            </View>
          </View>

          <View style={styles.qrModalNotice}>
            <Ionicons name="lock-closed-outline" size={18} color="#6E7DFF" />
            <Text style={styles.qrModalNoticeText}>
              El código QR es único para esta cita y solo sirve para iniciar el
              check-in.
            </Text>
          </View>

          <PressableScale onPress={onScan}>
            <LinearGradient
              colors={["#6E7DFF", "#E85CA8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.modalPrimaryButton}
            >
              {loading ? (
                <Text style={styles.modalPrimaryText}>Validando QR...</Text>
              ) : (
                <>
                  <Ionicons name="scan-outline" size={20} color="#FFFFFF" />
                  <Text style={styles.modalPrimaryText}>
                    Simular escaneo QR
                  </Text>
                </>
              )}
            </LinearGradient>
          </PressableScale>
        </View>
      </View>
    </Modal>
  );
}

function ExtendTimeModal({
  visible,
  extraCost,
  onClose,
  onSelect,
}: {
  visible: boolean;
  extraCost: string;
  onClose: () => void;
  onSelect: (minutes: number, demoSeconds: number, price: string) => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalBackdrop}>
        <View style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Extender tiempo</Text>

            <Pressable onPress={onClose}>
              <View style={styles.modalCloseButton}>
                <Ionicons name="close" size={21} color="#17123B" />
              </View>
            </Pressable>
          </View>

          <Text style={styles.modalSubtitle}>
            Selecciona un bloque adicional. El cliente verá el nuevo monto antes
            de confirmar la extensión.
          </Text>

          <View style={styles.extensionList}>
            {EXTENSION_OPTIONS.map((option) => (
              <PressableScale
                key={option.label}
                onPress={() =>
                  onSelect(option.minutes, option.demoSeconds, option.price)
                }
              >
                <View style={styles.extensionOption}>
                  <View>
                    <Text style={styles.extensionLabel}>{option.label}</Text>
                    <Text style={styles.extensionSub}>
                      Demo: +{option.demoSeconds}s
                    </Text>
                  </View>

                  <Text style={styles.extensionPrice}>{option.price}</Text>
                </View>
              </PressableScale>
            ))}
          </View>

          <Text style={styles.modalFooterText}>
            Último costo seleccionado: {extraCost}
          </Text>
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
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalBackdrop}>
        <View style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Centro SOS</Text>

            <Pressable onPress={onClose}>
              <View style={styles.modalCloseButton}>
                <Ionicons name="close" size={21} color="#17123B" />
              </View>
            </Pressable>
          </View>

          <Text style={styles.modalSubtitle}>
            Usa esta opción solo si necesitas asistencia inmediata durante la
            cita.
          </Text>

          <View style={styles.sosOptions}>
            <SosOption
              icon="call-outline"
              title="Contactar soporte"
              text="Enviar alerta prioritaria al equipo KDate."
            />

            <SosOption
              icon="location-outline"
              title="Compartir ubicación"
              text="Enviar tu ubicación actual al centro de soporte."
            />

            <SosOption
              icon="flag-outline"
              title="Reportar incidente"
              text="Registrar un problema relacionado con esta cita."
            />
          </View>

          <PressableScale onPress={onClose}>
            <LinearGradient
              colors={["#EF4444", "#E85CA8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.modalDangerButton}
            >
              <Ionicons name="warning-outline" size={20} color="#FFFFFF" />
              <Text style={styles.modalDangerText}>Enviar alerta SOS</Text>
            </LinearGradient>
          </PressableScale>
        </View>
      </View>
    </Modal>
  );
}

function SosOption({
  icon,
  title,
  text,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  text: string;
}) {
  return (
    <View style={styles.sosOption}>
      <View style={styles.sosOptionIcon}>
        <Ionicons name={icon} size={19} color="#EF4444" />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.sosOptionTitle}>{title}</Text>
        <Text style={styles.sosOptionText}>{text}</Text>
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
    backgroundColor: "#F8F4FF",
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 18,
  },
  header: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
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
    borderRadius: 30,
    padding: 18,
    marginBottom: 14,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.18,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 6,
  },
  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  statusBadge: {
    minHeight: 30,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.2)",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
  },
  statusDotLive: {
    backgroundColor: "#10B981",
  },
  statusDotFinished: {
    backgroundColor: "#FFFFFF",
  },
  statusBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },
  sosSmall: {
    height: 30,
    paddingHorizontal: 11,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.18)",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  sosSmallText: {
    color: "#FFFFFF",
    fontSize: 10.5,
    fontWeight: "900",
  },
  peopleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  personBox: {
    alignItems: "center",
    width: 105,
  },
  personImage: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.72)",
  },
  personName: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
    marginTop: 7,
    marginBottom: 5,
  },
  connectionBox: {
    width: 70,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  connectionLine: {
    position: "absolute",
    height: 2,
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.45)",
  },
  connectionIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  arrivalPill: {
    minHeight: 23,
    paddingHorizontal: 8,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  arrivalPillOk: {
    backgroundColor: "rgba(255,255,255,0.92)",
  },
  arrivalPillPending: {
    backgroundColor: "rgba(255,255,255,0.25)",
  },
  arrivalPillText: {
    fontSize: 9,
    fontWeight: "900",
  },
  arrivalPillTextOk: {
    color: "#10B981",
  },
  arrivalPillTextPending: {
    color: "#FFFFFF",
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 27,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 5,
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.92)",
    fontSize: 12.5,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 18,
  },
  qrInfoCard: {
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
    flexDirection: "row",
    gap: 12,
    marginBottom: 14,
  },
  qrInfoIcon: {
    width: 44,
    height: 44,
    borderRadius: 17,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  qrInfoTitle: {
    color: "#17123B",
    fontSize: 14.5,
    fontWeight: "900",
    marginBottom: 4,
  },
  qrInfoText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 17,
  },
  timerCard: {
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 16,
    marginBottom: 14,
  },
  timerHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  timerLabel: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "900",
  },
  timerSubLabel: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    marginTop: 3,
  },
  timerIcon: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  digitalTimerBox: {
    height: 74,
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
    letterSpacing: 1,
  },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "#EEEAF7",
    overflow: "hidden",
    marginBottom: 10,
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: "#E85CA8",
  },
  timerFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  timerFooterText: {
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "800",
  },
  extraText: {
    color: "#8B5CF6",
    fontSize: 12,
    fontWeight: "900",
  },
  warningBanner: {
    borderRadius: 22,
    padding: 14,
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
    borderWidth: 1,
  },
  warningNormal: {
    backgroundColor: "#FFF7E6",
    borderColor: "#FDE7B4",
  },
  warningDanger: {
    backgroundColor: "#FFE8E8",
    borderColor: "#FFD1D1",
  },
  warningTitle: {
    color: "#F59E0B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  warningText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 17,
    marginTop: 3,
  },
  arrivalCard: {
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    paddingHorizontal: 14,
    paddingTop: 14,
    marginBottom: 14,
  },
  sectionTitle: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
    marginBottom: 10,
  },
  arrivalRow: {
    minHeight: 64,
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
  arrivalIcon: {
    width: 38,
    height: 38,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  arrivalIconOk: {
    backgroundColor: "#DDF8EA",
  },
  arrivalIconPending: {
    backgroundColor: "#FFF3D6",
  },
  arrivalLabel: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  arrivalSubtitle: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  arrivalStatus: {
    fontSize: 11,
    fontWeight: "900",
  },
  arrivalStatusOk: {
    color: "#10B981",
  },
  arrivalStatusPending: {
    color: "#F59E0B",
  },
  arrivalNote: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 17,
    paddingVertical: 12,
  },
  rulesCard: {
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.82)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  ruleItem: {
    minHeight: 64,
    borderBottomWidth: 1,
    borderBottomColor: "#F0EFF5",
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    paddingVertical: 12,
  },
  ruleTitle: {
    color: "#17123B",
    fontSize: 12.5,
    fontWeight: "900",
  },
  ruleText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 17,
    marginTop: 2,
  },
  actionCard: {
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
  },
  primaryButton: {
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
  waitingBox: {
    borderRadius: 22,
    backgroundColor: "#F4F3FF",
    padding: 15,
    alignItems: "center",
    marginBottom: 12,
  },
  waitingTitle: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
    marginTop: 7,
  },
  waitingText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 17,
    marginTop: 4,
  },
  scanQrButton: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  scanQrText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  startedBox: {
    borderRadius: 22,
    backgroundColor: "#DDF8EA",
    padding: 15,
    alignItems: "center",
  },
  startedTitle: {
    color: "#10B981",
    fontSize: 14,
    fontWeight: "900",
    marginTop: 7,
  },
  startedText: {
    color: "#4C4868",
    fontSize: 11.5,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 17,
    marginTop: 4,
  },
  actionGrid: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
  },
  secondaryButton: {
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
  },
  secondaryButtonText: {
    color: "#6E7DFF",
    fontSize: 12,
    fontWeight: "900",
  },
  sosButton: {
    height: 48,
    borderRadius: 24,
    backgroundColor: "#EF4444",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
  },
  sosButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  lockedFinishBox: {
    borderRadius: 20,
    backgroundColor: "#F8F4FF",
    padding: 12,
    flexDirection: "row",
    gap: 9,
    marginTop: 12,
  },
  lockedFinishText: {
    flex: 1,
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 17,
  },
  finishButton: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },
  finishButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  finishedBox: {
    borderRadius: 22,
    backgroundColor: "#DDF8EA",
    padding: 15,
    alignItems: "center",
    marginTop: 12,
  },
  finishedTitle: {
    color: "#10B981",
    fontSize: 14,
    fontWeight: "900",
    marginTop: 7,
  },
  finishedText: {
    color: "#4C4868",
    fontSize: 11.5,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 17,
    marginTop: 4,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(23,18,59,0.45)",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  modalCard: {
    borderRadius: 30,
    backgroundColor: "#FFFFFF",
    padding: 18,
  },
  qrModalCard: {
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
    fontSize: 17,
    fontWeight: "900",
  },
  modalCloseButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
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
  scannerBox: {
    height: 220,
    borderRadius: 26,
    backgroundColor: "#17123B",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  scannerLine: {
    position: "absolute",
    top: 24,
    left: 28,
    right: 28,
    height: 3,
    borderRadius: 999,
    backgroundColor: "#10B981",
    shadowColor: "#10B981",
    shadowOpacity: 0.8,
    shadowRadius: 12,
  },
  scannerCornerTopLeft: {
    position: "absolute",
    top: 22,
    left: 22,
    width: 42,
    height: 42,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: "#E85CA8",
    borderTopLeftRadius: 16,
  },
  scannerCornerTopRight: {
    position: "absolute",
    top: 22,
    right: 22,
    width: 42,
    height: 42,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderColor: "#E85CA8",
    borderTopRightRadius: 16,
  },
  scannerCornerBottomLeft: {
    position: "absolute",
    bottom: 22,
    left: 22,
    width: 42,
    height: 42,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderColor: "#6E7DFF",
    borderBottomLeftRadius: 16,
  },
  scannerCornerBottomRight: {
    position: "absolute",
    bottom: 22,
    right: 22,
    width: 42,
    height: 42,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderColor: "#6E7DFF",
    borderBottomRightRadius: 16,
  },
  qrSimulation: {
    alignItems: "center",
  },
  qrSimulationText: {
    color: "rgba(255,255,255,0.72)",
    fontSize: 11,
    fontWeight: "900",
    marginTop: 8,
  },
  qrModalNotice: {
    borderRadius: 20,
    backgroundColor: "#F4F3FF",
    padding: 12,
    flexDirection: "row",
    gap: 9,
    marginBottom: 14,
  },
  qrModalNoticeText: {
    flex: 1,
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 17,
  },
  modalPrimaryButton: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  modalPrimaryText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  extensionList: {
    gap: 10,
  },
  extensionOption: {
    height: 64,
    borderRadius: 22,
    backgroundColor: "#F8F4FF",
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  extensionLabel: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  extensionSub: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  extensionPrice: {
    color: "#8B5CF6",
    fontSize: 15,
    fontWeight: "900",
  },
  modalFooterText: {
    color: "#8B86A2",
    fontSize: 11.5,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 12,
  },
  sosOptions: {
    gap: 10,
    marginBottom: 14,
  },
  sosOption: {
    minHeight: 64,
    borderRadius: 22,
    backgroundColor: "#FFF1F1",
    padding: 12,
    flexDirection: "row",
    gap: 10,
  },
  sosOptionIcon: {
    width: 38,
    height: 38,
    borderRadius: 15,
    backgroundColor: "#FFE2E2",
    alignItems: "center",
    justifyContent: "center",
  },
  sosOptionTitle: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  sosOptionText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 16,
    marginTop: 2,
  },
  modalDangerButton: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  modalDangerText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
});
