import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  ImageBackground,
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

const favoriteProfiles = [
  {
    id: "1",
    name: "Valentina",
    age: 26,
    location: "Lima · Miraflores",
    rating: 4.9,
    price: "S/ 80/h",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&q=90",
    tags: ["Cena", "Premium"],
  },
  {
    id: "2",
    name: "Camila",
    age: 24,
    location: "Lima · Barranco",
    rating: 4.8,
    price: "S/ 70/h",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=90",
    tags: ["Café", "Conversación"],
  },
  {
    id: "3",
    name: "Sofía",
    age: 28,
    location: "Lima · San Isidro",
    rating: 5.0,
    price: "S/ 110/h",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=900&q=90",
    tags: ["Evento", "Elegante"],
  },
];

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(24)).current;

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
        tension: 70,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim]);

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

              <Text style={styles.headerTitle}>Favoritos</Text>

              <View style={styles.headerPlaceholder} />
            </View>

            <View style={styles.summaryCard}>
              <View>
                <Text style={styles.summaryTitle}>Tus perfiles guardados</Text>
                <Text style={styles.summarySubtitle}>
                  {favoriteProfiles.length} acompañantes en tu lista favorita
                </Text>
              </View>

              <LinearGradient
                colors={["#6E7DFF", "#E85CA8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.summaryIcon}
              >
                <Ionicons name="heart" size={24} color="#FFFFFF" />
              </LinearGradient>
            </View>

            <View style={styles.filterRow}>
              <View style={styles.filterActive}>
                <Text style={styles.filterActiveText}>Todos</Text>
              </View>

              <View style={styles.filterPill}>
                <Text style={styles.filterText}>Cerca de ti</Text>
              </View>

              <View style={styles.filterPill}>
                <Text style={styles.filterText}>Mejor rating</Text>
              </View>
            </View>

            <View style={styles.list}>
              {favoriteProfiles.map((profile, index) => (
                <FavoriteCard key={profile.id} profile={profile} delay={index * 100} />
              ))}
            </View>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function FavoriteCard({
  profile,
  delay,
}: {
  profile: {
    id: string;
    name: string;
    age: number;
    location: string;
    rating: number;
    price: string;
    image: string;
    tags: string[];
  };
  delay: number;
}) {
  const router = useRouter();

  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(22)).current;
  const scale = useRef(new Animated.Value(0.96)).current;

  const [isFavorite, setIsFavorite] = useState(true);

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
  }, [delay, opacity, translate, scale]);

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY: translate }, { scale }],
      }}
    >
      <PressableScale
        onPress={() => router.push(`/invite/companion-detail?id=${profile.name}` as any)}
      >
        <View style={styles.favoriteCard}>
          <ImageBackground
            source={{ uri: profile.image }}
            style={styles.cardImage}
            imageStyle={styles.cardImageStyle}
          >
            <LinearGradient
              colors={["rgba(0,0,0,0.03)", "rgba(0,0,0,0.72)"]}
              style={styles.cardOverlay}
            >
              <View style={styles.cardTop}>
                <View style={styles.verifiedBadge}>
                  <Ionicons
                    name="shield-checkmark"
                    size={11}
                    color="#FFFFFF"
                  />
                  <Text style={styles.verifiedText}>Verificado</Text>
                </View>

                <Pressable
                  onPress={() => setIsFavorite(!isFavorite)}
                  style={styles.heartButton}
                >
                  <Ionicons
                    name={isFavorite ? "heart" : "heart-outline"}
                    size={21}
                    color={isFavorite ? "#E85CA8" : "#5F5B7C"}
                  />
                </Pressable>
              </View>

              <View>
                <Text style={styles.profileName}>
                  {profile.name}, {profile.age}
                </Text>
                <Text style={styles.profileLocation}>{profile.location}</Text>
              </View>
            </LinearGradient>
          </ImageBackground>

          <View style={styles.cardFooter}>
            <View>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={15} color="#F59E0B" />
                <Text style={styles.ratingText}>{profile.rating}</Text>
              </View>

              <View style={styles.tagsRow}>
                {profile.tags.map((tag) => (
                  <View key={tag} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.priceBox}>
              <Text style={styles.priceText}>{profile.price}</Text>
              <Text style={styles.priceLabel}>tarifa</Text>
            </View>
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
  headerPlaceholder: {
    width: 42,
    height: 42,
  },
  summaryCard: {
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.72)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    padding: 18,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  summaryTitle: {
    color: "#17123B",
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 4,
  },
  summarySubtitle: {
    color: "#6F6D91",
    fontSize: 12.5,
    fontWeight: "700",
  },
  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },
  filterActive: {
    height: 34,
    paddingHorizontal: 15,
    borderRadius: 17,
    backgroundColor: "#A855F7",
    alignItems: "center",
    justifyContent: "center",
  },
  filterActiveText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  filterPill: {
    height: 34,
    paddingHorizontal: 15,
    borderRadius: 17,
    backgroundColor: "rgba(255,255,255,0.72)",
    alignItems: "center",
    justifyContent: "center",
  },
  filterText: {
    color: "#6F6D91",
    fontSize: 12,
    fontWeight: "800",
  },
  list: {
    gap: 14,
  },
  favoriteCard: {
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.98)",
    overflow: "hidden",
    shadowColor: "#C56BE7",
    shadowOpacity: 0.1,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 9,
    },
    elevation: 4,
  },
  cardImage: {
    height: 190,
  },
  cardImageStyle: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  cardOverlay: {
    flex: 1,
    padding: 14,
    justifyContent: "space-between",
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "#6E7DFF",
  },
  verifiedText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  heartButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.9)",
    alignItems: "center",
    justifyContent: "center",
  },
  profileName: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
  },
  profileLocation: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 3,
  },
  cardFooter: {
    minHeight: 76,
    paddingHorizontal: 16,
    paddingVertical: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 8,
  },
  ratingText: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "900",
  },
  tagsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  tag: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#F4F3FF",
  },
  tagText: {
    color: "#6F6D91",
    fontSize: 10,
    fontWeight: "800",
  },
  priceBox: {
    alignItems: "flex-end",
  },
  priceText: {
    color: "#C25CE7",
    fontSize: 17,
    fontWeight: "900",
  },
  priceLabel: {
    color: "#8B86A2",
    fontSize: 10,
    fontWeight: "700",
    marginTop: 2,
  },
});