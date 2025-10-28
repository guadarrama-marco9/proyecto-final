import { createStackNavigator } from "@react-navigation/stack";
import { ScreenI } from "../screens/stack/ScreenI";
import { ScreenII } from "../screens/stack/ScreenII";
import { ScreenIII } from "../screens/stack/ScreenIII";
import { UserScreen } from "../screens/stack/UserScreen";

export type RootStackParams = {
    ScreenI:    undefined;
    ScreenII:   undefined;
    ScreenIII:  undefined;
    UserScreen: { username: string, id_user: number, status: boolean };
}

export const StackNav = () => {

    const Stack = createStackNavigator<RootStackParams>();

    return(
        <Stack.Navigator
            initialRouteName="ScreenI"
            screenOptions={{
                headerMode: "float",
                headerShown: true,
                headerTransparent: true,
                headerStyle:{
                    height: 50,
                    shadowColor: "transparent",
                    backgroundColor: "transparent",
                    borderWidth: 0,
                    borderColor: "transparent",
                    borderRadius: 0,
                    opacity: 1
                },
                headerTitleStyle:{
                    fontWeight: "bold",
                    color: "#ffffff"
                },
                headerTintColor: "#ffffff",
                cardStyle: {
                    backgroundColor: "transparent"
                }
            }}
        >
            <Stack.Screen
                name="ScreenI"
                component={ ScreenI }
                options={{ title: "Pantalla incial" }}
            />
            <Stack.Screen
                name="ScreenII"
                component={ ScreenII }
                options={{ title: "Pantalla secundaria" }}
            />
            <Stack.Screen
                name="ScreenIII"
                component={ ScreenIII }
                options={{ title: "Pantalla terciaria" }}
            />
            <Stack.Screen
                name="UserScreen"
                component={ UserScreen }
                options={{ title: "Datos del usuario" }}
            />
        </Stack.Navigator>
    );
}
