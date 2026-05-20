import { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Modal,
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
import { Calendar, DateData } from "react-native-calendars";
import { useBooking } from "@/context/BookingContext";

const quickTimes = [
  "12:00",
  "14:00",
  "16:00",
  "18:00",
  "19:30",
  "20:00",
  "21:00",
  "22:00",
];

const customHours = [
  "08",
  "09",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
  "21",
  "22",
  "23",
];

const customMinutes = ["00", "15", "30", "45"];

const weekDaysShort = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

const monthNames = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

function pad(num: number) {
  return num.toString().padStart(2, "0");
}

function toDateKey(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}`;
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function addDays(baseDate: Date, days: number) {
  const newDate = new Date(baseDate);
  newDate.setDate(baseDate.getDate() + days);
  return newDate;
}

function getRelativeDayLabel(date: Date) {
  const today = new Date();
  const tomorrow = addDays(today, 1);

  if (isSameDay(date, today)) return "Hoy";
  if (isSameDay(date, tomorrow)) return "Mañana";

  return `${weekDaysShort[date.getDay()]} ${date.getDate()}`;
}

function formatSummary(date: Date, time: string) {
  return `${getRelativeDayLabel(date)} · ${time}`;
}

function getUpcomingDays() {
  const today = new Date();

  return Array.from({ length: 7 }, (_, index) => {
    const date = addDays(today, index);

    return {
      key: toDateKey(date),
      label: getRelativeDayLabel(date),
      date,
    };
  });
}

function splitTime(time: string) {
  const [hour = "20", minute = "00"] = time.split(":");

  return {
    hour,
    minute,
  };
}

export default function DateTimeScreen() {
  const insets = useSafeAreaInsets();
  
  const { booking, setDateTime } = useBooking();

  const initialSelectedTime =
    booking.dateTime?.split("·")[1]?.trim() || "20:00";

  const initialTimeParts = splitTime(initialSelectedTime);

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(initialSelectedTime);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [tempHour, setTempHour] = useState(initialTimeParts.hour);
  const [tempMinute, setTempMinute] = useState(initialTimeParts.minute);

  const days = useMemo(() => getUpcomingDays(), []);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(28)).current;
  const modalScale = useRef(new Animated.Value(0.96)).current;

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
    ]).start();
  }, [fadeAnim, translateAnim]);

  function handleDayPress(day: { date: Date }) {
    setSelectedDate(day.date);
  }

  function onCalendarDayPress(day: DateData) {
    const [year, month, dayNum] = day.dateString.split("-").map(Number);
    const realDate = new Date(year, month - 1, dayNum);
    setSelectedDate(realDate);
  }

  function openCustomTimePicker() {
    const current = splitTime(selectedTime);
    setTempHour(current.hour);
    setTempMinute(current.minute);
    setShowTimePicker(true);

    modalScale.setValue(0.96);

    Animated.spring(modalScale, {
      toValue: 1,
      friction: 6,
      tension: 80,
      useNativeDriver: true,
    }).start();
  }

  function confirmCustomTime() {
    setSelectedTime(`${tempHour}:${tempMinute}`);
    setShowTimePicker(false);
  }

  function handleConfirm() {
    setDateTime(formatSummary(selectedDate, selectedTime));
    router.back();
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
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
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

              <Text style={styles.topTitle}>Fecha y hora</Text>

              <View style={styles.topPlaceholder} />
            </View>

            <Text style={styles.title}>¿Cuándo será tu cita?</Text>

            <Text style={styles.sectionLabel}>DÍA</Text>

            <View style={styles.dayRow}>
              {days.map((item) => {
                const active = isSameDay(item.date, selectedDate);

                return (
                  <PressableScale
                    key={item.key}
                    onPress={() => handleDayPress(item)}
                  >
                    <LinearGradient
                      colors={
                        active
                          ? ["#6E7DFF", "#E26AB2"]
                          : ["#FFFFFF", "#FFFFFF"]
                      }
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={[
                        styles.dayChip,
                        !active && styles.dayChipInactive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayChipText,
                          !active && styles.dayChipTextInactive,
                        ]}
                      >
                        {item.label}
                      </Text>
                    </LinearGradient>
                  </PressableScale>
                );
              })}
            </View>

            <PressableScale onPress={() => setShowCalendar((prev) => !prev)}>
              <View style={styles.calendarToggle}>
                <Ionicons name="calendar-outline" size={18} color="#7C3AED" />

                <Text style={styles.calendarToggleText}>
                  {showCalendar ? "Ocultar calendario" : "Abrir calendario"}
                </Text>

                <Ionicons
                  name={showCalendar ? "chevron-up" : "chevron-down"}
                  size={18}
                  color="#7C3AED"
                />
              </View>
            </PressableScale>

            {showCalendar ? (
              <View style={styles.calendarCard}>
                <Calendar
                  current={toDateKey(selectedDate)}
                  minDate={toDateKey(new Date())}
                  onDayPress={onCalendarDayPress}
                  markedDates={{
                    [toDateKey(selectedDate)]: {
                      selected: true,
                      selectedColor: "#C25CE7",
                      selectedTextColor: "#FFFFFF",
                    },
                  }}
                  theme={{
                    backgroundColor: "#FFFFFF",
                    calendarBackground: "#FFFFFF",
                    textSectionTitleColor: "#7B7694",
                    selectedDayBackgroundColor: "#C25CE7",
                    selectedDayTextColor: "#FFFFFF",
                    todayTextColor: "#6E7DFF",
                    dayTextColor: "#17123B",
                    textDisabledColor: "#D1CFE0",
                    monthTextColor: "#17123B",
                    arrowColor: "#7C3AED",
                    textMonthFontWeight: "800",
                    textDayFontWeight: "600",
                    textDayHeaderFontWeight: "700",
                    textMonthFontSize: 16,
                    textDayFontSize: 14,
                    textDayHeaderFontSize: 12,
                  }}
                  renderHeader={(date) => {
                    const month = monthNames[date.getMonth()];

                    return (
                      <Text style={styles.calendarHeaderText}>
                        {month.charAt(0).toUpperCase() + month.slice(1)}{" "}
                        {date.getFullYear()}
                      </Text>
                    );
                  }}
                />
              </View>
            ) : null}

            <Text style={[styles.sectionLabel, { marginTop: 18 }]}>HORA</Text>

            <View style={styles.timeGrid}>
              {quickTimes.map((time) => {
                const active = selectedTime === time;

                return (
                  <PressableScale
                    key={time}
                    onPress={() => setSelectedTime(time)}
                    style={styles.timeItem}
                  >
                    <LinearGradient
                      colors={
                        active
                          ? ["#6E7DFF", "#E26AB2"]
                          : ["#FFFFFF", "#FFFFFF"]
                      }
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={[
                        styles.timeChip,
                        !active && styles.timeChipInactive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.timeChipText,
                          !active && styles.timeChipTextInactive,
                        ]}
                      >
                        {time}
                      </Text>
                    </LinearGradient>
                  </PressableScale>
                );
              })}
            </View>

            <PressableScale onPress={openCustomTimePicker}>
              <View style={styles.customTimeButton}>
                <Ionicons name="time-outline" size={18} color="#E26AB2" />
                <Text style={styles.customTimeText}>Escoger otra hora</Text>
              </View>
            </PressableScale>

            <View style={styles.bottomSpacer} />

            <View style={styles.selectionCard}>
              <Text style={styles.selectionLabel}>Tu selección</Text>
              <Text style={styles.selectionValue}>
                {formatSummary(selectedDate, selectedTime)}
              </Text>
            </View>

            <GradientButton title="Confirmar" onPress={handleConfirm} />
          </Animated.View>
        </ScrollView>
      </LinearGradient>

      <Modal transparent animationType="fade" visible={showTimePicker}>
        <View style={styles.modalOverlay}>
          <Animated.View
            style={[
              styles.modalCard,
              {
                transform: [{ scale: modalScale }],
              },
            ]}
          >
            <Text style={styles.modalTitle}>Selecciona una hora</Text>

            <View style={styles.timePreviewCard}>
              <Ionicons name="time-outline" size={22} color="#C25CE7" />
              <Text style={styles.timePreviewText}>
                {tempHour}:{tempMinute}
              </Text>
            </View>

            <Text style={styles.modalSectionLabel}>HORA</Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.modalChipsRow}
            >
              {customHours.map((hour) => {
                const active = tempHour === hour;

                return (
                  <PressableScale
                    key={hour}
                    onPress={() => setTempHour(hour)}
                  >
                    <LinearGradient
                      colors={
                        active
                          ? ["#6E7DFF", "#E26AB2"]
                          : ["#F6F3FB", "#F6F3FB"]
                      }
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={[
                        styles.modalTimeChip,
                        !active && styles.modalTimeChipInactive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.modalTimeChipText,
                          !active && styles.modalTimeChipTextInactive,
                        ]}
                      >
                        {hour}
                      </Text>
                    </LinearGradient>
                  </PressableScale>
                );
              })}
            </ScrollView>

            <Text style={styles.modalSectionLabel}>MINUTOS</Text>

            <View style={styles.minuteGrid}>
              {customMinutes.map((minute) => {
                const active = tempMinute === minute;

                return (
                  <PressableScale
                    key={minute}
                    onPress={() => setTempMinute(minute)}
                    style={styles.minuteItem}
                  >
                    <LinearGradient
                      colors={
                        active
                          ? ["#6E7DFF", "#E26AB2"]
                          : ["#F6F3FB", "#F6F3FB"]
                      }
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={[
                        styles.minuteChip,
                        !active && styles.minuteChipInactive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.minuteChipText,
                          !active && styles.minuteChipTextInactive,
                        ]}
                      >
                        {minute}
                      </Text>
                    </LinearGradient>
                  </PressableScale>
                );
              })}
            </View>

            <View style={styles.modalButtonsRow}>
              <PressableScale
                onPress={() => setShowTimePicker(false)}
                style={{ flex: 1 }}
              >
                <View style={styles.modalSecondaryButton}>
                  <Text style={styles.modalSecondaryButtonText}>Cerrar</Text>
                </View>
              </PressableScale>

              <PressableScale onPress={confirmCustomTime} style={{ flex: 1 }}>
                <LinearGradient
                  colors={["#5E73F2", "#E85CA8"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.modalPrimaryButton}
                >
                  <Text style={styles.modalPrimaryButtonText}>Aceptar</Text>
                </LinearGradient>
              </PressableScale>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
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
    paddingTop: 14,
    paddingBottom: 30,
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
  title: {
    fontSize: 25,
    lineHeight: 31,
    color: "#17123B",
    fontWeight: "900",
    marginBottom: 18,
  },
  sectionLabel: {
    color: "#7B7694",
    fontSize: 12,
    fontWeight: "900",
    marginBottom: 10,
    letterSpacing: 0.4,
  },
  dayRow: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },
  dayChip: {
    height: 40,
    borderRadius: 20,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  dayChipInactive: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
  },
  dayChipText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  dayChipTextInactive: {
    color: "#17123B",
  },
  calendarToggle: {
    marginTop: 12,
    minHeight: 46,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
  },
  calendarToggleText: {
    flex: 1,
    marginLeft: 10,
    color: "#17123B",
    fontSize: 14,
    fontWeight: "700",
  },
  calendarCard: {
    marginTop: 12,
    borderRadius: 22,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    padding: 8,
  },
  calendarHeaderText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#17123B",
    paddingVertical: 6,
  },
  timeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 10,
  },
  timeItem: {
    width: "23.5%",
  },
  timeChip: {
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
  },
  timeChipInactive: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
  },
  timeChipText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  timeChipTextInactive: {
    color: "#17123B",
  },
  customTimeButton: {
    marginTop: 12,
    height: 46,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  customTimeText: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "700",
  },
  bottomSpacer: {
    height: 24,
  },
  selectionCard: {
    minHeight: 64,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
    paddingHorizontal: 14,
    justifyContent: "center",
    marginBottom: 14,
  },
  selectionLabel: {
    color: "#8B86A2",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 4,
  },
  selectionValue: {
    color: "#17123B",
    fontSize: 18,
    fontWeight: "900",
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
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(25,18,59,0.26)",
    justifyContent: "center",
    paddingHorizontal: 22,
  },
  modalCard: {
    borderRadius: 26,
    backgroundColor: "#FFFFFF",
    padding: 18,
    shadowColor: "#17123B",
    shadowOpacity: 0.18,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 8,
  },
  modalTitle: {
    textAlign: "center",
    color: "#17123B",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 14,
  },
  timePreviewCard: {
    height: 58,
    borderRadius: 20,
    backgroundColor: "#F8F3FF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginBottom: 16,
  },
  timePreviewText: {
    color: "#17123B",
    fontSize: 28,
    fontWeight: "900",
  },
  modalSectionLabel: {
    color: "#7B7694",
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0.4,
    marginBottom: 10,
  },
  modalChipsRow: {
    gap: 8,
    paddingRight: 8,
    marginBottom: 16,
  },
  modalTimeChip: {
    height: 42,
    minWidth: 54,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 14,
  },
  modalTimeChipInactive: {
    borderWidth: 1,
    borderColor: "#ECE7F5",
  },
  modalTimeChipText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
  modalTimeChipTextInactive: {
    color: "#17123B",
  },
  minuteGrid: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 18,
  },
  minuteItem: {
    flex: 1,
  },
  minuteChip: {
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  minuteChipInactive: {
    borderWidth: 1,
    borderColor: "#ECE7F5",
  },
  minuteChipText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
  minuteChipTextInactive: {
    color: "#17123B",
  },
  modalButtonsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 2,
  },
  modalSecondaryButton: {
    height: 46,
    borderRadius: 18,
    backgroundColor: "#F3F0FA",
    alignItems: "center",
    justifyContent: "center",
  },
  modalSecondaryButtonText: {
    color: "#17123B",
    fontSize: 14,
    fontWeight: "800",
  },
  modalPrimaryButton: {
    height: 46,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  modalPrimaryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
});