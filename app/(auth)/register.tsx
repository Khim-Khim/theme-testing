import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { PinInput } from "@/components/auth/PinInput";
import { NumberPad } from "@/components/auth/NumberPad";

export default function PinScreen() {
  const [pin, setPin] = useState("");

  const handlePress = (val: string) => {
    if (pin.length < 4) setPin((prev) => prev + val);
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
  };

  const handleLogin = () => {
    if (pin.length === 4) {
      console.log("PIN entered:", pin);
      // TODO: navigate to main app
    }
  };

  return (
    <View className="flex-1 bg-gray-100 justify-center items-center px-6">
      <View className="bg-black rounded-xl p-6 w-[90%] items-center">
        {/* Logo placeholder */}
        <View className="bg-green-600 h-12 w-12 rounded-md mb-6 justify-center items-center">
          <Text className="text-white font-bold text-xl">S</Text>
        </View>

        <PinInput length={4} value={pin} />

        <NumberPad onPress={handlePress} onDelete={handleDelete} />

        <Pressable
          onPress={handleLogin}
          className={`mt-6 w-full py-3 rounded-full ${
            pin.length === 4 ? "bg-green-600" : "bg-gray-500"
          }`}
          disabled={pin.length !== 4}
        >
          <Text className="text-center text-white font-medium">Sign in with ID</Text>
        </Pressable>
      </View>
    </View>
  );
}
