import { createDrawerNavigator } from "@react-navigation/drawer";
import { StackNav } from "./StackNav";
import { PokemonNavigator } from "./PokemonNavigator";
import { TareaNavigator } from "./TareaNavigator";
import { useWindowDimensions } from "react-native";
import { DrawerMenu } from "../components/DrawerMenu";
import { ImagePickerScreen } from "../screens/ImagePickerScreen";
import { UserNavigator } from "./UserNavigator";
import { ContratoNavigator } from "./ContratoNavigator";
import { HipotecaNavigator } from "./HipotecaNavigator";
import { TransporteNavigator } from "./TransporteNavigator";

export type RootDrawerNavigator = {
    StackNav: undefined;
    PokemonNavigator: undefined;
    TareaNavigator: undefined;
    ImagePickerScreen: undefined;
    UserNavigator: undefined;
    ContratoNavigator: undefined;
    HipotecaNavigator: undefined;
    TransporteNavigator: undefined;
}

const Navigator = () => {

    const Drawer = createDrawerNavigator<RootDrawerNavigator>();
    const { width } = useWindowDimensions();

    return (
        <Drawer.Navigator
            initialRouteName="PokemonNavigator"
            screenOptions={{
                headerShown: true,
                drawerType: width >= 768 ? "permanent" : "front",
                drawerPosition: "right",
                drawerStyle: {
                    backgroundColor: "rgba(0,0,0,0.2)",
                    width: width * 0.7
                }
            }}
            drawerContent={(props) => <DrawerMenu {...props} />}
        >
            <Drawer.Screen
                name="StackNav"
                component={StackNav}
            />
            <Drawer.Screen
                name="PokemonNavigator"
                component={PokemonNavigator}
            />
            <Drawer.Screen
                name="TareaNavigator"
                component={TareaNavigator}
            />
            <Drawer.Screen
                name="ImagePickerScreen"
                component={ImagePickerScreen}
            />
            <Drawer.Screen
                name="UserNavigator"
                component={UserNavigator}
            />
            <Drawer.Screen
                name="ContratoNavigator"
                component={ContratoNavigator}
            />
            <Drawer.Screen
                name="HipotecaNavigator"
                component={HipotecaNavigator}
            />
            <Drawer.Screen
                name="TransporteNavigator"
                component={TransporteNavigator}
            />
        </Drawer.Navigator>
    );
}

export const DrawerNavigator = () => {
    return (
        <Navigator />
    );
}
