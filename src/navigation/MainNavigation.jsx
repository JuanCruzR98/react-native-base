import { createDrawerNavigator } from "@react-navigation/drawer"
import { HomeScreen } from "../screens/HomeScreen"
import { ProfileScreen } from "../screens/ProfileScreen"

export const MainNavigation = () => {
    const Drawer = createDrawerNavigator()
 
    return (
    <Drawer.Navigator initialRouteName="Home">
        <Drawer.Screen name="Home" component={HomeScreen}/>
        <Drawer.Screen name="Profile" component={ProfileScreen}/>
    </Drawer.Navigator>
    
  )
}
