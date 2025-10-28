import { UserRoundPlus } from "lucide-react-native";

import { Text, TouchableOpacity, View } from "react-native";

export default function CartSummary() {
  return (
    <View className="absolute right-0 top-0 bottom-0 w-[100%] bg-[#BBECB7] p-4 ">
      <View className="flex-row items-center gap-14 justify-center py-4">
        <Text className="font-medium text-xs">Order summary</Text>
        <View className="bg-[#FFFFFF] px-4 py-1 rounded-3xl items-center">
          <Text className="text-center "> 0 item </Text>
        </View>
      </View>
      <TouchableOpacity className="bg-white rounded-3xl py-2 mb-4 items-center justify-center">
        <View className="items-center justify-center gap-3 flex-row">
          {/* <CirclePlus size={20} color="#888"/> */}
          <UserRoundPlus size={20} color="#888" />
          <Text className="text-center text-[#888]">New Customer</Text>
        </View>
      </TouchableOpacity>
      <View className="justify-center items-center ">
        <Text className="text-gray-600 justify-center items-center">
          No items in cart
        </Text>
        <Text className="text-gray-600 justify-center items-center text-center">
          Add item from the menu
        </Text>
      </View>
    </View>
  );
}
