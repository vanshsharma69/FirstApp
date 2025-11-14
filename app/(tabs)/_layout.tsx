import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "./home";
import Profile from "./profile";
import Shop from "./shop";

const Tab = createBottomTabNavigator();

export default function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Shop" component={Shop} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}
