import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

type Step = 0 | 1 | 2 | 3 | 4;

export default function IdentityVerificationScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [step, setStep] = useState<Step>(0);
  const [loading, setLoading] = useState(false);
  const [biometricPercent, setBiometricPercent] = useState(0);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }),
      Animated.spring(translateAnim, {
        toValue: 0,
        friction: 7,
        tension: 75,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.06,
          duration: 850,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 850,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulseAnim]);

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: step >= 3 ? 1 : 0,
      duration: 1100,
      useNativeDriver: false,
    }).start();
  }, [step, progressAnim]);


  function goNext() {
  if (loading) return;

  if (step === 3) {
    setLoading(true);
    setBiometricPercent(1);

    const interval = setInterval(() => {
      setBiometricPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);

          setTimeout(() => {
            setLoading(false);
            setStep(4);
          }, 350);

          return 100;
        }

        return prev + 4;
      });
    }, 45);

    return;
  }

  setLoading(true);

  setTimeout(() => {
    setLoading(false);

    if (step === 0) setStep(1);
    else if (step === 1) setStep(2);
    else if (step === 2) {
      setBiometricPercent(0);
      setStep(3);
    }
  }, 850);
}

  function goBack() {
    if (step === 0) {
      router.back();
      return;
    }

    setStep((prev) => Math.max(0, prev - 1) as Step);
  }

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
              <PressableScale onPress={goBack}>
                <View style={styles.backButton}>
                  <Ionicons name="chevron-back" size={24} color="#17123B" />
                </View>
              </PressableScale>

              <Text style={styles.headerTitle}>Verificación de identidad</Text>

              <View style={styles.headerPlaceholder} />
            </View>

            <StepIndicator step={step} />

            {step === 0 ? (
              <IntroStep onStart={goNext} loading={loading} />
            ) : null}

            {step === 1 ? (
              <DocumentStep
                title="DNI · Cara frontal"
                subtitle="Coloca el frente de tu documento dentro del marco. Asegúrate de que se lean los datos."
                label="FRONTAL"
                mode="front"
                buttonLabel={loading ? "Escaneando..." : "Capturar frontal"}
                onCapture={goNext}
                loading={loading}
                pulseAnim={pulseAnim}
              />
            ) : null}

            {step === 2 ? (
              <DocumentStep
                title="DNI · Cara posterior"
                subtitle="Ahora voltea tu documento y captura el reverso. Evita reflejos."
                label="POSTERIOR"
                mode="back"
                buttonLabel={loading ? "Escaneando..." : "Capturar posterior"}
                onCapture={goNext}
                loading={loading}
                pulseAnim={pulseAnim}
              />
            ) : null}

            {step === 3 ? (
              <FaceStep
                onCapture={goNext}
                loading={loading}
                pulseAnim={pulseAnim}
                biometricPercent={biometricPercent}
              />
            ) : null}

            {step === 4 ? <SuccessStep onFinish={() => router.back()} /> : null}
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function StepIndicator({ step }: { step: Step }) {
  const currentStep = step === 0 ? 0 : Math.min(step, 3);

  return (
    <View style={styles.stepWrapper}>
      {[1, 2, 3].map((number, index) => {
        const completed = currentStep > number;
        const active = currentStep === number;

        return (
          <React.Fragment key={number}>
            <View
              style={[
                styles.stepCircle,
                completed && styles.stepCircleCompleted,
                active && styles.stepCircleActive,
              ]}
            >
              {completed ? (
                <Ionicons name="checkmark" size={15} color="#FFFFFF" />
              ) : (
                <Text
                  style={[
                    styles.stepNumber,
                    active && styles.stepNumberActive,
                  ]}
                >
                  {number}
                </Text>
              )}
            </View>

            {index < 2 ? (
              <View
                style={[
                  styles.stepLine,
                  currentStep > number && styles.stepLineCompleted,
                  currentStep === number && styles.stepLineActive,
                ]}
              />
            ) : null}
          </React.Fragment>
        );
      })}
    </View>
  );
}

function IntroStep({
  onStart,
  loading,
}: {
  onStart: () => void;
  loading: boolean;
}) {
  return (
    <View>
      <LinearGradient
        colors={["#6E7DFF", "#E85CA8"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroIcon}
      >
        <Ionicons name="shield-checkmark-outline" size={38} color="#FFFFFF" />
      </LinearGradient>

      <Text style={styles.title}>Verifica tu identidad</Text>
      <Text style={styles.subtitle}>
        Validamos tu DNI y tu rostro para mantener Kdate seguro y confiable.
        Toma menos de un minuto.
      </Text>

      <View style={styles.requirementsList}>
        <RequirementItem
          icon="id-card-outline"
          title="Foto frontal del DNI"
          subtitle="Datos legibles, sin brillos"
          step="PASO 1"
        />

        <RequirementItem
          icon="refresh-outline"
          title="Foto posterior del DNI"
          subtitle="Reverso completo dentro del marco"
          step="PASO 2"
        />

        <RequirementItem
          icon="scan-outline"
          title="Reconocimiento facial"
          subtitle="Verificación biométrica en vivo"
          step="PASO 3"
        />
      </View>

      <Text style={styles.privacyText}>
        Tus datos viajan cifrados de extremo a extremo y nunca son compartidos
        con terceros. Cumplimos con normativa local de protección de datos.
      </Text>

      <PressableScale onPress={onStart}>
        <LinearGradient
          colors={["#6E7DFF", "#E85CA8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.mainButton}
        >
          <Text style={styles.mainButtonText}>
            {loading ? "Preparando cámara..." : "Comenzar verificación"}
          </Text>
        </LinearGradient>
      </PressableScale>
    </View>
  );
}

function RequirementItem({
  icon,
  title,
  subtitle,
  step,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  step: string;
}) {
  return (
    <View style={styles.requirementCard}>
      <View style={styles.requirementIcon}>
        <Ionicons name={icon} size={18} color="#17123B" />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.requirementTitle}>{title}</Text>
        <Text style={styles.requirementSubtitle}>{subtitle}</Text>
      </View>

      <Text style={styles.requirementStep}>{step}</Text>
    </View>
  );
}

function DocumentStep({
  title,
  subtitle,
  label,
  mode,
  buttonLabel,
  onCapture,
  loading,
  pulseAnim,
}: {
  title: string;
  subtitle: string;
  label: string;
  mode: "front" | "back";
  buttonLabel: string;
  onCapture: () => void;
  loading: boolean;
  pulseAnim: Animated.Value;
}) {
  return (
    <View>
      <Text style={styles.captureTitle}>{title}</Text>
      <Text style={styles.captureSubtitle}>{subtitle}</Text>

      <View style={styles.cameraBox}>
        <View style={styles.alignBadge}>
          <View style={styles.badgeDot} />
          <Text style={styles.alignBadgeText}>
            {loading ? "Leyendo datos..." : "Alinea el documento"}
          </Text>
        </View>

        <Animated.View
          style={[
            styles.documentFrame,
            {
              transform: [{ scale: loading ? pulseAnim : 1 }],
            },
          ]}
        >
          <View style={styles.cornerTopLeft} />
          <View style={styles.cornerTopRight} />
          <View style={styles.cornerBottomLeft} />
          <View style={styles.cornerBottomRight} />

          <LinearGradient
            colors={["rgba(110,125,255,0.35)", "rgba(232,92,168,0.35)"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.fakeDocument}
          >
            {mode === "front" ? <FrontDocument /> : <BackDocument />}
          </LinearGradient>
        </Animated.View>

        <Text style={styles.cameraLabel}>{label}</Text>
        <Text style={styles.cameraQuality}>HD · 1080P</Text>
      </View>

      <Text style={styles.helperText}>
        Mantén firme el dispositivo y evita reflejos sobre el documento.
      </Text>

      <View style={styles.captureButtonWrapper}>
        <PressableScale onPress={onCapture}>
          <Animated.View
            style={[
              styles.captureOuter,
              {
                transform: [{ scale: loading ? pulseAnim : 1 }],
              },
            ]}
          >
            <LinearGradient
              colors={["#6E7DFF", "#E85CA8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.captureButton}
            >
              <Ionicons
                name={loading ? "scan-outline" : "camera-outline"}
                size={28}
                color="#FFFFFF"
              />
            </LinearGradient>
          </Animated.View>
        </PressableScale>

        <Text style={styles.captureButtonText}>{buttonLabel}</Text>
      </View>
    </View>
  );
}

function FrontDocument() {
  return (
    <View style={styles.documentContent}>
      <View style={styles.documentPhoto} />

      <View style={styles.documentLines}>
        <View style={[styles.documentLine, { width: 94 }]} />
        <View style={[styles.documentLine, { width: 68 }]} />
        <View style={[styles.documentLine, { width: 82 }]} />
        <View style={[styles.documentLine, { width: 54 }]} />
      </View>
    </View>
  );
}

function BackDocument() {
  return (
    <View style={styles.backDocumentContent}>
      <View style={[styles.documentLine, { width: "92%" }]} />
      <View style={[styles.documentLine, { width: "82%" }]} />
      <View style={[styles.documentLine, { width: "74%" }]} />

      <View style={styles.barcode}>
        {Array.from({ length: 13 }).map((_, index) => (
          <View
            key={index}
            style={[
              styles.barcodeLine,
              { height: index % 2 === 0 ? 18 : 13 },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

function FaceStep({
  onCapture,
  loading,
  pulseAnim,
  biometricPercent,
}: {
  onCapture: () => void;
  loading: boolean;
  pulseAnim: Animated.Value;
  biometricPercent: number;
}) {
  return (
    <View>
      <Text style={styles.captureTitle}>Reconocimiento facial</Text>
      <Text style={styles.captureSubtitle}>
        Coloca tu rostro dentro del marco. Mantente quieto unos segundos.
      </Text>

      <View style={styles.faceBox}>
        <View style={styles.successBadge}>
          <View style={styles.successDot} />
          <Text style={styles.successBadgeText}>
            {loading ? "Comparando rasgos..." : "Listo para escanear"}
          </Text>
        </View>

        <Animated.View
          style={[
            styles.faceCircleOuter,
            {
              transform: [{ scale: loading ? pulseAnim : 1 }],
            },
          ]}
        >
          <View style={styles.faceCircleInner}>
            <Ionicons name="scan-outline" size={52} color="#27D889" />
          </View>
        </Animated.View>

        <View style={styles.faceIconCenter}>
          <Ionicons name="happy-outline" size={38} color="#27D889" />
        </View>
      </View>

      <View style={styles.biometricProgressCard}>
        <View style={styles.progressTextRow}>
          <Text style={styles.progressLabel}>Progreso biométrico</Text>
          <Text style={styles.progressPercent}>{biometricPercent}%</Text>
        </View>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${Math.max(biometricPercent, 1)}%` },
            ]}
          />
        </View>
      </View>

      <PressableScale onPress={onCapture}>
        <LinearGradient
          colors={["#6E7DFF", "#E85CA8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.faceButton}
        >
          <Ionicons
            name={loading ? "scan-outline" : "camera-outline"}
            size={21}
            color="#FFFFFF"
          />
          <Text style={styles.faceButtonText}>
            {loading ? "Verificando..." : "Escanear rostro"}
          </Text>
        </LinearGradient>
      </PressableScale>

      <Text style={styles.facePrivacyText}>
        Tu rostro se compara con la foto del documento mediante un modelo
        seguro. Nunca se almacena tu video.
      </Text>
    </View>
  );
}

function SuccessStep({ onFinish }: { onFinish: () => void }) {
  return (
    <View style={styles.successScreen}>
      <LinearGradient
        colors={["#6E7DFF", "#E85CA8"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.successMainIcon}
      >
        <Ionicons name="shield-checkmark-outline" size={50} color="#FFFFFF" />
      </LinearGradient>

      <Text style={styles.successTitle}>Identidad verificada</Text>
      <Text style={styles.successSubtitle}>
        Tu cuenta ahora cuenta con verificación oficial. Ya puedes usar Kdate
        con mayor seguridad y confianza.
      </Text>

      <View style={styles.successInfoCard}>
        <View style={styles.successInfoRow}>
          <LinearGradient
            colors={["#6E7DFF", "#E85CA8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.successMiniIcon}
          >
            <Ionicons name="id-card-outline" size={18} color="#FFFFFF" />
          </LinearGradient>

          <Text style={styles.successInfoText}>DNI validado correctamente</Text>
        </View>

        <View style={styles.successInfoRow}>
          <LinearGradient
            colors={["#6E7DFF", "#E85CA8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.successMiniIcon}
          >
            <Ionicons name="scan-outline" size={18} color="#FFFFFF" />
          </LinearGradient>

          <Text style={styles.successInfoText}>
            Rostro compatible con documento
          </Text>
        </View>

        <View style={styles.successInfoRow}>
          <LinearGradient
            colors={["#6E7DFF", "#E85CA8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.successMiniIcon}
          >
            <Ionicons
              name="shield-checkmark-outline"
              size={18}
              color="#FFFFFF"
            />
          </LinearGradient>

          <Text style={styles.successInfoText}>Perfil marcado como verificado</Text>
        </View>
      </View>

      <PressableScale onPress={onFinish} style={styles.successButtonWrapper}>
        <LinearGradient
          colors={["#6E7DFF", "#E85CA8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.successButton}
        >
          <Ionicons name="person-outline" size={20} color="#FFFFFF" />
          <Text style={styles.mainButtonText}>Volver al perfil</Text>
        </LinearGradient>
      </PressableScale>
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
    flexGrow: 1,
    paddingHorizontal: 20,
  },
  header: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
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
    fontSize: 14,
    fontWeight: "900",
  },
  headerPlaceholder: {
    width: 42,
    height: 42,
  },
  stepWrapper: {
    height: 44,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  stepCircleActive: {
    backgroundColor: "#D45FD8",
  },
  stepCircleCompleted: {
    backgroundColor: "#10B981",
  },
  stepNumber: {
    color: "#7B7694",
    fontSize: 11,
    fontWeight: "900",
  },
  stepNumberActive: {
    color: "#FFFFFF",
  },
  stepLine: {
    flex: 1,
    height: 3,
    marginHorizontal: 7,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.85)",
  },
  stepLineActive: {
    backgroundColor: "#E85CA8",
  },
  stepLineCompleted: {
    backgroundColor: "#10B981",
  },
  heroIcon: {
    width: 74,
    height: 74,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  title: {
    color: "#17123B",
    fontSize: 27,
    fontWeight: "900",
    lineHeight: 33,
    marginBottom: 9,
  },
  subtitle: {
    color: "#6F6D91",
    fontSize: 13.5,
    fontWeight: "600",
    lineHeight: 20,
    marginBottom: 22,
  },
  requirementsList: {
    gap: 11,
    marginBottom: 24,
  },
  requirementCard: {
    minHeight: 66,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    paddingHorizontal: 13,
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
  requirementIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#F4E8FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  requirementTitle: {
    color: "#17123B",
    fontSize: 13.5,
    fontWeight: "900",
  },
  requirementSubtitle: {
    color: "#6F6D91",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  requirementStep: {
    color: "#6F6D91",
    fontSize: 9.5,
    fontWeight: "900",
  },
  privacyText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    lineHeight: 17,
    marginBottom: 82,
  },
  mainButton: {
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#E85CA8",
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 5,
  },
  mainButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
  captureTitle: {
    color: "#17123B",
    fontSize: 24,
    fontWeight: "900",
    marginBottom: 6,
  },
  captureSubtitle: {
    color: "#6F6D91",
    fontSize: 13.5,
    fontWeight: "600",
    lineHeight: 20,
    marginBottom: 18,
  },
  cameraBox: {
    height: 380,
    borderRadius: 26,
    backgroundColor: "#211936",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  alignBadge: {
    position: "absolute",
    top: 16,
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.18)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    zIndex: 10,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#E85CA8",
  },
  alignBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  documentFrame: {
    width: "86%",
    height: 158,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.65)",
    justifyContent: "center",
    alignItems: "center",
  },
  fakeDocument: {
    width: "92%",
    height: 132,
    borderRadius: 14,
    justifyContent: "center",
  },
  cornerTopLeft: {
    position: "absolute",
    top: -1,
    left: -1,
    width: 28,
    height: 28,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: "#D45FD8",
    borderTopLeftRadius: 16,
  },
  cornerTopRight: {
    position: "absolute",
    top: -1,
    right: -1,
    width: 28,
    height: 28,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderColor: "#D45FD8",
    borderTopRightRadius: 16,
  },
  cornerBottomLeft: {
    position: "absolute",
    bottom: -1,
    left: -1,
    width: 28,
    height: 28,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderColor: "#D45FD8",
    borderBottomLeftRadius: 16,
  },
  cornerBottomRight: {
    position: "absolute",
    bottom: -1,
    right: -1,
    width: 28,
    height: 28,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderColor: "#D45FD8",
    borderBottomRightRadius: 16,
  },
  documentContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
  },
  documentPhoto: {
    width: 86,
    height: 96,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.32)",
    marginRight: 18,
  },
  documentLines: {
    gap: 8,
  },
  documentLine: {
    height: 7,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.55)",
  },
  backDocumentContent: {
    paddingHorizontal: 18,
    gap: 8,
  },
  barcode: {
    height: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    marginTop: 6,
  },
  barcodeLine: {
    width: 8,
    backgroundColor: "rgba(255,255,255,0.45)",
  },
  cameraLabel: {
    position: "absolute",
    left: 14,
    bottom: 16,
    color: "#FFFFFF",
    fontSize: 9.5,
    fontWeight: "900",
  },
  cameraQuality: {
    position: "absolute",
    right: 14,
    bottom: 16,
    color: "#FFFFFF",
    fontSize: 9.5,
    fontWeight: "900",
  },
  helperText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 12,
  },
  captureButtonWrapper: {
    alignItems: "center",
  },
  captureOuter: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: "rgba(168,85,247,0.28)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  captureButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 4,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  captureButtonText: {
    color: "#6F6D91",
    fontSize: 11.5,
    fontWeight: "800",
  },
  faceBox: {
    height: 288,
    borderRadius: 30,
    backgroundColor: "#211936",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  successBadge: {
    position: "absolute",
    top: 16,
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.18)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    zIndex: 10,
  },
  successDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#10B981",
  },
  successBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  faceCircleOuter: {
    width: 176,
    height: 176,
    borderRadius: 88,
    borderWidth: 6,
    borderColor: "#27D889",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#27D889",
    shadowOpacity: 0.55,
    shadowRadius: 18,
  },
  faceCircleInner: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#27D889",
    alignItems: "center",
    justifyContent: "center",
  },
  faceIconCenter: {
    position: "absolute",
  },
  biometricProgressCard: {
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    padding: 14,
    marginBottom: 18,
  },
  progressTextRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 9,
  },
  progressLabel: {
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "900",
  },
  progressPercent: {
    color: "#C25CE7",
    fontSize: 12,
    fontWeight: "900",
  },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "#F4E8FF",
    overflow: "hidden",
  },
  progressFill: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "#E85CA8",
  },
  faceButton: {
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    marginBottom: 84,
  },
  faceButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  facePrivacyText: {
    color: "#6F6D91",
    fontSize: 10.5,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 16,
  },
  successScreen: {
    alignItems: "center",
    paddingTop: 42,
  },
  successMainIcon: {
    width: 96,
    height: 96,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
  },
  successTitle: {
    color: "#17123B",
    fontSize: 27,
    fontWeight: "900",
    marginBottom: 8,
    textAlign: "center",
  },
  successSubtitle: {
    color: "#6F6D91",
    fontSize: 13.5,
    fontWeight: "600",
    lineHeight: 20,
    textAlign: "center",
    marginBottom: 22,
  },
  successInfoCard: {
    width: "100%",
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.86)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    padding: 16,
    gap: 14,
    marginBottom: 34,
  },
  successInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  successInfoText: {
    color: "#17123B",
    fontSize: 13,
    fontWeight: "800",
  },
  successMiniIcon: {
  width: 34,
  height: 34,
  borderRadius: 13,
  alignItems: "center",
  justifyContent: "center",
},
successButtonWrapper: {
  width: "100%",
},
successButton: {
  width: "100%",
  height: 58,
  borderRadius: 29,
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "row",
  gap: 8,
  shadowColor: "#E85CA8",
  shadowOpacity: 0.2,
  shadowRadius: 14,
  shadowOffset: {
    width: 0,
    height: 8,
  },
  elevation: 5,
},
});