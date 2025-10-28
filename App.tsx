import React from 'react';
import { ImageBackground, View, Text, Platform } from 'react-native';
import { useFonts, Nunito_400Regular, Nunito_600SemiBold } from '@expo-google-fonts/nunito';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { DrawerNavigator } from './src/navigator/DrawerNavigator';
//import { TareaNavigator } from './src/navigator/TareaNavigator';
//import { PokemonNavigator } from './src/navigator/PokemonNavigator';
//import { StackNav } from './src/navigator/StackNav';
//import { PrimerScreen } from './src/screens/PrimerScreen';
//import { MiPrimerDiseno } from './src/screens/MiPrimerDiseno';
//import { PrimerComponente } from './src/screens/PrimerComponente';
//import { ContadorScreen } from './src/screens/ContadorScreen';
//import { ComponenteStyle } from './src/screens/ComponenteStyle';
//import { ContadorReducerScreen } from './src/screens/ContadorReducerScreen';
//import { MiPrimerScreen } from './src/screens/MiPrimerScreen-maestro';
//import { MiPrimerDiseno } from './src/screens/MiPrimerDiseno-maestro';
//import { MiPrimerContador } from './src/screens/MiPrimerContador-maestro';

const RNText: any = Text as any;

const App = () => {
    const [fontsLoaded] = useFonts({
        Nunito_400Regular,
        Nunito_600SemiBold,
    });

    const defaultFont = fontsLoaded
        ? 'Nunito_600SemiBold'
        : Platform.select({ ios: 'Helvetica Neue', android: 'sans-serif-medium' });

    RNText.defaultProps = RNText.defaultProps || {};
    RNText.defaultProps.style = [
      (RNText.defaultProps.style || {}),
      {
        fontFamily: defaultFont,
        color: '#ffffff'
      }
    ];

    return(
        <ImageBackground
            source={{ uri: 'https://i.pinimg.com/736x/c5/4a/9f/c54a9f82d24d181f2b064d6bc5b5adc9.jpg' }}
            style={{ flex: 1 }}
            imageStyle={{ opacity: 0.6 }}
            resizeMode="cover"
        >
            <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' }}>
                <NavigationContainer
                    theme={{
                        ...DefaultTheme,
                        colors: {
                            ...DefaultTheme.colors,
                            background: 'transparent'
                        }
                    }}
                >
                    <DrawerNavigator/>
                </NavigationContainer>
            </View>
        </ImageBackground>
    );
}

export default App;
