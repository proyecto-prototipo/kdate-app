import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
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
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const IS_DEMO_TIME = true;
const CONTRACTED_SECONDS = IS_DEMO_TIME ? 10 : 7200;

const EXTENSION_OPTIONS = [
  { label: "15 min", minutes: 15, demoSeconds: 5, price: "S/ 45" },
  { label: "30 min", minutes: 30, demoSeconds: 10, price: "S/ 80" },
  { label: "60 min", minutes: 60, demoSeconds: 15, price: "S/ 150" },
];

type DateStatus =
  | "Esperando confirmación de llegada"
  | "QR listo para validar"
  | "QR validado"
  | "Cita en curso"
  | "Tiempo cumplido"
  | "Extendida"
  | "Finalizada";

export default function InviteDateActiveScreen() {
  const insets = useSafeAreaInsets();

  const [clientArrived, setClientArrived] = useState(false);
  const [qrValidatedByCompanion, setQrValidatedByCompanion] = useState(false);
  const [dateStarted, setDateStarted] = useState(false);
  const [dateFinished, setDateFinished] = useState(false);

  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [startedAtLabel, setStartedAtLabel] = useState("");
  const [extraSeconds, setExtraSeconds] = useState(0);
  const [extraLabel, setExtraLabel] = useState("");
  const [extraCost, setExtraCost] = useState("S/ 0");

  const [showClientLoader, setShowClientLoader] = useState(false);
  const [showQrLoader, setShowQrLoader] = useState(false);
  const [showExtendModal, setShowExtendModal] = useState(false);
  const [showSosModal, setShowSosModal] = useState(false);

  const qrCode = "KDATE-QR-2948";

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(26)).current;
  const cardScale = useRef(new Animated.Value(0.96)).current;
  const pulseScale = useRef(new Animated.Value(1)).current;
  const glowOpacity = useRef(new Animated.Value(0.7)).current;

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
        duration: 520,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 520,
        useNativeDriver: true,
      }),
      Animated.spring(cardScale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseScale, {
          toValue: 1.06,
          duration: 850,
          useNativeDriver: true,
        }),
        Animated.timing(pulseScale, {
          toValue: 1,
          duration: 850,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowOpacity, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(glowOpacity, {
          toValue: 0.7,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [fadeAnim, translateAnim, cardScale, pulseScale, glowOpacity]);

  useEffect(() => {
    if (clientArrived && qrValidatedByCompanion && !dateStarted) {
      setDateStarted(true);
      setStartedAtLabel(getCurrentTime());
      setElapsedSeconds(0);
    }
  }, [clientArrived, qrValidatedByCompanion, dateStarted]);

  useEffect(() => {
    if (!dateStarted || dateFinished) return;

    const timer = setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev >= totalSeconds) return totalSeconds;
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [dateStarted, dateFinished, totalSeconds]);

  function getDateStatus(): DateStatus {
    if (dateFinished) return "Finalizada";
    if (dateStarted && extraSeconds > 0 && elapsedSeconds < totalSeconds) {
      return "Extendida";
    }
    if (dateStarted && timeCompleted) return "Tiempo cumplido";
    if (dateStarted) return "Cita en curso";
    if (clientArrived && qrValidatedByCompanion) return "QR validado";
    if (clientArrived) return "QR listo para validar";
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

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0",
    )}:${String(seconds).padStart(2, "0")}`;
  }

  function handleConfirmClientArrival() {
    if (clientArrived) return;

    setShowClientLoader(true);

    setTimeout(() => {
      setClientArrived(true);
      setShowClientLoader(false);
    }, 900);
  }

  function handleSimulateQrValidated() {
    if (!clientArrived || qrValidatedByCompanion) return;

    setShowQrLoader(true);

    setTimeout(() => {
      setQrValidatedByCompanion(true);
      setShowQrLoader(false);
    }, 1100);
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

              <PressableScale onPress={() => router.push("/invite/chat")}>
                <View style={styles.chatButton}>
                  <Ionicons
                    name="chatbubble-outline"
                    size={21}
                    color="#17123B"
                  />
                </View>
              </PressableScale>
            </View>

            <Animated.View style={{ transform: [{ scale: cardScale }] }}>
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
                      ]}
                    />
                    <Text style={styles.statusBadgeText}>{status}</Text>
                  </View>

                  <View style={styles.safePill}>
                    <Ionicons
                      name="shield-checkmark"
                      size={14}
                      color="#FFFFFF"
                    />
                    <Text style={styles.safePillText}>Protegida</Text>
                  </View>
                </View>

                <View style={styles.peopleRow}>
                  <View style={styles.personBox}>
                    <Image
                      source={{
                        uri: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=90",
                      }}
                      style={styles.personImage}
                    />
                    <Text style={styles.personName}>Tú</Text>
                    <ArrivalPill confirmed={clientArrived} />
                  </View>

                  <View style={styles.connectionBox}>
                    <View style={styles.connectionLine} />
                    <View style={styles.connectionIcon}>
                      <Ionicons name="qr-code" size={15} color="#E85CA8" />
                    </View>
                  </View>

                  <View style={styles.personBox}>
                    <Image
                      source={{
                        uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=90",
                      }}
                      style={styles.personImage}
                    />
                    <Text style={styles.personName}>Valentina</Text>
                    <ArrivalPill
                      confirmed={qrValidatedByCompanion}
                      label="QR"
                    />
                  </View>
                </View>

                <Text style={styles.heroTitle}>
                  {dateStarted ? "Cita en curso" : "Check-in con QR"}
                </Text>

                <Text style={styles.heroSubtitle}>
                  {dateStarted
                    ? "El QR fue validado y el cronómetro ya está activo."
                    : clientArrived
                      ? "Muestra tu QR a Valentina para que lo escanee desde su app."
                      : "Confirma tu llegada para generar el QR de validación."}
                </Text>
              </LinearGradient>
            </Animated.View>

            <View style={styles.qrGuideCard}>
              <View style={styles.qrGuideIcon}>
                <Ionicons name="qr-code-outline" size={24} color="#6E7DFF" />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.qrGuideTitle}>Código QR de validación</Text>
                <Text style={styles.qrGuideText}>
                  Este QR confirma que estás presente. Muéstraselo a Valentina
                  para que lo escanee desde el modo “Quiero acompañar”.
                </Text>
              </View>
            </View>

            {clientArrived && !qrValidatedByCompanion ? (
              <QrValidationCard qrCode={qrCode} />
            ) : null}

            {qrValidatedByCompanion ? (
              <View style={styles.qrValidatedCard}>
                <View style={styles.qrValidatedIcon}>
                  <Ionicons
                    name="checkmark-done-outline"
                    size={22}
                    color="#10B981"
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.qrValidatedTitle}>
                    QR validado correctamente
                  </Text>
                  <Text style={styles.qrValidatedText}>
                    Valentina escaneó tu código. La presencia de ambos fue
                    confirmada y la cita inició automáticamente.
                  </Text>
                </View>
              </View>
            ) : null}

            <View style={styles.timerCard}>
              <View style={styles.timerHeader}>
                <View>
                  <Text style={styles.timerLabel}>
                    {dateStarted ? "Cronómetro activo" : "Cronómetro bloqueado"}
                  </Text>
                  <Text style={styles.timerSubLabel}>
                    {dateStarted
                      ? `Inicio: ${startedAtLabel}`
                      : "Iniciará cuando tu llegada y el QR estén validados"}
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
                    !dateFinished && { transform: [{ scale: pulseScale }] },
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
                subtitle="Cliente · llegada confirmada"
                confirmed={clientArrived}
              />

              <ArrivalRow
                label="Valentina"
                subtitle="Acompañante · escaneo QR"
                confirmed={qrValidatedByCompanion}
                noBorder
              />

              {!dateStarted ? (
                <Text style={styles.arrivalNote}>
                  La cita no iniciará hasta que confirmes tu llegada y Valentina
                  escanee tu QR desde el modo acompañante.
                </Text>
              ) : null}
            </View>

            <View style={styles.rulesCard}>
              <RuleNotice
                title="Importante"
                text="La cita solo comenzará cuando confirmes tu llegada y la acompañante escanee tu QR."
              />

              <RuleNotice
                title="¿Para qué sirve el QR?"
                text="El QR evita inicios falsos y valida que ambos estén físicamente en el punto de encuentro."
              />

              <RuleNotice
                title="Lector QR"
                text="La acompañante usa su lector desde el modo “Quiero acompañar” para validar tu código."
              />

              <RuleNotice
                title="Regla de inicio"
                text="El cronómetro se activa automáticamente cuando tu llegada y el escaneo QR estén confirmados."
              />

              <RuleNotice
                title="Regla de finalización"
                text="La opción “Finalizar cita” solo aparecerá cuando se complete el tiempo contratado o una extensión aprobada."
              />

              <RuleNotice
                title="Tiempo adicional"
                text="Si desean continuar después del tiempo contratado, deberán aprobar una extensión."
                noBorder
              />
            </View>

            <View style={styles.timelineCard}>
              <Text style={styles.sectionTitle}>Flujo de check-in</Text>

              <TimelineItem
                active
                icon="checkmark-circle-outline"
                title="Reserva confirmada"
                description="El pago y los detalles de la cita fueron validados."
              />

              <TimelineItem
                active={clientArrived}
                icon="location-outline"
                title="Tu llegada"
                description={
                  clientArrived
                    ? "Confirmaste que ya estás en el punto de encuentro."
                    : "Confirma tu llegada cuando estés en el lugar acordado."
                }
              />

              <TimelineItem
                active={qrValidatedByCompanion}
                icon="qr-code-outline"
                title="QR validado por Valentina"
                description={
                  qrValidatedByCompanion
                    ? "La acompañante escaneó tu QR y validó el check-in."
                    : "Muestra tu QR a Valentina para que lo escanee desde su app."
                }
              />

              <TimelineItem
                active={dateStarted}
                icon="timer-outline"
                title="Cronómetro activo"
                description={
                  dateStarted
                    ? "La cita ya está en curso."
                    : "El tiempo iniciará automáticamente luego de validar el QR."
                }
                noBorder
              />
            </View>

            <View style={styles.actionCard}>
              {!clientArrived ? (
                <Animated.View style={{ opacity: glowOpacity }}>
                  <PressableScale onPress={handleConfirmClientArrival}>
                    <LinearGradient
                      colors={["#6E7DFF", "#E85CA8"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.primaryButton}
                    >
                      {showClientLoader ? (
                        <Text style={styles.primaryButtonText}>
                          Confirmando llegada...
                        </Text>
                      ) : (
                        <>
                          <Ionicons
                            name="location-outline"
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
                </Animated.View>
              ) : !qrValidatedByCompanion ? (
                <View>
                  <View style={styles.waitingBox}>
                    <Ionicons
                      name="qr-code-outline"
                      size={24}
                      color="#8B5CF6"
                    />
                    <Text style={styles.waitingTitle}>
                      Tu QR está listo para validar
                    </Text>
                    <Text style={styles.waitingText}>
                      Muéstrale este código a Valentina. Cuando lo escanee, la
                      cita iniciará automáticamente.
                    </Text>
                  </View>

                  <PressableScale onPress={handleSimulateQrValidated}>
                    <LinearGradient
                      colors={["#6E7DFF", "#E85CA8"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.primaryButton}
                    >
                      {showQrLoader ? (
                        <Text style={styles.primaryButtonText}>
                          Validando QR...
                        </Text>
                      ) : (
                        <>
                          <Ionicons
                            name="scan-outline"
                            size={20}
                            color="#FFFFFF"
                          />
                          <Text style={styles.primaryButtonText}>
                            Simular QR escaneado por Valentina
                          </Text>
                        </>
                      )}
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
                    Check-in completado correctamente
                  </Text>
                  <Text style={styles.startedText}>
                    El QR fue aprobado. La cita inició automáticamente y el
                    cronómetro está activo.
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
                    El servicio fue cerrado correctamente. Podrás ver el resumen
                    en tu historial.
                  </Text>
                </View>
              ) : null}
            </View>
          </Animated.View>
        </ScrollView>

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

function QrValidationCard({ qrCode }: { qrCode: string }) {
  return (
    <View style={styles.qrCard}>
      <View style={styles.qrCardHeader}>
        <View>
          <Text style={styles.qrCardLabel}>QR DE CHECK-IN</Text>
          <Text style={styles.qrCardTitle}>Muéstralo a tu acompañante</Text>
        </View>

        <View style={styles.qrLivePill}>
          <View style={styles.qrLiveDot} />
          <Text style={styles.qrLiveText}>Activo</Text>
        </View>
      </View>

      <View style={styles.qrBox}>
        <View style={styles.qrCornerTopLeft} />
        <View style={styles.qrCornerTopRight} />
        <View style={styles.qrCornerBottomLeft} />
        <View style={styles.qrCornerBottomRight} />

        <Ionicons name="qr-code-outline" size={126} color="#17123B" />
      </View>

      <Text style={styles.qrCodeText}>{qrCode}</Text>

      <View style={styles.qrSecurityNotice}>
        <Ionicons name="lock-closed-outline" size={17} color="#6E7DFF" />
        <Text style={styles.qrSecurityText}>
          Este código es único para esta cita y expira al finalizar el servicio.
        </Text>
      </View>
    </View>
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

function TimelineItem({
  active,
  icon,
  title,
  description,
  noBorder,
}: {
  active?: boolean;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  noBorder?: boolean;
}) {
  return (
    <View style={[styles.timelineItem, noBorder && { borderBottomWidth: 0 }]}>
      <View style={[styles.timelineIcon, active && styles.timelineIconActive]}>
        <Ionicons
          name={icon}
          size={17}
          color={active ? "#FFFFFF" : "#8B86A2"}
        />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.timelineTitle}>{title}</Text>
        <Text style={styles.timelineDescription}>{description}</Text>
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
            Selecciona un bloque adicional. En producción, ambas partes deberán
            aprobar la extensión.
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
    shadowOffset: { width: 0, height: 12 },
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
  statusBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },
  safePill: {
    height: 30,
    paddingHorizontal: 11,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.18)",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  safePillText: {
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
  qrGuideCard: {
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 14,
    flexDirection: "row",
    gap: 12,
    marginBottom: 14,
  },
  qrGuideIcon: {
    width: 44,
    height: 44,
    borderRadius: 17,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  qrGuideTitle: {
    color: "#17123B",
    fontSize: 14.5,
    fontWeight: "900",
    marginBottom: 4,
  },
  qrGuideText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 17,
  },
  qrCard: {
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.94)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    padding: 16,
    marginBottom: 14,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.1,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  qrCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  qrCardLabel: {
    color: "#8B5CF6",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  qrCardTitle: {
    color: "#17123B",
    fontSize: 17,
    fontWeight: "900",
    marginTop: 2,
  },
  qrLivePill: {
    height: 28,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: "#DDF8EA",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  qrLiveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#10B981",
  },
  qrLiveText: {
    color: "#10B981",
    fontSize: 10,
    fontWeight: "900",
  },
  qrBox: {
    height: 210,
    borderRadius: 28,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F1EDF7",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    overflow: "hidden",
  },
  qrCornerTopLeft: {
    position: "absolute",
    top: 18,
    left: 18,
    width: 38,
    height: 38,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: "#6E7DFF",
    borderTopLeftRadius: 14,
  },
  qrCornerTopRight: {
    position: "absolute",
    top: 18,
    right: 18,
    width: 38,
    height: 38,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderColor: "#E85CA8",
    borderTopRightRadius: 14,
  },
  qrCornerBottomLeft: {
    position: "absolute",
    bottom: 18,
    left: 18,
    width: 38,
    height: 38,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderColor: "#E85CA8",
    borderBottomLeftRadius: 14,
  },
  qrCornerBottomRight: {
    position: "absolute",
    bottom: 18,
    right: 18,
    width: 38,
    height: 38,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderColor: "#6E7DFF",
    borderBottomRightRadius: 14,
  },
  qrCodeText: {
    color: "#17123B",
    fontSize: 13,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 12,
  },
  qrSecurityNotice: {
    borderRadius: 20,
    backgroundColor: "#F4F3FF",
    padding: 12,
    flexDirection: "row",
    gap: 9,
  },
  qrSecurityText: {
    flex: 1,
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 17,
  },
  qrValidatedCard: {
    borderRadius: 24,
    backgroundColor: "#DDF8EA",
    borderWidth: 1,
    borderColor: "rgba(16,185,129,0.18)",
    padding: 14,
    flexDirection: "row",
    gap: 12,
    marginBottom: 14,
  },
  qrValidatedIcon: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  qrValidatedTitle: {
    color: "#10B981",
    fontSize: 14.5,
    fontWeight: "900",
    marginBottom: 3,
  },
  qrValidatedText: {
    color: "#4C4868",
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
  timelineCard: {
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    paddingHorizontal: 14,
    paddingTop: 14,
    marginBottom: 14,
  },
  timelineItem: {
    minHeight: 64,
    borderBottomWidth: 1,
    borderBottomColor: "#F0EFF5",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 12,
  },
  timelineIcon: {
    width: 38,
    height: 38,
    borderRadius: 15,
    backgroundColor: "#F4F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  timelineIconActive: {
    backgroundColor: "#8B5CF6",
  },
  timelineTitle: {
    color: "#17123B",
    fontSize: 13,
    fontWeight: "900",
  },
  timelineDescription: {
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
    fontSize: 14,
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
