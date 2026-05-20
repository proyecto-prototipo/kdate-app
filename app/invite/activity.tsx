import { useEffect, useRef, useState } from "react";
import {
  Animated,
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
import { useBooking } from "@/context/BookingContext";


const activityOptions = [
  {
    id: "dinner",
    title: "Cena",
    price: "S/ 250",
    priceNumber: 250,
    emoji: "🍷",
    colors: ["#FDE7F3", "#EEF1FF"] as const,
  },
  {
    id: "coffee",
    title: "Café",
    price: "S/ 80",
    priceNumber: 80,
    emoji: "☕",
    colors: ["#F5ECFF", "#FFF1F7"] as const,
  },
  {
    id: "walk",
    title: "Caminata",
    price: "S/ 60",
    priceNumber: 60,
    emoji: "🏙️",
    colors: ["#EEF1FF", "#F8E7FF"] as const,
  },
  {
    id: "event",
    title: "Evento",
    price: "S/ 350",
    priceNumber: 350,
    emoji: "🎭",
    colors: ["#FCE7F3", "#F5ECFF"] as const,
  },
  {
    id: "cinema",
    title: "Cine",
    price: "S/ 120",
    priceNumber: 120,
    emoji: "🎬",
    colors: ["#EEF1FF", "#FFF1F7"] as const,
  },
  {
    id: "drinks",
    title: "Drinks",
    price: "S/ 180",
    priceNumber: 180,
    emoji: "🍸",
    colors: ["#FDE7F3", "#F5ECFF"] as const,
  },
  {
    id: "concert",
    title: "Concierto",
    price: "S/ 300",
    priceNumber: 300,
    emoji: "🎶",
    colors: ["#F5ECFF", "#EEF1FF"] as const,
  },
  {
    id: "dance",
    title: "Baile",
    price: "S/ 220",
    priceNumber: 220,
    emoji: "💃",
    colors: ["#FFF1F7", "#FCE7F3"] as const,
  },
];

export default function ActivityScreen() {
  const insets = useSafeAreaInsets();

  const { booking, setActivity } = useBooking();

  const [selectedActivity, setSelectedActivity] = useState<string | null>(
    booking.activity?.id ?? null
  );

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(26)).current;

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
    ]).start();
  }, [fadeAnim, translateAnim]);

  function handleSelect(activity: (typeof activityOptions)[number]) {
    setSelectedActivity(activity.id);

    setActivity({
      id: activity.id,
      title: activity.title,
      price: activity.priceNumber,
    });

    setTimeout(() => {
      router.back();
    }, 260);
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
        locations={[0, 0.48, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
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

            <Text style={styles.topTitle}>Actividad</Text>

            <View style={styles.topPlaceholder} />
          </View>

          <Text style={styles.title}>¿Qué quieres hacer?</Text>

          <View style={styles.grid}>
            {activityOptions.map((activity, index) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                index={index}
                active={selectedActivity === activity.id}
                onPress={() => handleSelect(activity)}
              />
            ))}
          </View>
        </Animated.View>
      </LinearGradient>
    </SafeAreaView>
  );
}

function ActivityCard({
  activity,
  index,
  active,
  onPress,
}: {
  activity: {
    id: string;
    title: string;
    price: string;
    priceNumber: number;
    emoji: string;
    colors: readonly [string, string];
  };
  index: number;
  active: boolean;
  onPress: () => void;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(24)).current;
  const scale = useRef(new Animated.Value(0.94)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 380,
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
    }, index * 70);

    return () => clearTimeout(timer);
  }, [index, opacity, translateY, scale]);

  return (
    <Animated.View
      style={[
        styles.cardWrapper,
        {
          opacity,
          transform: [{ translateY }, { scale }],
        },
      ]}
    >
      <PressableScale onPress={onPress}>
        <View style={[styles.activityCard, active && styles.activityCardActive]}>
          <LinearGradient
            colors={activity.colors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.emojiBubble}
          >
            <Text style={styles.emoji}>{activity.emoji}</Text>
          </LinearGradient>

          <Text style={styles.activityTitle}>{activity.title}</Text>
          <Text style={styles.activityPrice}>Sugerido {activity.price}</Text>

          {active ? (
            <View style={styles.selectedMark}>
              <Ionicons name="checkmark" size={14} color="#FFFFFF" />
            </View>
          ) : null}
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
    backgroundColor: "#F7F2FA",
  },
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 24,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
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
  title: {
    fontSize: 25,
    lineHeight: 31,
    color: "#17123B",
    fontWeight: "900",
    marginBottom: 18,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  cardWrapper: {
    width: "48%",
  },
  activityCard: {
    height: 108,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.92)",
    padding: 16,
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    shadowColor: "#A855F7",
    shadowOpacity: 0.05,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 2,
  },
  activityCardActive: {
    borderColor: "#C25CE7",
    shadowColor: "#C25CE7",
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 5,
  },
  emojiBubble: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  emoji: {
    fontSize: 22,
  },
  activityTitle: {
    color: "#17123B",
    fontSize: 16,
    fontWeight: "900",
    marginBottom: 2,
  },
  activityPrice: {
    color: "#7B7694",
    fontSize: 12,
    fontWeight: "600",
  },
  selectedMark: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#C25CE7",
    alignItems: "center",
    justifyContent: "center",
  },
});