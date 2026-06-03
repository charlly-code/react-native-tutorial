import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Pressable, Text, View } from 'react-native';


export default function CustomDrawer(props: any) {
  return (
    <DrawerContentScrollView {...props}>
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 20 }}>My Custom Drawer</Text>
            <Pressable onPress={() => props.navigation.navigate('index')}>
                <Text style={{ fontSize: 16, marginBottom: 10 }}>Home</Text>
            </Pressable>
            <Pressable onPress={() => props.navigation.navigate('explore')}>
                <Text style={{ fontSize: 16, marginBottom: 10 }}>Explore</Text>
            </Pressable>
            <Pressable onPress={() => props.navigation.navigate('login')}>
                <Text style={{ fontSize: 16, marginBottom: 10 }}>Login</Text>
            </Pressable>
            <Pressable onPress={() => props.navigation.navigate('register')}>
                <Text style={{ fontSize: 16, marginBottom: 10 }}>Register</Text>
            </Pressable>
        </View>
    </DrawerContentScrollView>
  );
}