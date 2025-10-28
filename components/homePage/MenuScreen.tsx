import "react-native-reanimated";

import CartSummary from "@/components/homePage/CartSummary";
import Header from "@/components/homePage/Header";
import SearchBar from "@/components/homePage/SearchBar";
import SideDrawer from "@/components/homePage/SideDrawer";

import { useProducts } from "@/queries/useQueryProduct";
import React, { useState } from "react";
import { FlatList, Text, View } from "react-native";
import ProductCard from "./ProductCard";
import { green } from "react-native-reanimated/lib/typescript/Colors";
//

export default function MenuScreen() {
  const { products, loading, error } = useProducts();
  const [openDrawer, setOpenDrawer] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = React.useMemo(
    () =>
      selectedCategory
        ? products.filter((p) => p.category.name === selectedCategory)
        : products,
    [selectedCategory]
  );

  if (loading) return <Text>Loading products...</Text>;
  if (error) return <Text>{error}</Text>;

  // if (!Array.isArray(products)) {
  //   console.log("Products is not an array:", products);
  //   return <Text>No products found.</Text>;
  // }

  return (
    <>
      <View className="flex-1 bg-gray-50 ">
        {/*  Header Section */}
        <View className="px-4 pt-4 pb-2">{/* <Header /> */}</View>

        {/*  Main Layout: Sidebar + Products + Cart */}
        <View className="flex-1 flex-row">
          {/* Product Grid */}
          <View className="flex-1 w-[65%]  m-0 ">
            {/* Search  n Category */}
            <View className="flex-1 ">
              <View className="">
                <Header onMenuPress={() => setOpenDrawer(true)} />
              </View>
              <View className="mx-[45] mt-3">
                <Text className="text-lg font-medium">
                  {selectedCategory ? selectedCategory : "All items"}
                </Text>
              </View>
              <View className=" mx-[45] py-0 font-bold   ">
                <SearchBar />
              </View>
              <View className="flex-1   rounded-xl mx-[45] ">
                <FlatList
                  data={filteredProducts}
                  keyExtractor={(item) => item.id.toString()}
                  numColumns={4}
                  columnWrapperStyle={{
                    justifyContent: "center",
                    gap: 5,
                    // padding:5,
                  
                  }}
                  renderItem={({ item }) => <ProductCard item={item} />}
                  contentContainerStyle={{
                    paddingVertical: 8,
                    // paddingBottom: 10,
                  }}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            </View>
          </View>

          {/* Right Sidebar (Cart) → smaller width */}
          <View className="w-64 bg-white border-l border-gray-200 shadow-sm">
            <CartSummary />
          </View>
        </View>
        <SideDrawer
          open={openDrawer}
          onClose={() => setOpenDrawer(false)}
          onSelectCategory={(category) => setSelectedCategory(category)}
        />
      </View>
    </>
  );
}
