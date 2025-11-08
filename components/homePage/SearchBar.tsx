import { View, TextInput } from "react-native";
import { Search } from "lucide-react-native";

export default function SearchBar() {
  return (
    <View className="flex-row items-center justify-center bg-[#DEE5D9] rounded-xl w-[78%]  mt-2 px-3 py-2">
      <Search size={20} color="#888" />
      <TextInput
        placeholder="Search product"
        className="flex-1 ml-2 text-base"
      />
    </View>
  );
}
