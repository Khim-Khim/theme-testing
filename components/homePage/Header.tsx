


import { CircleUserRound, Menu } from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface HeaderProps {
  onMenuPress: () => void;
}

export default function Header({ onMenuPress }: HeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
          <Menu size={26} color="#3E4A3C" strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.title}>Menu & Order</Text>
      </View>

      <TouchableOpacity style={styles.managerButton}>
        <CircleUserRound size={20} color="#3E4A3C" strokeWidth={2} />
        <Text style={styles.managerText}>Manager</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    width: "80%",
    
    
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  menuButton: {
    padding: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#3E4A3C",
  },
  managerButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#D6E8CE",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    gap: 8,
  },
  managerText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3E4A3C",
  },
});
