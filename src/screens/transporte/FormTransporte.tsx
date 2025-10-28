import React, { useEffect } from 'react';
import { View, Text, TextInput, Image, ScrollView } from 'react-native';
import { appTheme } from '../../themes/appTheme';
import { BtnTouch } from '../../components/BtnTouch';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackTransporte } from '../../navigator/TransporteNavigator';
import { useTransporteForm, FormTransporteData } from '../../hooks/useTransporteForm';
import { useImagePicker } from '../../hooks/useImagePicker';

interface Props extends StackScreenProps<RootStackTransporte, 'FormTransporte'> { };

export const FormTransporte = ({ navigation, route }: Props) => {
    const { state, handleInputChange, handleSave, handleUpdate, handleDelete, errors, canSubmit, isSubmitting } = useTransporteForm();

    const img1 = useImagePicker(); // Foto frontal
    const img2 = useImagePicker(); // Foto trasera
    const img3 = useImagePicker(); // Lateral izquierda
    const img4 = useImagePicker(); // Lateral derecha
    const img5 = useImagePicker(); // Número de motor
    const img6 = useImagePicker(); // Interior

    useEffect(() => {
        const h = route.params;
        if (!h) return;
        handleInputChange("id_transporte", h.id_transporte);
        handleInputChange("numero_serie", h.numero_serie);
        handleInputChange("placas", h.placas);
        handleInputChange("marca", h.marca);
        handleInputChange("modelo", h.modelo);
        handleInputChange("año", String(h.año));
        handleInputChange("color", h.color);
        handleInputChange("tipo_combustible", h.tipo_combustible);
        handleInputChange("numero_puertas", String(h.numero_puertas));
        handleInputChange("nombre_propietario", h.nombre_propietario);
        handleInputChange("curp_propietario", h.curp_propietario);
        handleInputChange("rfc_propietario", h.rfc_propietario);
        handleInputChange("direccion_propietario", h.direccion_propietario);
        handleInputChange("correo_electronico", h.correo_electronico);
        handleInputChange("telefono", h.telefono);
        handleInputChange("comprobante_domicilio", h.comprobante_domicilio);
        handleInputChange("seguro_vigente", h.seguro_vigente);
        handleInputChange("numero_motor", h.numero_motor);
        handleInputChange("uso_vehiculo", h.uso_vehiculo);
        handleInputChange("fecha_registro", h.fecha_registro);
        handleInputChange("oficial_responsable", h.oficial_responsable);
    }, []);

    // Actualización de imágenes
    useEffect(() => { img1.imagen64 && handleInputChange("foto_frontal", img1.imagen64); }, [img1.imagen64]);
    useEffect(() => { img2.imagen64 && handleInputChange("foto_trasera", img2.imagen64); }, [img2.imagen64]);
    useEffect(() => { img3.imagen64 && handleInputChange("foto_lateral_izquierda", img3.imagen64); }, [img3.imagen64]);
    useEffect(() => { img4.imagen64 && handleInputChange("foto_lateral_derecha", img4.imagen64); }, [img4.imagen64]);
    useEffect(() => { img5.imagen64 && handleInputChange("foto_numero_motor", img5.imagen64); }, [img5.imagen64]);
    useEffect(() => { img6.imagen64 && handleInputChange("foto_interior", img6.imagen64); }, [img6.imagen64]);

    return (
            <ScrollView contentContainerStyle={{ paddingBottom: 24 }} keyboardShouldPersistTaps="handled">
                <View style={{ width: '100%', minHeight: '100%', alignItems: 'center', backgroundColor: 'rgba(166,150,124,0.39)' }}>
                    <Text style={appTheme.title}>Registro Vehicular</Text>

                    {state.id_transporte != 0 && (
                        <BtnTouch titulo={isSubmitting ? 'Borrando...' : 'Borrar'} color={isSubmitting ? 'gray' : 'red'}
                            action={async () => { if (isSubmitting) return; const ok = await handleDelete(); if (ok) navigation.popToTop(); }} />
                    )}

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "grey" }}>Numero de Serie</Text>
                    <TextInput style={appTheme.textInput} placeholder='Numero de Seire' value={state.numero_serie} onChangeText={(v) => handleInputChange('numero_serie', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Placas (YYYY-MM-DD)</Text>
                    <TextInput style={appTheme.textInput} placeholder='Placas' value={state.placas} onChangeText={(v) => handleInputChange('placas', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "grey" }}>Marca</Text>
                    <TextInput style={appTheme.textInput} placeholder='Marca' value={state.marca} onChangeText={(v) => handleInputChange('marca', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Modelo</Text>
                    <TextInput style={appTheme.textInput} placeholder='Modelo' value={state.modelo} onChangeText={(v) => handleInputChange('modelo', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "grey" }}>Año</Text>
                    <TextInput style={appTheme.textInput} placeholder='Año' value={state.año} onChangeText={(v) => handleInputChange('año', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Color</Text>
                    <TextInput style={appTheme.textInput} placeholder='Color laboral' value={state.color} onChangeText={(v) => handleInputChange('color', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "grey" }}>Tipo de Combustible</Text>
                    <TextInput style={appTheme.textInput} placeholder='Tipo de Combustible' value={state.tipo_combustible} onChangeText={(v) => handleInputChange('tipo_combustible', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Numero de Puertas</Text>
                    <TextInput style={appTheme.textInput} placeholder='Numero de Puertas' value={state.numero_puertas} onChangeText={(v) => handleInputChange('numero_puertas', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "grey" }}>Nombre de Propietario</Text>
                    <TextInput style={appTheme.textInput} placeholder='Nombre de Propietario' value={state.nombre_propietario} onChangeText={(v) => handleInputChange('nombre_propietario', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>CURP del pr</Text>
                    <TextInput style={appTheme.textInput} placeholder='CURP del propetario' value={state.curp_propietario} onChangeText={(v) => handleInputChange('curp_propietario', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "grey" }}>RFC del propietario</Text>
                    <TextInput style={appTheme.textInput} placeholder='RFC del Propietario' value={state.rfc_propietario} onChangeText={(v) => handleInputChange('rfc_propietario', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Direccion del Propietario</Text>
                    <TextInput style={appTheme.textInput} placeholder=' Direccion del Propietario' value={state.direccion_propietario} onChangeText={(v) => handleInputChange('direccion_propietario', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "grey" }}>Correo Electronico</Text>
                    <TextInput style={appTheme.textInput} placeholder='Correo Electronico' value={state.correo_electronico} onChangeText={(v) => handleInputChange('correo_electronico', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Telefono</Text>
                    <TextInput style={appTheme.textInput} placeholder='Telefono' value={state.telefono} onChangeText={(v) => handleInputChange('telefono', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Comprobante de Domicilio</Text>
                    <TextInput style={appTheme.textInput} placeholder=' Comprobante de Domicilio (base64 opcional)' value={state.comprobante_domicilio} onChangeText={(v) => handleInputChange('comprobante_domicilio', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Seguro Vigente</Text>
                    <TextInput style={appTheme.textInput} placeholder='Seguro Vigente' value={state.seguro_vigente} onChangeText={(v) => handleInputChange('seguro_vigente', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Numero de Motor</Text>
                    <TextInput style={appTheme.textInput} placeholder='Numero de Motor' value={state.numero_motor} onChangeText={(v) => handleInputChange('numero_motor', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Uso de Vehiculo</Text>
                    <TextInput style={appTheme.textInput} placeholder='Uso de Vehiculo' value={state.uso_vehiculo} onChangeText={(v) => handleInputChange('uso_vehiculo', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Fecha de Registro</Text>
                    <TextInput style={appTheme.textInput} placeholder='Fecha de Registro' value={state.fecha_registro} onChangeText={(v) => handleInputChange('fecha_registro', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Oficial Responsable</Text>
                    <TextInput style={appTheme.textInput} placeholder='Oficial Responsable' value={state.oficial_responsable} onChangeText={(v) => handleInputChange('oficial_responsable', v)} />

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "grey" }}>Foto Frontal</Text>
                    <BtnTouch titulo={state.foto_frontal ? 'Foto Frontal' : 'Agregar Foto'} color='#ab4f25ff' action={() => img1.pickImage()} />
                    {state.foto_frontal ? (<Image style={{ width: 200, height: 120, borderRadius: 8, alignSelf: 'center' }} source={{ uri: `data:image/jpeg;base64,${state.foto_frontal}` }} />) : null}

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Foto Trasera</Text>
                    <BtnTouch titulo={state.foto_trasera ? 'Cambiar Foto' : 'Agregar Foto'} color='#ab4f25ff' action={() => img2.pickImage()} />
                    {state.foto_trasera ? (<Image style={{ width: 200, height: 120, borderRadius: 8, alignSelf: 'center' }} source={{ uri: `data:image/jpeg;base64,${state.foto_trasera}` }} />) : null}

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "grey" }}>Foto lateral izquierda</Text>
                    <BtnTouch titulo={state.foto_lateral_izquierda ? 'Cambiar Foto' : 'Agregar Foto'} color='#ab4f25ff' action={() => img3.pickImage()} />
                    {state.foto_lateral_izquierda ? (<Image style={{ width: 200, height: 120, borderRadius: 8, alignSelf: 'center' }} source={{ uri: `data:image/jpeg;base64,${state.foto_lateral_izquierda}` }} />) : null}

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Foto lateral derecha</Text>
                    <BtnTouch titulo={state.foto_lateral_derecha ? 'Cambiar Foto' : 'Agregar Foto'} color='#ab4f25ff' action={() => img4.pickImage()} />
                    {state.foto_lateral_derecha ? (<Image style={{ width: 200, height: 120, borderRadius: 8, alignSelf: 'center' }} source={{ uri: `data:image/jpeg;base64,${state.foto_lateral_derecha}` }} />) : null}

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "grey" }}>Foto numero motor</Text>
                    <BtnTouch titulo={state.foto_numero_motor ? 'Cambiar Foto' : 'Agregar Foto'} color='#ab4f25ff' action={() => img5.pickImage()} />
                    {state.foto_numero_motor ? (<Image style={{ width: 200, height: 120, borderRadius: 8, alignSelf: 'center' }} source={{ uri: `data:image/jpeg;base64,${state.foto_numero_motor}` }} />) : null}

                    <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5, backgroundColor: "orange" }}>Foto del Interior</Text>
                    <BtnTouch titulo={state.foto_interior ? 'Cambiar Foto' : 'Agregar Foto'} color='#ab7325ff' action={() => img6.pickImage()} />
                    {state.foto_interior ? (<Image style={{ width: 200, height: 120, borderRadius: 8, alignSelf: 'center' }} source={{ uri: `data:image/jpeg;base64,${state.foto_interior}` }} />) : null}

                    {state.id_transporte == 0 ? (
                        <BtnTouch titulo={isSubmitting ? 'Guardando...' : 'Guardar'} color={(!canSubmit || isSubmitting) ? 'gray' : '#ab4f25ff'} action={async () => { if (!canSubmit || isSubmitting) return; const ok = await handleSave(); if (ok) navigation.popToTop(); }} />
                    ) : (
                        <BtnTouch titulo={isSubmitting ? 'Actualizando...' : 'Actualizar'} color={(!canSubmit || isSubmitting) ? 'gray' : '#ab4f25ff'} action={async () => { if (!canSubmit || isSubmitting) return; const ok = await handleUpdate(); if (ok) navigation.popToTop(); }} />
                    )}

                    <BtnTouch titulo='Regresar' color={isSubmitting ? 'gray' : '#9b8b74ff'} action={() => { if (!isSubmitting) navigation.popToTop(); }} />
                </View>
            </ScrollView>
    );
};