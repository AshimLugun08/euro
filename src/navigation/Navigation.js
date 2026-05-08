import React from "react";
import SplashScreen from "../Screen/SplashScreen";


import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../Screen/LoginScreen";
import ProfileScreen from "../Screen/ProfileScreen"
import LeadListScreen from '../Screen/LeadListScreen'
import FollowUpListScreen from "../Screen/FollowUpListScreen";
import ProfileDetails from "../Screen/ProfileDetails";
import AttendanceCalendar from "../Screen/AttendanceCalendar";
import WebViewScreen from "../component/WebViewScreen"

const Stack = createNativeStackNavigator();
const AppNavigator = () => {

    return (
        <NavigationContainer>
          <Stack.Navigator initialRouteName="SplashScreen" screenOptions={{
              animation: "slide_from_right",
              presentation: "card",
              headerShown: false,
            }}>
           
            <Stack.Screen name="SplashScreen" component={SplashScreen} />
            <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
            <Stack.Screen name="LoginScreen" component={LoginScreen} />
            <Stack.Screen name="LeadListScreen" component={LeadListScreen} />
            <Stack.Screen name="FollowUpListScreen" component={FollowUpListScreen} />
            <Stack.Screen name="ProfileDetails" component={ProfileDetails} />
            <Stack.Screen name="AttendanceCalendar" component={AttendanceCalendar} />
            <Stack.Screen name="WebViewScreen" component={WebViewScreen} />


            





          </Stack.Navigator>
        </NavigationContainer>
      );
};

export default AppNavigator;
