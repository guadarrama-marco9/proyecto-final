import { createStackNavigator } from "@react-navigation/stack";
import { HomeTransporte } from "../screens/transporte/HomeTransporte";
import { FormTransporte } from "../screens/transporte/FormTransporte";
import { TransporteResponse } from "../interfaces/transporteInterfaces";

export type RootStackTransporte = {
    HomeTransporte: undefined;
    FormTransporte: TransporteResponse;
};

export const TransporteNavigator = () => {
    const Stack = createStackNavigator<RootStackTransporte>();
    return (
        <Stack.Navigator initialRouteName="HomeTransporte" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="HomeTransporte" component={HomeTransporte} />
            <Stack.Screen name="FormTransporte" component={FormTransporte} />
        </Stack.Navigator>
    );
};