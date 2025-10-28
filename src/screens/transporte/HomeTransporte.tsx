import React, { useEffect } from 'react';
import { View, Text, FlatList, RefreshControl } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { appTheme } from '../../themes/appTheme';
import { useTransporteApi } from '../../hooks/useTransporteApi';
import { BtnTouch } from '../../components/BtnTouch';
import { TransporteResponse } from '../../interfaces/transporteInterfaces';
import { TransporteCard } from '../../components/TransporteCard';

export const HomeTransporte = () => {
    const { isLoading, loadTransportes, listTransporte } = useTransporteApi();
    const focused = useIsFocused();
    const navigation = useNavigation();

    const create: TransporteResponse = {
        id_transporte: 0,
        numero_serie: '',
        placas: '',
        marca: '',
        modelo: '',
        año: 0,
        color: '',
        tipo_combustible: '',
        numero_puertas: 0,
        nombre_propietario: '',
        curp_propietario: '',
        rfc_propietario: '',
        direccion_propietario: '',
        correo_electronico: '',
        telefono: '',
        comprobante_domicilio: '',
        seguro_vigente: '',
        numero_motor: '',
        uso_vehiculo: '',
        fecha_registro: '',
        oficial_responsable: '',
        foto_frontal: '',
        foto_trasera: '',
        foto_lateral_izquierda: '',
        foto_lateral_derecha: '',
        foto_numero_motor: '',
        foto_interior: '',
    };

    useEffect(() => {
        (!isLoading) && loadTransportes();
    }, [focused]);

    return (
            <View style={{ flex: 1, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.35)' }}>
                <View style={appTheme.marginGlobal}>
                    <FlatList<TransporteResponse>
                        data={Object.values(listTransporte) as TransporteResponse[]}
                        keyExtractor={(item) => "#" + item.id_transporte}
                        ListHeaderComponent={(
                            <View style={appTheme.container}>
                                <Text style={appTheme.title}>Lista de Registro de Vehiculos</Text>
                                <BtnTouch titulo='Crear Registro Vehicular' color='#ab4f25ff' action={() => (navigation as any).navigate("FormTransporte", { ...create })} />
                            </View>
                        )}
                        refreshControl={(
                            <RefreshControl refreshing={isLoading} onRefresh={loadTransportes} colors={["#ab4f25ff", "#8b7b64ff", "black"]} progressBackgroundColor="#E5E7EB" />
                        )}
                        showsVerticalScrollIndicator={false}
                        numColumns={2}
                        renderItem={({ item }: { item: TransporteResponse }) => (
                            <TransporteCard transporte={item} />
                        )}
                    />
                </View>
            </View>
    );
}