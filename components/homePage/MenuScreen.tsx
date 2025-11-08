import React, { useContext, useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import "react-native-reanimated";

import CartSummary from "@/components/homePage/CartSummary";
import SearchBar from "@/components/homePage/SearchBar";
import { ProductContext } from "@/queries/useQueryProduct";
import Header from "./Header";
import ProductCard from "./ProductCard";
import DrawerMenu from "./SideDrawer";

export default function MenuScreen() {
  const { data, isLoading } = useContext(ProductContext);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>();

  // Filter products based on selected category
  const filteredProducts = useMemo(() => {
    if (!data) return [];
    return selectedCategory
      ? data.filter((p) => p.category_id.toString() === selectedCategory) // adjust if using category_id
      : data;
  }, [data, selectedCategory]);

  if (isLoading)
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#000" />
        <Text className="mt-2 text-gray-600">Loading products...</Text>
      </View>
    );

  if (!data)
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-gray-600">Failed to load products.</Text>
      </View>
    );

  return (
    <View className="flex-1 bg-gray-50">
      {/*  Main Layout: Sidebar + Products + Cart */}
      <View className="flex-1 flex-row">
        {/* Product Grid */}
        <View className="flex-1 w-[68%] m-0">
          {/* Search & Category */}
          <View className="flex-1 justify-center">
            <View className="items-center">
              <Header onMenuPress={() => setDrawerVisible(true)} />
            </View>

            <View className="mx-[12%]">
              <Text className="text-lg font-medium">
                {selectedCategory
                  ? filteredProducts.find(
                      (i) => i.category_id.toString() === selectedCategory
                    )?.category.name || "Unknown category"
                  : "All items"}
              </Text>
            </View>

            <View className="items-center">
              <SearchBar />
            </View>

            <View className="flex-1 items-center justify-center p-2">
              <FlatList
                data={filteredProducts}
                keyExtractor={(item) => item.id.toString()}
                numColumns={4}
                columnWrapperStyle={{
                  justifyContent: "center",
                  gap: 10,
                }}
                renderItem={({ item }) => <ProductCard item={item} />}
                contentContainerStyle={{
                  paddingVertical: 8,
                }}
                showsVerticalScrollIndicator={false}
              />
            </View>
          </View>
        </View>

        {/* Right Sidebar (Cart) */}
        <View className="w-[25%] bg-white border-l border-gray-200 shadow-sm">
          <CartSummary />
        </View>
      </View>

      {/* Drawer Menu */}
      <DrawerMenu
        visible={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        onCategorySelect={(categoryId: string) => {
          setSelectedCategory(categoryId);
          console.log(`Filtering by category: ${categoryId}`);
        }}
      />
    </View>
  );
}
