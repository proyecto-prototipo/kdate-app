import { useEffect, useRef } from "react";
import {
  Animated,
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const profile = {
  name: "Valentina",
  age: 26,
  price: "S/ 80",
  location: "Lima · Miraflores · 1.2 km",
  rating: "4.9",
  reviews: "142 reseñas",
  bio: "Amante del arte, los museos y las charlas profundas con un buen café.",
  image:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&q=90",
  interests: ["Arte", "Café", "Cine", "Viajes"],
};

export default function CompanionDetailScreen() {
  const insets = useSafeAreaInsets();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(28)).current;
  const cardScale = useRef(new Animated.Value(0.96)).current;
  const bottomTranslate = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.sequence([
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
  }, [fadeAnim, translateAnim, cardScale, bottomTranslate]);

  function handleReserve() {
    router.push("/invite/payment");
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      <View style={styles.screen}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: translateAnim }],
            }}
          >
            <ImageBackground
              source={{ uri: profile.image }}
              style={styles.heroImage}
              imageStyle={styles.heroImageStyle}
            >
              <LinearGradient
                colors={[
                  "rgba(0,0,0,0.16)",
                  "rgba(255,255,255,0.10)",
                  "rgba(255,255,255,0.92)",
                ]}
                locations={[0, 0.55, 1]}
                style={styles.heroOverlay}
              >
                <View style={styles.topActions}>
                  <PressableScale onPress={() => router.back()}>
                    <View style={styles.circleButton}>
                      <Ionicons
                        name="chevron-back"
                        size={24}
                        color="#17123B"
                      />
                    </View>
                  </PressableScale>

                  <PressableScale onPress={() => {}}>
                    <View style={styles.circleButton}>
                      <Ionicons
                        name="heart-outline"
                        size={23}
                        color="#17123B"
                      />
                    </View>
                  </PressableScale>
                </View>
              </LinearGradient>
            </ImageBackground>

            <Animated.View style={{ transform: [{ scale: cardScale }] }}>
              <View style={styles.profileFloatingCard}>
                <View style={styles.profileHeaderRow}>
                  <View style={{ flex: 1 }}>
                    <View style={styles.nameRow}>
                      <Text style={styles.profileName}>
                        {profile.name}, {profile.age}
                      </Text>

                      <View style={styles.verifiedBadge}>
                        <Ionicons
                          name="shield-checkmark-outline"
                          size={11}
                          color="#FFFFFF"
                        />
                        <Text style={styles.verifiedText}>Verificado</Text>
                      </View>
                    </View>

                    <Text style={styles.locationText}>
                      <Ionicons
                        name="location-outline"
                        size={12}
                        color="#7B7694"
                      />{" "}
                      {profile.location}
                    </Text>
                  </View>

                  <View style={styles.priceBlock}>
                    <Text style={styles.priceText}>{profile.price}</Text>
                    <Text style={styles.priceSubtext}>por hora</Text>
                  </View>
                </View>

                <View style={styles.statsRow}>
                  <StatCard
                    icon="star"
                    iconColor="#F59E0B"
                    title={profile.rating}
                    subtitle={profile.reviews}
                  />
                  <StatCard
                    icon="shield-checkmark-outline"
                    iconColor="#5E73F2"
                    title="ID"
                    subtitle="Verificada"
                  />
                  <StatCard
                    icon="ellipse"
                    iconColor="#10B981"
                    title="Online"
                    subtitle="Estado"
                  />
                </View>
              </View>
            </Animated.View>

            <View style={styles.content}>
              <Section title={`Sobre ${profile.name}`}>
                <Text style={styles.bodyText}>{profile.bio}</Text>
              </Section>

              <Section title="Intereses">
                <View style={styles.chipRow}>
                  {profile.interests.map((interest) => (
                    <View key={interest} style={styles.chip}>
                      <Text style={styles.chipText}>{interest}</Text>
                    </View>
                  ))}
                </View>
              </Section>

              <Section title="Galería">
                <View style={styles.galleryGrid}>
                  {Array.from({ length: 6 }).map((_, index) => (
                    <LinearGradient
                      key={index}
                      colors={["#E7E4FF", "#F8CFE1"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.galleryItem}
                    />
                  ))}
                </View>
              </Section>

              <Section title="Reseñas recientes">
                <View style={styles.reviewCard}>
                  <Text style={styles.reviewStars}>★★★★★</Text>
                  <Text style={styles.reviewText}>
                    "Increíble compañía, muy elegante y conversadora. ¡Repetiría
                    sin duda!"
                  </Text>
                  <Text style={styles.reviewAuthor}>— Daniel R. · hace 3 días</Text>
                </View>
              </Section>
            </View>
          </Animated.View>
        </ScrollView>

        <Animated.View
          style={[
            styles.bottomAction,
            {
              transform: [{ translateY: bottomTranslate }],
            },
          ]}
        >
          <PressableScale onPress={() => {}} style={styles.chatButtonWrapper}>
            <View style={styles.chatButton}>
              <Ionicons name="chatbubble-outline" size={22} color="#17123B" />
            </View>
          </PressableScale>

          <PressableScale onPress={handleReserve} style={styles.reserveWrapper}>
            <LinearGradient
              colors={["#6E7DFF", "#E85CA8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.reserveButton}
            >
              <Text style={styles.reserveButtonText}>
                Reservar con {profile.name}
              </Text>
            </LinearGradient>
          </PressableScale>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function StatCard({
  icon,
  iconColor,
  title,
  subtitle,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  title: string;
  subtitle: string;
}) {
  return (
    <View style={styles.statCard}>
      <Ionicons name={icon} size={16} color={iconColor} />
      <Text style={styles.statTitle}>{title}</Text>
      <Text style={styles.statSubtitle}>{subtitle}</Text>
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
    backgroundColor: "#FFFFFF",
  },
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    paddingBottom: 112,
  },
  heroImage: {
    height: 374,
  },
  heroImageStyle: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  heroOverlay: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 16,
    justifyContent: "space-between",
  },
  topActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  circleButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.88)",
    alignItems: "center",
    justifyContent: "center",
  },
  profileFloatingCard: {
    marginHorizontal: 22,
    marginTop: -56,
    borderRadius: 28,
    backgroundColor: "#FFFFFF",
    padding: 18,
    shadowColor: "#A855F7",
    shadowOpacity: 0.12,
    shadowRadius: 24,
    shadowOffset: {
      width: 0,
      height: 14,
    },
    elevation: 7,
  },
  profileHeaderRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6,
  },
  profileName: {
    color: "#17123B",
    fontSize: 23,
    lineHeight: 28,
    fontWeight: "900",
  },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 4,
    backgroundColor: "#C25CE7",
    borderRadius: 999,
  },
  verifiedText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "900",
  },
  locationText: {
    color: "#7B7694",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 6,
  },
  priceBlock: {
    alignItems: "flex-end",
    marginLeft: 8,
  },
  priceText: {
    color: "#C25CE7",
    fontSize: 25,
    fontWeight: "900",
  },
  priceSubtext: {
    color: "#6F6D91",
    fontSize: 10,
    fontWeight: "800",
  },
  statsRow: {
    flexDirection: "row",
    gap: 8,
  },
  statCard: {
    flex: 1,
    minHeight: 64,
    borderRadius: 18,
    backgroundColor: "#FAF7FC",
    alignItems: "center",
    justifyContent: "center",
  },
  statTitle: {
    color: "#17123B",
    fontSize: 13,
    fontWeight: "900",
    marginTop: 3,
  },
  statSubtitle: {
    color: "#7B7694",
    fontSize: 9,
    fontWeight: "600",
    marginTop: 2,
  },
  content: {
    paddingHorizontal: 28,
    paddingTop: 22,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
    marginBottom: 10,
  },
  bodyText: {
    color: "#6F6D91",
    fontSize: 14,
    lineHeight: 22,
    fontWeight: "500",
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#F5EAF8",
    alignItems: "center",
    justifyContent: "center",
  },
  chipText: {
    color: "#17123B",
    fontSize: 12,
    fontWeight: "800",
  },
  galleryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 8,
  },
  galleryItem: {
    width: "31.5%",
    height: 96,
    borderRadius: 18,
  },
  reviewCard: {
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderWidth: 1,
    borderColor: "#F1EDF7",
    shadowColor: "#A855F7",
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 2,
  },
  reviewStars: {
    color: "#F59E0B",
    fontSize: 14,
    letterSpacing: 1,
    marginBottom: 8,
  },
  reviewText: {
    color: "#4C4868",
    fontSize: 13.5,
    lineHeight: 20,
    fontWeight: "500",
  },
  reviewAuthor: {
    color: "#7B7694",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 8,
  },
  bottomAction: {
    position: "absolute",
    left: 18,
    right: 18,
    bottom: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  chatButtonWrapper: {
    width: 54,
  },
  chatButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "#F0EBF8",
    alignItems: "center",
    justifyContent: "center",
  },
  reserveWrapper: {
    flex: 1,
  },
  reserveButton: {
    height: 54,
    borderRadius: 27,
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
  reserveButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
});