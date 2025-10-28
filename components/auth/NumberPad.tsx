// import { View, Text, Pressable } from "react-native";

// type Props = {
//   onPress: (val: string) => void;
//   onDelete: () => void;
// };

// const keys = ["1","2","3","4","5","6","7","8","9","0"];

// export const NumberPad = ({ onPress, onDelete }: Props) => {
//   return (
//     <View className="flex-wrap flex-row justify-center">
//       {keys.map((key) => (
//         <Pressable
//           key={key}
//           onPress={() => onPress(key)}
//           className="m-2 h-14 w-14 rounded-full bg-white justify-center items-center shadow"
//         >
//           <Text className="text-lg font-semibold text-black">{key}</Text>
//         </Pressable>
//       ))}
//       {/* Delete button */}
//       <Pressable
//         onPress={onDelete}
//         className="m-2 h-14 w-14 rounded-full bg-green-600 justify-center items-center"
//       >
//         <Text className="text-white font-bold">⌫</Text>
//       </Pressable>
//     </View>
//   );
// };
