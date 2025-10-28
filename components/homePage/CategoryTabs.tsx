// import { ScrollView, Text, TouchableOpacity } from "react-native";

// const categories = [
//   "All Items",
//   "Breakfast",
//   "Soup",
//   "Pasta",
//   "Main Courses",
//   "Burgers",

// ];

// export default function CategoryTabs() {
//   return (
//     <ScrollView
//       horizontal
//       showsHorizontalScrollIndicator={false}
//       className="flex-row space-x-10 py-2 mx-[56]"
//     >
//       {categories.map((cat, i) => (
//         <TouchableOpacity
//           key={i}
//           className="bg-green-100 space-x-8 px-4 py-2 rounded-xl border border-[#006B22]"
//         >
//           <Text className="text-green-700 ">{cat}</Text>
//         </TouchableOpacity>
//       ))}
//     </ScrollView>
//   );
// }



// import { ScrollView, Text, TouchableOpacity, View } from "react-native";

// const categories = [
//   "All Items",
//   "Breakfast",
//   "Soup",
//   "Pasta",
//   "Main Courses",
//   "Burgers",
// ];

// export default function CategoryTabs() {
//   return (
//     <ScrollView
//       horizontal
//       showsHorizontalScrollIndicator={false}
//       className="py-2 mx-[56]"
//     >
//       <View className="flex-row space-x-4">
//         {categories.map((cat, i) => (
//           <TouchableOpacity
//             key={i}
//             className="bg-green-100 px-4 py-2 rounded-xl border border-[#006B22]"
//           >
//             <Text className="text-green-700">{cat}</Text>
//           </TouchableOpacity>
//         ))}
//       </View>
//     </ScrollView>
//   );
// }




import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const categories = [
  "All Items",
  "Breakfast",
  "Soup",
  "Pasta",
  "Main Courses",
  "Burgers",
];

export default function CategoryTabs() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="py-2 px-4"
    >
      <View className="flex-row space-x-3">
        {categories.map((cat, i) => (
          <TouchableOpacity
            key={i}
            className="bg-green-100 px-5 h-10 rounded-xl border border-[#006B22] items-center justify-center"
          >
            <Text className="text-green-700 text-sm font-medium">{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}


