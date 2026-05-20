import React, { useEffect, useRef } from "react";
import {
  Animated,
  Image,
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

const ratingDistribution = [
  { label: "5★", value: 70, color: "#D85CB6" },
  { label: "4★", value: 22, color: "#B865E8" },
  { label: "3★", value: 5, color: "#9A77F7" },
  { label: "2★", value: 2, color: "#C98CFF" },
  { label: "1★", value: 1, color: "#E3A6FF" },
];

const reviews = [
  {
    id: "1",
    name: "Daniel R.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=90",
    rating: 5,
    time: "hace 2 d",
    comment: "Excelente conversación y muy puntual. La recomiendo totalmente.",
  },
  {
    id: "2",
    name: "Luis G.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=90",
    rating: 5,
    time: "hace 1 sem",
    comment: "Profesional y carismática. Perfecta para eventos sociales.",
  },
  {
    id: "3",
    name: "Mateo L.",
    avatar:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&q=90",
    rating: 4,
    time: "hace 2 sem",
    comment: "Muy amable, repetiría sin dudarlo.",
  },
];

export default function CompanionReputationScreen() {
  const insets = useSafeAreaInsets();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(26)).current;
  const heroScale = useRef(new Animated.Value(0.96)).current;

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
      Animated.spring(heroScale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim, heroScale]);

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
            paddingTop: insets.top + 12,
            paddingBottom: insets.bottom + 36,
            paddingHorizontal: 18,
          }}
        >
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: translateAnim }],
            }}
          >
            {/* HEADER */}
            <View style={styles.header}>
              <PressableScale onPress={() => router.back()}>
                <View style={styles.backButton}>
                  <Ionicons name="chevron-back" size={24} color="#17123B" />
                </View>
              </PressableScale>

              <Text style={styles.headerTitle}>Reputación</Text>

              <View style={styles.headerPlaceholder} />
            </View>

            {/* HERO */}
            <Animated.View style={{ transform: [{ scale: heroScale }] }}>
              <LinearGradient
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.heroCard}
              >
                <View style={styles.heroTop}>
                  <View style={styles.heroIconWrap}>
                    <Ionicons
                      name="diamond-outline"
                      size={28}
                      color="#FFFFFF"
                    />
                  </View>

                  <View style={styles.heroTextBlock}>
                    <Text style={styles.heroLabel}>NIVEL ACTUAL</Text>
                    <Text style={styles.heroTitle}>Premium</Text>
                    <Text style={styles.heroSubtitle}>
                      Top 8% de acompañantes en Lima
                    </Text>
                  </View>
                </View>

                <View style={styles.heroStatsRow}>
                  <View style={styles.heroStatPill}>
                    <Text style={styles.heroStatLabel}>RATING</Text>
                    <Text style={styles.heroStatValue}>4.9★</Text>
                  </View>

                  <View style={styles.heroStatPill}>
                    <Text style={styles.heroStatLabel}>CITAS</Text>
                    <Text style={styles.heroStatValue}>142</Text>
                  </View>

                  <View style={styles.heroStatPill}>
                    <Text style={styles.heroStatLabel}>ACEPTACIÓN</Text>
                    <Text style={styles.heroStatValue}>92%</Text>
                  </View>
                </View>
              </LinearGradient>
            </Animated.View>

            {/* TAGS */}
            <View style={styles.badgesRow}>
              <View style={[styles.badgeCard, styles.badgeGreen]}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={18}
                  color="#10B981"
                />
                <Text style={[styles.badgeText, { color: "#10B981" }]}>
                  Verificada
                </Text>
              </View>

              <View style={[styles.badgeCard, styles.badgeBlue]}>
                <Ionicons
                  name="trending-up-outline"
                  size={18}
                  color="#5B6EF6"
                />
                <Text style={[styles.badgeText, { color: "#5B6EF6" }]}>
                  Top mes
                </Text>
              </View>

              <View style={[styles.badgeCard, styles.badgeOrange]}>
                <Ionicons name="alarm-outline" size={18} color="#F59E0B" />
                <Text style={[styles.badgeText, { color: "#F59E0B" }]}>
                  Puntual
                </Text>
              </View>
            </View>

            {/* DISTRIBUCION */}
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>
                Distribución de calificaciones
              </Text>

              <View style={styles.distributionList}>
                {ratingDistribution.map((item, index) => (
                  <RatingBarRow
                    key={item.label}
                    label={item.label}
                    value={item.value}
                    color={item.color}
                    delay={index * 120}
                  />
                ))}
              </View>
            </View>

            {/* REVIEWS */}
            <View style={styles.reviewsHeader}>
              <Text style={styles.reviewsHeaderText}>RESEÑAS RECIENTES</Text>
            </View>

            <View style={styles.reviewsList}>
              {reviews.map((review, index) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  delay={index * 110}
                />
              ))}
            </View>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function RatingBarRow({
  label,
  value,
  color,
  delay,
}: {
  label: string;
  value: number;
  color: string;
  delay: number;
}) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.timing(progress, {
        toValue: value,
        duration: 700,
        useNativeDriver: false,
      }).start();
    }, delay);

    return () => clearTimeout(timer);
  }, [progress, value, delay]);

  const widthInterpolate = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={styles.barRow}>
      <Text style={styles.barLabel}>{label}</Text>

      <View style={styles.barTrack}>
        <Animated.View
          style={[
            styles.barFill,
            {
              width: widthInterpolate,
              backgroundColor: color,
            },
          ]}
        />
      </View>

      <Text style={styles.barValue}>{value}%</Text>
    </View>
  );
}

function ReviewCard({
  review,
  delay,
}: {
  review: {
    id: string;
    name: string;
    avatar: string;
    rating: number;
    time: string;
    comment: string;
  };
  delay: number;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(20)).current;
  const scale = useRef(new Animated.Value(0.97)).current;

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
  }, [opacity, translate, scale, delay]);

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY: translate }, { scale }],
      }}
    >
      <View style={styles.reviewCard}>
        <View style={styles.reviewHeader}>
          <Image source={{ uri: review.avatar }} style={styles.reviewAvatar} />

          <View style={{ flex: 1 }}>
            <Text style={styles.reviewName}>{review.name}</Text>

            <View style={styles.reviewMetaRow}>
              <View style={styles.reviewStars}>
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Ionicons key={index} name="star" size={12} color="#F59E0B" />
                ))}
              </View>

              <Text style={styles.reviewTime}>· {review.time}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.reviewComment}>“{review.comment}”</Text>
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
  headerPlaceholder: {
    width: 42,
    height: 42,
  },

  heroCard: {
    borderRadius: 30,
    padding: 18,
    marginBottom: 14,
    shadowColor: "#D946EF",
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 6,
  },
  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  heroIconWrap: {
    width: 58,
    height: 58,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.16)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  heroTextBlock: {
    flex: 1,
  },
  heroLabel: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
    marginTop: 4,
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 3,
  },

  heroStatsRow: {
    flexDirection: "row",
    gap: 10,
  },
  heroStatPill: {
    flex: 1,
    minHeight: 52,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.14)",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
  },
  heroStatLabel: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 9,
    fontWeight: "900",
  },
  heroStatValue: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "900",
    marginTop: 3,
  },

  badgesRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  badgeCard: {
    flex: 1,
    minHeight: 62,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  badgeGreen: {
    backgroundColor: "#DFF7EE",
  },
  badgeBlue: {
    backgroundColor: "#F0EEFF",
  },
  badgeOrange: {
    backgroundColor: "#FFEAD8",
  },
  badgeText: {
    fontSize: 11.5,
    fontWeight: "900",
    marginTop: 4,
  },

  sectionCard: {
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.97)",
    padding: 16,
    marginBottom: 18,
  },
  sectionTitle: {
    color: "#17123B",
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 14,
  },
  distributionList: {
    gap: 12,
  },
  barRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  barLabel: {
    width: 28,
    color: "#17123B",
    fontSize: 13,
    fontWeight: "900",
  },
  barTrack: {
    flex: 1,
    height: 7,
    borderRadius: 999,
    backgroundColor: "#EAE4F3",
    overflow: "hidden",
    marginHorizontal: 10,
  },
  barFill: {
    height: "100%",
    borderRadius: 999,
  },
  barValue: {
    width: 34,
    textAlign: "right",
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "800",
  },

  reviewsHeader: {
    marginBottom: 10,
  },
  reviewsHeaderText: {
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "900",
  },
  reviewsList: {
    gap: 14,
  },
  reviewCard: {
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    padding: 16,
    shadowColor: "#C56BE7",
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 3,
  },
  reviewHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  reviewAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    marginRight: 12,
  },
  reviewName: {
    color: "#17123B",
    fontSize: 15,
    fontWeight: "900",
  },
  reviewMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  reviewStars: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  reviewTime: {
    color: "#8B86A2",
    fontSize: 11,
    fontWeight: "700",
    marginLeft: 4,
  },
  reviewComment: {
    color: "#5F5B7C",
    fontSize: 14,
    lineHeight: 22,
    fontWeight: "500",
  },
});
