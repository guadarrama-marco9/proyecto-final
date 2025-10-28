import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ImageBackground } from 'react-native';

import { useNavigation } from "@react-navigation/native";
import { TransporteResponse } from '../interfaces/transporteInterfaces';
interface Props { transporte: TransporteResponse; }

export const TransporteCard = ({ transporte }: Props) => {
    const navigation = useNavigation();
    const backgrounds = [
        { uri: 'https://wallpapers.com/images/featured/perfil-de-anime-s8wubz82tu6ymced.jpg' },
        { uri: 'https://i.pinimg.com/736x/c5/4a/9f/c54a9f82d24d181f2b064d6bc5b5adc9.jpg' },
        { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2x_UIJCMAZRuJVCxdWSmGi5btQ1QbYGMo1A&s' },
        { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFBpDIHjjljW8kX99wzQpGnNVhc7Pwzy4gDw&s' },
        { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyuR_gnLEXMpjCsh-sHDjXBdhsleYWKK36U_hKrJRIaCW_KBEqAB3lfv7q0EhGWK2sfrE&usqp=CAU' },
    ];
    const idx = (transporte as any)?.id_transporte != null ? Number((transporte as any).id_transporte) % backgrounds.length : 0;
    return (
        <TouchableOpacity onPress={() => (navigation as any).navigate("FormTransporte", { ...transporte })}>
            <ImageBackground source={backgrounds[idx]} style={style.cardContainer} resizeMode="cover">
                <View style={style.overlay} />
                <View style={style.content}>

                    <Text style={style.title}>{`Num Serie:\n${transporte.numero_serie}\n`}</Text>
                    <Text style={style.title}>{`Placas.:\n${(transporte.placas || '').split('T')[0]}\n`}</Text>
                    <View style={{ flexDirection: 'row', gap: 6, marginTop: 8 }}>
                        {transporte.foto_frontal ? <Image style={style.thumb} source={{ uri: `data:image/jpeg;base64,${transporte.foto_frontal}` }} /> : null}
                        {transporte.foto_trasera ? <Image style={style.thumb} source={{ uri: `data:image/jpeg;base64,${transporte.foto_trasera}` }} /> : null}
                        {transporte.foto_lateral_izquierda ? <Image style={style.thumb} source={{ uri: `data:image/jpeg;base64,${transporte.foto_lateral_izquierda}` }} /> : null}
                        {transporte.foto_lateral_derecha ? <Image style={style.thumb} source={{ uri: `data:image/jpeg;base64,${transporte.foto_lateral_derecha}` }} /> : null}
                        {transporte.foto_numero_motor ? <Image style={style.thumb} source={{ uri: `data:image/jpeg;base64,${transporte.foto_numero_motor}` }} /> : null}
                        {transporte.foto_interior ? <Image style={style.thumb} source={{ uri: `data:image/jpeg;base64,${transporte.foto_interior}` }} /> : null}

                    </View>
                </View>
            </ImageBackground>
        </TouchableOpacity>

    );
}

const style = StyleSheet.create({
    cardContainer: {
        marginHorizontal: 10,
        height: 200,
        width: 140,
        marginBottom: 25,
        borderRadius: 20,
        overflow: "hidden",
        backgroundColor: "rgba(0,0,0,0.5)",
        paddingHorizontal: 0
    },

    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.35)'
    },
    content: {
        paddingHorizontal: 8,
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center'
    },
    title: {
        marginTop: 6,
        color: "white",
        fontSize: 14,
        fontWeight: "bold",
        textAlign: "center",
        textShadowColor: 'rgba(0,0,0,0.9)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2
    },
    thumb: {
        width: 30,
        height: 30,
        borderRadius: 4,
        backgroundColor: 'rgba(255,255,255,0.3)',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.4)'
    }
});