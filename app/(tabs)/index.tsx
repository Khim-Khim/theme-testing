
import "react-native-reanimated";
import MenuScreen from '@/components/homePage/MenuScreen';
import { ThemedView } from '@/components/themed-view';
import { useThemeCustom } from '@/contexts/theme-context';
import React from 'react';
import { Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import 'react-native-gesture-handler';



export const HomeScreen = () => {
  const { theme, toggleTheme } = useThemeCustom();

  return (
    <>

      {/* <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Switch value={theme === 'dark'} onValueChange={toggleTheme} />
    </ThemedView> */}


    <SafeAreaView className="flex-1">
      <MenuScreen />
    </SafeAreaView>
    
    </>
  
  );
};

export default HomeScreen;
