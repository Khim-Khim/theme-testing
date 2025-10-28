import { Ionicons } from "@expo/vector-icons";
import React, { useEffect } from "react";
import {
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

interface SideDrawerProps {
  open: boolean;
  onClose: () => void;
  onSelectCategory: (category: string | null) => void;
}

export default function SideDrawer({
  open,
  onClose,
  onSelectCategory,
}: SideDrawerProps) {
  const translateX = useSharedValue(-280);

  useEffect(() => {
    translateX.value = withTiming(open ? 0 : -280, { duration: 250 });
  }, [open]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  if (!open) return null; // don't render when closed

  return (
    <View className="absolute inset-0 z-50">
      {/* Overlay (click to close) */}
      <TouchableWithoutFeedback onPress={onClose}>
        <View className="absolute inset-0 bg-black/40" />
      </TouchableWithoutFeedback>

      {/* Drawer */}
      <Animated.View
        style={animatedStyle}
        className="absolute left-0 top-0 h-full w-60 bg-[#ffffff] shadow-2xl"
      >
        <View className=" bg-[#D5DCD0]  w-60 h-screen p-4 ">
          {/* Header */}
          <View className="flex-row items-center mt-6 mb-28">
            {/* <Ionicons name="fast-food-outline" size={28} color="#3E4A3C" /> */}
            <Text className="ml-3 text-lg font-semibold text-[#3E4A3C]">
              Senosco
            </Text>
          </View>

          {/* Menu items */}
          <View className="justify-center">
            <View className="gap-5 px-2 ">
              {[
                { name: "Combo", icon: "restaurant-outline" },
                { name: "Fried Chicken", icon: "flame-outline" },
                { name: "Burgers", icon: "fast-food-outline" },
                { name: "Soup", icon: "cafe-outline" },
                { name: "Pizza", icon: "pizza-outline" },
              ].map((item) => (
                // <TouchableOpacity
                //   key={item.name}
                //   className="flex-row items-center gap-3 space-x-3"
                //   onPress={onClose}
                // >
                //   <Ionicons name={item.icon as any} size={20} color="#1A1A1A" />
                //   <Text className="text-base text-[#1A1A1A]">{item.name}</Text>
                // </TouchableOpacity>

                <TouchableOpacity
                  key={item.name}
                  className="flex-row items-center gap-3 space-x-3"
                  onPress={() => {
                    onSelectCategory(item.name === "All" ? null : item.name);
                    onClose();
                  }}
                >
                  <Ionicons name={item.icon as any} size={20} color="#1A1A1A" />
                  <Text className="text-base text-[#1A1A1A]">{item.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}
