// app/(tabs)/_layout.tsx
import { useThemeCustom } from "@/contexts/theme-context";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  //  this works because we're already inside ThemeProviderCustom
  const { theme } = useThemeCustom();

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: theme === "dark" ? "#000" : "#fff",
        },
        headerTintColor: theme === "dark" ? "#fff" : "#000",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Home", headerShown: false }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: "Settings", headerShown: false }}
      />
    </Tabs>
  );
}

//===========================testing with drawer ===================



// // import { AuthContext } from "@/context/AuthContext";
// import {
//   createDrawerNavigator,
//   DrawerContentScrollView,
//   DrawerItemList,
// } from "@react-navigation/drawer";
// import React from "react";

// // import cart from "@/app/(tabs)/cart";
// // import categories from "@/app/(tabs)/categories";
// // import RegionalSuppliesScreen from "@/app/(tabs)/index";
// // import profile from "@/app/(tabs)/profile";

// import { Ionicons } from "@expo/vector-icons";

// import { Text, View } from "react-native";
// import HomeScreen from ".";
// import menuandOder from "./menuandOder";
// import tableService from "./tableService";
// export default function TabLayout() {
//   const Drawer = createDrawerNavigator();

//   function CustomDrawerContent(props: any) {
//     return (
//       <DrawerContentScrollView
//         {...props}
//         style={{
//           flex: 1,
//           // backgroundColor: "#fff",
//         }} // full screen background
//         contentContainerStyle={{
//           flex: 1,
//           // backgroundColor: "#fff",
//           // paddingHorizontal: 0,
//         }}
//       >
//         <View className="p-2  bg-[#BBECB7] mb-5">
//           <View className=" items-center justify-center ">
//             <Text className="text-2xl text-white font-bold">Senosco</Text>
//           </View>
//         </View>

//         {/* Drawer Items */}
//         <View className="flex-1 ">
//           <DrawerItemList {...props} />
//         </View>
//       </DrawerContentScrollView>
//     );
//   }
//   return (
//     <Drawer.Navigator
//       drawerContent={(props) => <CustomDrawerContent {...props} />}
//       screenOptions={{
//         // drawerActiveTintColor: "#2563EB",
//         drawerInactiveTintColor: "gray",
//         drawerLabelStyle: { fontSize: 16, fontWeight: "600", marginBottom: 5 },
//       }}
//     >
//       <Drawer.Screen
//         name="index"
//         component={HomeScreen}
//         options={{
//           title: "Menu & Order",
//           drawerIcon: ({ color, size }) => (
//             <Ionicons name="home-outline" size={size} color={color} />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="menuandOder"
//         component={menuandOder}
//         options={{
//           title: "Menu & Order",
//           drawerIcon: ({ color, size }) => (
//             <Ionicons name="list-outline" size={size} color={color} />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="tableService"
//         component={tableService}
//         options={{
//           title: "Table Service",
//           drawerIcon: ({ color, size }) => (
//             <Ionicons name="cart-outline" size={size} color={color} />
//           ),
//         }}
//       />
  
//       {/* <Drawer.Screen
//         name="profile"
//         component={profile}
//         options={{
//           title: "Profile",
//           drawerIcon: ({ color, size }) => (
//             <Ionicons name="person-outline" size={size} color={color} />
//           ),
//         }}
//       /> */}

//     </Drawer.Navigator>
//   );
// }
