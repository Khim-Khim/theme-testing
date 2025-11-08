import { ProductProp } from "@/service/types/productType";
import { Image } from "expo-image";
import React from "react";
import { Text, View } from "react-native";
type Props = {
  item: ProductProp;
};
export default function ProductCard({ item }: Props) {
  console.log("Product", item);
  return (
    <View className=" bg-white w-[23%] rounded-xl p-4 mb-2 border border-gray-600">
      <Image
        source={{ uri: item.image }}
        className="h-40 mb-2 rounded"
        resizeMode="contain"
      />
      <Text className="text-lg font-bold mb-1">{item.name}</Text>
      <Text className="text-gray-500 text-sm">{item.description}</Text>
      <Text className="text-blue-600 font-semibold">${item.price}</Text>
    </View>
  );
}
