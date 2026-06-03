import CustomDrawer from "@/components/customDrawer";
import { Drawer } from "expo-router/drawer";

export default function DrawerLayout() {
  return (
    <Drawer 
    drawerContent={(props) => <CustomDrawer {...props} />}
    screenOptions={{
      headerShown: false
    }}
    >
        <Drawer.Screen name="index" options={{ title: 'Home' }} />
        <Drawer.Screen name="explore" options={{ title: 'Explore' }} />
    </Drawer>
  );
}