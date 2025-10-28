// import { View, TouchableOpacity } from "react-native";
// import { Utensils, User, ShoppingCart, FileText } from "lucide-react-native";

// export default function Sidebar() {
//   return (
//     <View className="absolute left-0 top-0 bottom-0 w-12 bg-green-100 items-center py-6 space-y-6">
//       <TouchableOpacity><Utensils color="#333" /></TouchableOpacity>
//       <TouchableOpacity><User color="#333" /></TouchableOpacity>
//       <TouchableOpacity><ShoppingCart color="#333" /></TouchableOpacity>
//       <TouchableOpacity><FileText color="#333" /></TouchableOpacity>
//     </View>
//   );
// }


import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Utensils, User, ShoppingCart, FileText } from "lucide-react-native";

const icons = [Utensils, User, ShoppingCart, FileText];

export default function Sidebar() {
  return (
    <View className="absolute left-0 top-0 bottom-0 w-[100%] bg-[#BBECB7] items-center py-6 ">
      {icons.map((Icon, index) => (
        <TouchableOpacity key={index} className="mb-6">
          <Icon color="#333" size={22} />
        </TouchableOpacity>
      ))}
    </View>
  );
}
