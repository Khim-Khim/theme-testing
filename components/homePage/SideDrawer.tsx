import { ProductContext } from "@/queries/useQueryProduct";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Settings,
  ShoppingBag,
  Tag,
  User,
  X,
} from "lucide-react-native";
import React, { useContext, useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

interface DrawerMenuProps {
  visible: boolean;
  onClose: () => void;
  onCategorySelect: (categoryId: string) => void;
}

const DRAWER_WIDTH = 280;

const mainMenuItems = [
  { id: "home", title: "Home", icon: Home, color: "#6366F1" },
  {
    id: "order",
    title: "Order & Menu",
    icon: ShoppingBag,
    color: "#EC4899",
    hasSubmenu: true,
  },
  { id: "profile", title: "Profile", icon: User, color: "#10B981" },
  { id: "settings", title: "Settings", icon: Settings, color: "#F59E0B" },
];

export default function DrawerMenu({
  visible,
  onClose,
  onCategorySelect,
}: DrawerMenuProps) {
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const overlayAnim = useRef(new Animated.Value(0)).current;
  const [showCategories, setShowCategories] = useState(false);
  const { data, isLoading } = useContext(ProductContext);
  const [menuCategories, setMenuCategories] = useState<
    { id: number; name: string }[]
  >([]);

  //  Extract unique categories safely
  useEffect(() => {
    if (data && Array.isArray(data)) {
      const uniqueCats =
        data
          .filter((p) => p.category && p.category.name)
          .map((p) => ({
            id: p.category.id,
            name: p.category.name,
          }))
          .filter((c, i, arr) => arr.findIndex((cc) => cc.id === c.id) === i) ||
        [];

      setMenuCategories(uniqueCats);
    }
  }, [data]);

  //  Drawer open/close animations
  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 80,
          friction: 12,
        }),
        Animated.timing(overlayAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -DRAWER_WIDTH,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(overlayAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
      setShowCategories(false);
    }
  }, [visible]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.modalContainer}>
        {/* Overlay */}
        <TouchableWithoutFeedback onPress={onClose}>
          <Animated.View
            style={[
              StyleSheet.absoluteFillObject,
              {
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                opacity: overlayAnim,
              },
            ]}
          />
        </TouchableWithoutFeedback>

        {/* Drawer */}
        <Animated.View
          style={[
            styles.drawer,
            {
              width: DRAWER_WIDTH,
              transform: [{ translateX: slideAnim }],
            },
          ]}
        >
          {/* Header */}
          <View
            style={[
              styles.header,
              { paddingTop: Platform.OS === "ios" ? 60 : 40 },
            ]}
          >
            {showCategories && (
              <TouchableOpacity
                onPress={() => setShowCategories(false)}
                style={styles.backButton}
              >
                <ChevronLeft size={24} color="#3E4A3C" />
              </TouchableOpacity>
            )}
            <Text style={styles.headerTitle}>
              {showCategories ? "Category" : "Menu"}
            </Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X size={24} color="#3E4A3C" />
            </TouchableOpacity>
          </View>

          {/* List */}
          <ScrollView
            style={styles.menuList}
            showsVerticalScrollIndicator={false}
          >
            {!showCategories
              ? mainMenuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={styles.menuItem}
                      onPress={() => {
                        if (item.hasSubmenu) setShowCategories(true);
                        else onClose();
                      }}
                      activeOpacity={0.7}
                    >
                      <View style={styles.menuItemContent}>
                        <View
                          style={[
                            styles.iconContainer,
                            { backgroundColor: item.color },
                          ]}
                        >
                          <Icon size={20} color="#FFFFFF" strokeWidth={2} />
                        </View>
                        <Text style={styles.menuItemText}>{item.title}</Text>
                        {item.hasSubmenu && (
                          <ChevronRight size={20} color="#9CA3AF" />
                        )}
                      </View>
                    </TouchableOpacity>
                  );
                })
              : menuCategories.map((cat) => (
                  <TouchableOpacity
                    key={cat.id}
                    style={styles.menuItem}
                    onPress={() => {
                      onCategorySelect(cat.id.toString());
                      onClose();
                    }}
                    activeOpacity={0.7}
                  >
                    <View style={styles.menuItemContent}>
                      <View
                        style={[
                          styles.iconContainer,
                          { backgroundColor: "#3B82F6" },
                        ]}
                      >
                        <Tag size={20} color="#fff" />
                      </View>
                      <Text style={styles.menuItemText}>{cat.name}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    flexDirection: "row",
  },
  drawer: {
    height: "100%",
    backgroundColor: "#FFFFFF",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 2, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
      },
      android: {
        elevation: 16,
      },
    }),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#3E4A3C",
  },
  closeButton: { padding: 4 },
  backButton: { padding: 4, marginRight: 8 },
  menuList: { paddingTop: 8 },
  menuItem: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  menuItemContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    flex: 1,
  },
});
