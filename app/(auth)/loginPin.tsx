// show 3column but ui ot sv sart

// // app/loginPin.tsx
// import { useAuth } from "@/contexts/AuthContext";
// import { Ionicons } from "@expo/vector-icons";
// import { Image } from "expo-image";
// import React, { useState } from "react";
// import {

//   KeyboardAvoidingView,
//   Platform,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";

// export default function LoginPinScreen() {
//   const { login } = useAuth();
//   const [pin, setPin] = useState("");

//   const handlePress = (num: string) => {
//     if (pin.length < 4) {
//       setPin(pin + num);
//     }
//   };

//   const handleDelete = () => {
//     setPin(pin.slice(0, -1));
//   };

//   const handleLogin = () => {
//     if (pin === "1234") {
//       login();
//     } else {
//       alert("Wrong PIN");
//       setPin("");
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       className="w-full h-full bg-[##F7FFF1] justify-center items-center "
//       behavior={Platform.OS === "ios" ? "padding" : undefined}
//     >
//       {/* Black Card */}
//       <View
//         className="bg-[#171D16]  rounded-2xl p-6 w-[360] items-center"
//       >
//         {/* Logo */}
//         <View className=" p-4 rounded-xl mb-10">
//           <Image className="w-[53] h-[53]"
//             source={require("../../assets/images/logo.png")}
//           />
//         </View>

//         {/* PIN Circles */}
//         <View className="flex-row justify-center mb-12">
//           {[0, 1, 2, 3].map((i) => (
//             <View
//               key={i}
//               className={`w-6 h-6 mx-3 rounded-full border-2 border-green-600 ${
//                 pin.length > i ? "bg-green-600" : "bg-transparent"
//               }`}
//             />
//           ))}
//         </View>

//         {/* Number Pad */}
//         <View className="w-full">
//           {/* First Row */}
//           <View className="flex-row justify-center">
//             {["1", "2", "3"].map((num) => (
//               <TouchableOpacity
//                 key={num}
//                 onPress={() => handlePress(num)}
//                 className="w-20 h-20 m-3 rounded-full bg-white items-center justify-center"
//               >
//                 <Text className="text-xl font-bold text-black">{num}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           {/* Second Row */}
//           <View className="flex-row justify-center">
//             {["4", "5", "6"].map((num) => (
//               <TouchableOpacity
//                 key={num}
//                 onPress={() => handlePress(num)}
//                 className="w-20 h-20 m-3 rounded-full bg-white items-center justify-center"
//               >
//                 <Text className="text-xl font-bold text-black">{num}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           {/* Third Row */}

//           <View className="flex-row justify-center">
//             {["7", "8", "9"].map((num) => (
//               <TouchableOpacity
//                 key={num}
//                 onPress={() => handlePress(num)}
//                 className="w-20 h-20 m-3 rounded-full bg-white items-center justify-center"
//               >
//                 <Text className="text-xl font-bold text-black">{num}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           {/* Last Row: 0 + delete */}
//           <View className="flex-row justify-center">
//             <View className="w-20 h-20 m-3" />
//             {/* Empty placeholder for spacing */}
//             <TouchableOpacity
//               onPress={() => handlePress("0")}
//               className="w-20 h-20 m-3 rounded-full bg-white items-center justify-center"
//             >
//               <Text className="text-xl font-bold text-black">0</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               onPress={handleDelete}
//               className="w-20 h-20 m-3 rounded-full bg-green-700 items-center justify-center"
//             >
//               <Ionicons name="backspace-outline" size={28} color="white" />
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Sign in with ID */}
//         <TouchableOpacity
//           onPress={handleLogin}
//           style={{ width: "70%" }}
//           className="bg-gray-700 py-3 rounded-2xl mt-6"
//         >
//           <Text className="text-center text-white font-semibold">
//             Sign in with ID
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </KeyboardAvoidingView>
//   );
// }

//============================================

// UI sart but 2culonm in browser

// // app/loginPin.tsx
// import { useAuth } from "@/contexts/AuthContext";
// import { Ionicons } from "@expo/vector-icons";
// import { Image } from "expo-image";
// import React, { useState } from "react";
// import {
//   KeyboardAvoidingView,
//   Platform,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";

// export default function LoginPinScreen() {
//   const { login } = useAuth();
//   const [pin, setPin] = useState("");

//   const handlePress = (num: string) => {
//     if (pin.length < 4) {
//       setPin(pin + num);
//     }
//   };

//   const handleDelete = () => {
//     setPin(pin.slice(0, -1));
//   };

//   const handleLogin = () => {
//     if (pin === "1234") {
//       login();
//     } else {
//       alert("Incorrect PIN!");
//       setPin("");
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       className="w-full h-full flex-1 bg-background justify-center items-center px-6"
//       behavior={Platform.OS === "ios" ? "padding" : undefined}
//     >
//       {/* Container Card */}
//       <View className="bg-black rounded-2xl p-6 w-[300px] items-center">
//         {/* Logo */}
//         <View className="w-[53] h-[53] p-3 rounded-lg mb-6">
//           <Image className="w-[53] h-[53]"
//             source={require("../../assets/images/logo.png")}
//           />
//         </View>

//         {/* PIN Circles */}
//         <View className="flex-row justify-center mb-6">
//           {[0, 1, 2, 3].map((i) => (
//             <View
//               key={i}
//               className={`w-5 h-5 mx-2 rounded-full border-2 border-green-600 flex items-center justify-center ${
//                 pin.length > i ? "bg-green-600" : "bg-transparent"
//               }`}
//             />
//           ))}
//         </View>

//         {/* Number Pad */}
//         <View className="flex flex-wrap flex-row justify-center">
//           {["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].map(
//             (num, index) => (
//               <TouchableOpacity
//                 key={index}
//                 onPress={() => handlePress(num)}
//                 className="w-20 h-14  bg-black rounded-full flex items-center justify-center m-2 border border-gray-300"
//               >
//                 <Text className="text-xl font-bold text-white">
//                   {num}
//                 </Text>
//               </TouchableOpacity>
//             )
//           )}

//           {/* Delete Button */}
//           <TouchableOpacity
//             onPress={handleDelete}
//             className="w-20 h-14 bg-[#005318] rounded-full flex items-center justify-center m-2"
//           >
//             <Ionicons name="backspace-outline" size={22} color="white" />
//           </TouchableOpacity>
//         </View>

//         {/* Login with ID Button */}
//         <TouchableOpacity
//           onPress={handleLogin}
//           className="bg-gray-700 py-3 rounded-xl mt-6 w-40"
//         >
//           <Text className="text-center text-white font-semibold">
//             Sign in with ID
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </KeyboardAvoidingView>
//   );
// }

// testing

// app/loginPin.tsx
import { useAuth } from "@/contexts/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginPinScreen() {
  const { login } = useAuth();
  const [pin, setPin] = useState("");

  const handlePress = (num: string) => {
    if (pin.length < 4) {
      setPin(pin + num);
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  const handleLogin = () => {
    if (pin === "1234") {
      login();
    } else {
      alert("Incorrect PIN!");
      setPin("");
    }
  };

  return (
    <KeyboardAvoidingView
      className="w-full h-full flex-1 bg-background justify-center items-center px-6"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Container Card */}
      <View className="bg-black rounded-2xl p-6 w-[360px] items-center">
        {/* Logo */}
        <View className="w-[53] h-[53] p-3 rounded-lg mb-6">
          <Image
            className="w-[53] h-[53]"
            source={require("../../assets/images/logo.png")}
          />
        </View>

        {/* PIN Circles */}
        <View className="flex-row justify-center mb-6">
          {[0, 1, 2, 3].map((i) => (
            <View
              key={i}
              className={`w-5 h-5 mx-2 rounded-full border-2 border-green-600 flex items-center justify-center ${
                pin.length > i ? "bg-green-600" : "bg-transparent"
              }`}
            />
          ))}
        </View>

        {/* Number Pad */}
        {/* Number Pad */}
        <View className="items-center">
          {/* Row 1 */}
          <View className="flex-row">
            {["1", "2", "3"].map((num) => (
              <TouchableOpacity
                key={num}
                onPress={() => handlePress(num)}
                className="w-20 h-14 bg-black rounded-full flex items-center justify-center m-2 border border-gray-300"
              >
                <Text className="text-xl font-bold text-white">{num}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Row 2 */}
          <View className="flex-row">
            {["4", "5", "6"].map((num) => (
              <TouchableOpacity
                key={num}
                onPress={() => handlePress(num)}
                className="w-20 h-14 bg-black rounded-full flex items-center justify-center m-2 border border-gray-300"
              >
                <Text className="text-xl font-bold text-white">{num}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Row 3 */}
          <View className="flex-row">
            {["7", "8", "9"].map((num) => (
              <TouchableOpacity
                key={num}
                onPress={() => handlePress(num)}
                className="w-20 h-14 bg-black rounded-full flex items-center justify-center m-2 border border-gray-300"
              >
                <Text className="text-xl font-bold text-white">{num}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Row 4 */}
          <View className="flex-row">
            {/* Empty space */}
            <View className="w-20 h-14 m-2" />

            {/* 0 button */}
            <TouchableOpacity
              onPress={() => handlePress("0")}
              className="w-20 h-14 bg-black rounded-full flex items-center justify-center m-2 border border-gray-300"
            >
              <Text className="text-xl font-bold text-white">0</Text>
            </TouchableOpacity>

            {/* Delete Button */}
            <TouchableOpacity
              onPress={handleDelete}
              className="w-20 h-14 bg-[#005318] rounded-full flex items-center justify-center m-2"
            >
              <Ionicons name="backspace-outline" size={22} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Login with ID Button */}
        <TouchableOpacity
          onPress={handleLogin}
          className="bg-gray-700 py-3 rounded-xl mt-6 w-40"
        >
          <Text className="text-center text-white font-semibold">
            Sign in with ID
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
