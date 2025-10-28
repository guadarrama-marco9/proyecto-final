import { useEffect, useState } from "react";
import { Platform } from "react-native";
import Constants from "expo-constants";
import { pandorApi } from "../api/pandoraApi";
import { TransporteResponse } from "../interfaces/transporteInterfaces";
import { FormTransporteData } from "./useTransporteForm";

interface UseTransporteApi {
    isLoading: boolean;
    listTransporte: Record<number, TransporteResponse>;
    loadTransportes: () => void;
    createTransporte: (data: FormTransporteData) => Promise<any>;
    updateTransporte: (data: FormTransporteData) => Promise<any>;
    deleteTransporte: (data: FormTransporteData) => Promise<any>;
}

export const useTransporteApi = (): UseTransporteApi => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [listTransporte, setListTransporte] = useState<Record<number, TransporteResponse>>({});

    // Configurar host dinámico (Android localhost fix)
    const envHost = (process as any)?.env?.EXPO_PUBLIC_API_HOST as string | undefined;
    const envPort = (process as any)?.env?.EXPO_PUBLIC_API_PORT as string | undefined;
    const dbgHost = (Constants as any)?.manifest?.debuggerHost || (Constants as any)?.expoConfig?.hostUri;
    let host = envHost || (typeof dbgHost === "string" ? dbgHost.split(":")[0] : "localhost");
    if (Platform.OS === "android" && (host === "localhost" || host === "127.0.0.1")) {
        host = "10.0.2.2";
    }
    const port = Number(envPort || 3000);
    const apiUrl: string = `http://${host}:${port}/api/dsm43/transportes`;

    // Cargar registros
    const loadTransportes = async () => {
        setIsLoading(true);
        try {
            const response = await pandorApi.get<TransporteResponse[]>(apiUrl);
            const byId: Record<number, TransporteResponse> = {};
            (response.data || []).forEach((t) => {
                byId[t.id_transporte] = t;
            });
            setListTransporte(byId);
        } catch (err: any) {
            console.error("GET transportes error", err?.response?.status, err?.response?.data || err?.message);
            throw new Error(`GET transportes falló: ${err?.response?.status} ${JSON.stringify(err?.response?.data) || err?.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadTransportes();
    }, []);

    // Mapear datos del formulario a estructura de API
    const mapBody = (data: FormTransporteData) => {
        const formData = new FormData();

        // Campos de texto
        formData.append("numero_serie", data.numero_serie);
        formData.append("placas", data.placas);
        formData.append("marca", data.marca);
        formData.append("modelo", data.modelo);
        formData.append("anio", String(data.año));
        formData.append("color", data.color);
        formData.append("tipo_combustible", data.tipo_combustible);
        formData.append("numero_puertas", String(data.numero_puertas));
        formData.append("nombre_propietario", data.nombre_propietario);
        formData.append("curp_propietario", data.curp_propietario);
        formData.append("rfc_propietario", data.rfc_propietario);
        formData.append("direccion_propietario", data.direccion_propietario);
        formData.append("correo_electronico", data.correo_electronico);
        formData.append("telefono", data.telefono);
        formData.append("comprobante_domicilio", data.comprobante_domicilio);
        formData.append("seguro_vigente", data.seguro_vigente);
        formData.append("numero_motor", data.numero_motor);
        formData.append("uso_vehiculo", data.uso_vehiculo);
        formData.append("fecha_registro", data.fecha_registro);
        formData.append("oficial_responsable", data.oficial_responsable);

        // Imágenes requeridas
        const imagenes = [
            { key: "foto_frontal", uri: data.foto_frontal },
            { key: "foto_trasera", uri: data.foto_trasera },
            { key: "foto_lateral_izquierda", uri: data.foto_lateral_izquierda },
            { key: "foto_lateral_derecha", uri: data.foto_lateral_derecha },
            { key: "foto_numero_motor", uri: data.foto_numero_motor },
            { key: "foto_interior", uri: data.foto_interior },
        ];

        imagenes.forEach((img) => {
            if (img.uri) {
                const fileName = img.uri.split("/").pop();
                const type = "image/jpeg";
                formData.append(img.key, {
                    uri: img.uri,
                    name: fileName,
                    type,
                } as any);
            }
        });

        return formData;
    };

    // Crear transporte
    const createTransporte = async (data: FormTransporteData) => {
        try {
            const response = await pandorApi.post(apiUrl, mapBody(data), {
                headers: { "Content-Type": "multipart/form-data" },
            });
            return response.data;
        } catch (err: any) {
            console.error("POST transporte error", err?.response?.status, err?.response?.data || err?.message);
            throw err;
        }
    };

    // Actualizar transporte
    const updateTransporte = async (data: FormTransporteData) => {
        try {
            const url = `${apiUrl}/${data.id_transporte}`;
            const response = await pandorApi.patch(url, mapBody(data), {
                headers: { "Content-Type": "multipart/form-data" },
            });
            return response.data;
        } catch (err: any) {
            console.error("PATCH transporte error", err?.response?.status, err?.response?.data || err?.message);
            throw err;
        }
    };

    // Eliminar transporte
    const deleteTransporte = async (data: FormTransporteData) => {
        try {
            const url = `${apiUrl}/${data.id_transporte}`;
            const response = await pandorApi.delete(url);
            return response.data;
        } catch (err: any) {
            console.error("DELETE transporte error", err?.response?.status, err?.response?.data || err?.message);
            throw err;
        }
    };

    return { isLoading, listTransporte, loadTransportes, createTransporte, updateTransporte, deleteTransporte };
};
