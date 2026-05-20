import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  StatusBar,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useBooking } from "@/context/BookingContext";

const suggestedLocations = [
  "Astrid & Gastón, San Isidro",
  "Parque Kennedy, Miraflores",
  "Larcomar, Miraflores",
  "Country Club Lima Hotel",
  "Ayahuasca Bar, Barranco",
  "Central Restaurante, Barranco",
];

export default function LocationScreen() {
  const insets = useSafeAreaInsets();
  
  const { booking, setLocation } = useBooking();

  const [selectedLocation, setSelectedLocation] = useState(
    booking.location !== "Elegir lugar"
      ? booking.location
      : "Astrid & Gastón, San Isidro"
  );

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(28)).current;
  const mapScale = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    Animated.sequence([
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
      ]),
      Animated.spring(mapScale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim, mapScale]);

  function handleConfirmLocation() {
    setLocation(selectedLocation);

    setTimeout(() => {
      router.back();
    }, 180);
  }

  return (
  <SafeAreaView style={styles.safeArea} edges={["left", "right", "bottom"]}>
    <StatusBar
      barStyle="dark-content"
      translucent
      backgroundColor="transparent"
    />

    <LinearGradient
      colors={["#EEF1FF", "#F9F4FF", "#F8CFE1"]}
      locations={[0, 0.48, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + 14,
            paddingBottom: insets.bottom + 24,
          },
        ]}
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
          <View style={styles.topBar}>
            <PressableScale onPress={() => router.back()}>
              <View style={styles.backButton}>
                <Ionicons name="chevron-back" size={24} color="#17123B" />
              </View>
            </PressableScale>

            <Text style={styles.topTitle}>Ubicación</Text>

            <View style={styles.topPlaceholder} />
          </View>

          <Animated.View style={{ transform: [{ scale: mapScale }] }}>
            <View style={styles.mapCard}>
              <View style={styles.mapGlowOne} />
              <View style={styles.mapGlowTwo} />

              <View style={styles.mapLineOne} />
              <View style={styles.mapLineTwo} />

              <View style={styles.mapPin}>
                <Ionicons name="location" size={18} color="#C25CE7" />
              </View>

              <View style={styles.currentLocationPill}>
                <View style={styles.currentIconCircle}>
                  <Ionicons name="location-outline" size={15} color="#C25CE7" />
                </View>

                <Text style={styles.currentLocationText}>
                  Lima, Perú · Buscando lugares cerca
                </Text>
              </View>
            </View>
          </Animated.View>

          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={20} color="#7B7694" />
            <TextInput
              placeholder="Buscar dirección o lugar"
              placeholderTextColor="#7B7694"
              style={styles.searchInput}
            />
          </View>

          <Text style={styles.sectionLabel}>SUGERIDOS</Text>

          <View style={styles.list}>
            {suggestedLocations.map((location, index) => (
              <LocationOption
                key={location}
                location={location}
                index={index}
                active={selectedLocation === location}
                onPress={() => setSelectedLocation(location)}
              />
            ))}
          </View>

          <GradientButton
            title="Confirmar ubicación"
            onPress={handleConfirmLocation}
          />
        </Animated.View>
      </ScrollView>
    </LinearGradient>
  </SafeAreaView>
);
}

function LocationOption({
  location,
  index,
  active,
  onPress,
}: {
  location: string;
  index: number;
  active: boolean;
  onPress: () => void;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(18)).current;
  const scale = useRef(new Animated.Value(0.97)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 320,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          friction: 7,
          tension: 70,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }),
      ]).start();
    }, index * 65);

    return () => clearTimeout(timer);
  }, [index, opacity, translateY, scale]);

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY }, { scale }],
      }}
    >
      <PressableScale onPress={onPress}>
        <View style={[styles.locationCard, active && styles.locationCardActive]}>
          <View style={[styles.locationIcon, active && styles.locationIconActive]}>
            <Ionicons
              name="location-outline"
              size={18}
              color={active ? "#FFFFFF" : "#17123B"}
            />
          </View>

          <Text style={styles.locationText}>{location}</Text>

          {active ? (
            <View style={styles.selectedMark}>
              <Ionicons name="checkmark" size={13} color="#FFFFFF" />
            </View>
          ) : null}
        </View>
      </PressableScale>
    </Animated.View>
  );
}

function GradientButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  function pressIn() {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 28,
      bounciness: 4,
    }).start();
  }

  function pressOut() {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 28,
      bounciness: 6,
    }).start();
  }

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut}>
        <LinearGradient
          colors={["#5E73F2", "#E85CA8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.confirmButton}
        >
          <Text style={styles.confirmButtonText}>{title}</Text>
        </LinearGradient>
      </Pressable>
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
      toValue: 0.98,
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
  scrollContent: {
  flexGrow: 1,
  },
  container: {
    width: "100%",
    paddingHorizontal: 18,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.72)",
    alignItems: "center",
    justifyContent: "center",
  },
  topTitle: {
    fontSize: 17,
    color: "#17123B",
    fontWeight: "900",
  },
  topPlaceholder: {
    width: 42,
    height: 42,
  },
  mapCard: {
    height: 178,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "rgba(230,225,255,0.8)",
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.75)",
  },
  mapGlowOne: {
    position: "absolute",
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: "rgba(118, 136, 255, 0.22)",
    left: -70,
    top: -40,
  },
  mapGlowTwo: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "rgba(232, 92, 168, 0.18)",
    right: -70,
    bottom: -100,
  },
  mapLineOne: {
    position: "absolute",
    width: 380,
    height: 3,
    backgroundColor: "#7D91FF",
    opacity: 0.75,
    top: 86,
    left: -32,
    transform: [{ rotate: "-7deg" }],
    borderRadius: 99,
  },
  mapLineTwo: {
    position: "absolute",
    width: 380,
    height: 2,
    backgroundColor: "#F38ABF",
    opacity: 0.65,
    top: 118,
    left: -42,
    transform: [{ rotate: "-6deg" }],
    borderRadius: 99,
  },
  mapPin: {
    position: "absolute",
    top: 78,
    left: "49%",
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.75)",
    alignItems: "center",
    justifyContent: "center",
  },
  currentLocationPill: {
    position: "absolute",
    left: 14,
    right: 14,
    bottom: 14,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.84)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  currentIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#F6E8FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  currentLocationText: {
    color: "#17123B",
    fontSize: 12.5,
    fontWeight: "700",
  },
  searchBox: {
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: "#17123B",
    fontWeight: "500",
  },
  sectionLabel: {
    color: "#7B7694",
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0.4,
    marginBottom: 8,
  },
  list: {
    gap: 10,
    marginBottom: 16,
  },
  locationCard: {
    minHeight: 54,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  locationCardActive: {
    borderColor: "#C25CE7",
    shadowColor: "#C25CE7",
    shadowOpacity: 0.16,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 4,
  },
  locationIcon: {
    width: 32,
    height: 32,
    borderRadius: 13,
    backgroundColor: "#F6E8FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  locationIconActive: {
    backgroundColor: "#C25CE7",
  },
  locationText: {
    flex: 1,
    color: "#17123B",
    fontSize: 14,
    fontWeight: "600",
  },
  selectedMark: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#C25CE7",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  confirmButton: {
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#D946EF",
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 5,
  },
  confirmButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },
});