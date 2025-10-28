// import { CircleUserRound, Menu } from "lucide-react-native";
// import { Text, TouchableOpacity, View } from "react-native";

// export default function Header() {
//   return (
//     <View className="flex-row items-center justify-between bg-white p-4 shadow">
//       <View className="flex-row gap-3 items-center">
//         <Menu />
//         <Text className="text-lg font-bold">Menu & Order</Text>
//       </View>

//       <View className="flex-row space-x-3">
//         {/* <TouchableOpacity className="bg-gray-200 px-3 py-1 rounded-lg">
//           <Text>Hide Menu</Text>
//         </TouchableOpacity> */}
//         <TouchableOpacity className="bg-[#D6E8CE] px-4 py-2 rounded-lg">
//           <View className="flex-row gap-3 items-center">
//             <CircleUserRound size={20} color={"#3E4A3C"}/>
//             <Text>Manager</Text>
//           </View>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }



// components/homePage/Header.tsx
import { CircleUserRound, Menu } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

interface HeaderProps {
  onMenuPress?: () => void;
}

export default function Header({ onMenuPress }: HeaderProps) {
  return (
    <View className="flex-row items-center justify-between bg-white p-4 shadow">
      {/* Left Section */}
      <View className="flex-row gap-3 items-center">
        <TouchableOpacity onPress={onMenuPress}>
          <Menu size={26} color="#3E4A3C" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-[#3E4A3C]">Menu & Order</Text>
      </View>

      {/* Right Section */}
      <View className="flex-row space-x-3">
        <TouchableOpacity className="bg-[#D6E8CE] px-4 py-2 rounded-lg">
          <View className="flex-row gap-3 items-center">
            <CircleUserRound size={20} color="#3E4A3C" />
            <Text className="text-[#3E4A3C]">Manager</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}
