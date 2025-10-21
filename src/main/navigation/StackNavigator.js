// src/navigation/StackNavigator.js
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import MapScreen from "../screens/MapScreen";
import AddHelpScreen from "../screens/AddHelpScreen";
const Stack = createNativeStackNavigator();
export default function StackNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Mapa" component={MapScreen} />
            <Stack.Screen
                name="AddHelp"
                component={AddHelpScreen}
                options={{ title: "Novo Pedido" }}
            />
        </Stack.Navigator>
    );
}
