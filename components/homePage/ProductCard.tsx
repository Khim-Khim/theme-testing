import { ProductProp } from "@/service/types/productType";
import React from "react";
import { Image, Text, View } from "react-native";
type Props = {
  item: ProductProp;
};
export default function ProductCard({ item }: Props) {
  console.log("Product", item);
  return (
    <View className="bg-white w-[150] md:w-1/3 lg:w-1/4 rounded-xl p-4 mb-2 shadow-md">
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
