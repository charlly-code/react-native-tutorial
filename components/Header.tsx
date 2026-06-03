import { DrawerNavigationProp } from "@react-navigation/drawer";
import { useNavigation } from "expo-router";
import { Bell, MenuIcon } from "lucide-react";
import { Image, Pressable, Text, TouchableOpacity, View } from "react-native";


export const Header = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();


  return (
    <View style={{ padding: 20, backgroundColor: '#f8f8f8', flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 180, marginBottom: 20, paddingTop: 30, paddingBottom: 30, borderRadius: 10 }}>
      <TouchableOpacity onPress={() => console.log('Header pressed')}>
        <View>
            <Image source={require('../assets/profile-pic.webp')} style={{ width: 40, height: 40, borderRadius: '100%' }} />
        </View>
      </TouchableOpacity>
      <TouchableOpacity>
        <View>
            <Text>My App</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity>
        <View>
            <Bell />
        </View>
      </TouchableOpacity>
      <Pressable onPress={() => navigation.openDrawer()}>
        <View>
          <MenuIcon />
        </View>
      </Pressable>
    </View>
  );
};
