import { useReducer, useState } from "react";
import { useTransporteApi } from "./useTransporteApi";

export interface FormTransporteData {
    id_transporte: number;
    numero_serie: string;
    placas: string;
    marca: string;
    modelo: string;
    año: string;
    color: string;
    tipo_combustible: string;
    numero_puertas: string;
    nombre_propietario: string;
    curp_propietario: string;
    rfc_propietario: string;
    direccion_propietario: string;
    correo_electronico: string;
    telefono: string;
    comprobante_domicilio: string;
    seguro_vigente: string;
    numero_motor: string;
    uso_vehiculo: string;
    fecha_registro: string;
    oficial_responsable: string;
    foto_frontal: string;
    foto_trasera: string;
    foto_lateral_izquierda: string;
    foto_lateral_derecha: string;
    foto_numero_motor: string;
    foto_interior: string;
}

export interface UseTransporteForm {
    state: FormTransporteData;
    handleInputChange: (fieldName: keyof FormTransporteData, value: string | number) => void;
    handleSave: () => Promise<boolean>;
    handleUpdate: () => Promise<boolean>;
    handleDelete: () => Promise<boolean>;
    errors: Partial<Record<keyof Omit<FormTransporteData,
        'foto_frontal' | 'foto_trasera' | 'foto_lateral_izquierda' | 'foto_lateral_derecha' | 'foto_numero_motor' | 'foto_interior'>, string>>;
    isSubmitting: boolean;
    canSubmit: boolean;
    lastError: string | null;
}

export const useTransporteForm = (): UseTransporteForm => {
    const { createTransporte, updateTransporte, deleteTransporte } = useTransporteApi();

    const initialForm: FormTransporteData = {
        id_transporte: 0,
        numero_serie: "",
        placas: "",
        marca: "",
        modelo: "",
        año: "",
        color: "",
        tipo_combustible: "",
        numero_puertas: "",
        nombre_propietario: "",
        curp_propietario: "",
        rfc_propietario: "",
        direccion_propietario: "",
        correo_electronico: "",
        telefono: "",
        comprobante_domicilio: "",
        seguro_vigente: "",
        numero_motor: "",
        uso_vehiculo: "",
        fecha_registro: "",
        oficial_responsable: "",
        foto_frontal: "",
        foto_trasera: "",
        foto_lateral_izquierda: "",
        foto_lateral_derecha: "",
        foto_numero_motor: "",
        foto_interior: "",
    };

    type Action = {
        type: "handleInputChange";
        payload: { fieldName: keyof FormTransporteData; value: string | number };
    };

    const formReducer = (state: FormTransporteData, action: Action) => {
        switch (action.type) {
            case "handleInputChange":
                return { ...state, [action.payload.fieldName]: action.payload.value };
            default:
                return state;
        }
    };

    const [state, dispatch] = useReducer(formReducer, initialForm);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [lastError, setLastError] = useState<string | null>(null);

    let errors: UseTransporteForm["errors"] = {};
    const canSubmit = true;

    const handleInputChange = (fieldName: keyof FormTransporteData, value: string | number) => {
        dispatch({ type: "handleInputChange", payload: { fieldName, value } });
    };

    const handleSave = async (): Promise<boolean> => {
        if (!canSubmit || isSubmitting) return false;
        setIsSubmitting(true);
        try {
            await createTransporte(state);
            setLastError(null);
            return true;
        } catch (e: any) {
            setLastError(e?.message || "Error");
            return false;
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleUpdate = async (): Promise<boolean> => {
        if (!canSubmit || isSubmitting || state.id_transporte == 0) return false;
        setIsSubmitting(true);
        try {
            await updateTransporte(state);
            setLastError(null);
            return true;
        } catch (e: any) {
            setLastError(e?.message || "Error");
            return false;
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (): Promise<boolean> => {
        if (isSubmitting || state.id_transporte == 0) return false;
        setIsSubmitting(true);
        try {
            await deleteTransporte(state);
            setLastError(null);
            return true;
        } catch (e: any) {
            setLastError(e?.message || "Error");
            return false;
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        state,
        handleInputChange,
        handleSave,
        handleUpdate,
        handleDelete,
        errors,
        isSubmitting,
        canSubmit,
        lastError,
    };
};