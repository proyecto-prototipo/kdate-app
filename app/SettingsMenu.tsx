import React from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  Switch,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

type SettingsMenuProps = {
  visible: boolean;
  onClose: () => void;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  onLogout: () => void;
};

export default function SettingsMenu({
  visible,
  onClose,
  darkMode,
  setDarkMode,
  onLogout,
}: SettingsMenuProps) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <Pressable style={styles.overlay} onPress={onClose} />
      <View style={[styles.menu, darkMode && styles.menuDark]}>
        <Text style={[styles.title, darkMode && styles.titleDark]}>
          Configuración
        </Text>

        <View style={styles.row}>
          <Text style={[styles.label, darkMode && styles.labelDark]}>Modo oscuro</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>

        <Pressable style={styles.row} onPress={() => {}}>
          <Ionicons name="notifications-outline" size={20} color={darkMode ? "#FFF" : "#17123B"} />
          <Text style={[styles.label, darkMode && styles.labelDark]}>Notificaciones</Text>
        </Pressable>

        <Pressable style={styles.row} onPress={onLogout}>
          <Ionicons name="log-out-outline" size={20} color={darkMode ? "#FFF" : "#17123B"} />
          <Text style={[styles.label, darkMode && styles.labelDark]}>Cerrar sesión</Text>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  menu: {
    position: "absolute",
    top: 60,
    right: 16,
    width: 220,
    backgroundColor: "#FFF",
    borderRadius: 14,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  menuDark: {
    backgroundColor: "#1C1C1E",
  },
  title: {
    fontWeight: "900",
    fontSize: 16,
    marginBottom: 12,
    color: "#17123B",
  },
  titleDark: {
    color: "#FFF",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#17123B",
  },
  labelDark: {
    color: "#FFF",
  },
});