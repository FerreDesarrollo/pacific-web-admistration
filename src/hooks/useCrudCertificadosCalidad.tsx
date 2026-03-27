import { useState, useEffect } from 'react';
import { confirmAlert, errorAlert, successAlert } from '../utils/utils';
import { CertificadosCalidad } from '../types';
import { addCertificadoCalidad, deleteCertificadoCalidad, getAllCertificadosCalidad, updateCertificadoCalidad } from '../api/certificadosCalidad';

export const useCrudCertificados = () => {
    const [certificados, setCertificados] = useState<CertificadosCalidad[]>([] as CertificadosCalidad[]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getAll = async () => {
        try {
            setLoading(true);
            setError(null);
            const respose = await getAllCertificadosCalidad();
            if (!respose.error) {
                setCertificados(respose.body);
            } else {
                setError("Error interno: " + respose);
            }
        } catch (error) {
            console.error("Error al obtener banners:", error);
            setError(error instanceof Error ? error.message : 'Error desconocido');
        }finally{
            setLoading(false);
        }
    }

    const addNewCertificado = async (certificado: CertificadosCalidad) => {
        try {
            setLoading(true);
            setError(null);
            const response = await addCertificadoCalidad(certificado);
            if (!response.error) {
                setCertificados((prev) => [...prev, response.body.data]);
                successAlert(response.body.message)
                return true;
            } else {
                setError("Error interno:" + response);
                return false;
            }
        } catch (err) {
            errorAlert("Error interno : " + err)
            setError(err instanceof Error ? err.message : 'Error desconocido');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const updateCertificado = async (certificado: CertificadosCalidad) => {
        try {
            setLoading(true);
            setError(null);
            const response = await updateCertificadoCalidad(certificado);
            if (!response.error) {
                //@ts-ignore
                setCertificados((prev) => prev.map(c => c.id === certificado.id ? {...response.body.data,fecha : c.fecha} : c));
                successAlert(response.body.message);
                return true;
            } else {
                setError("Error interno: " + response);
                return false;
            }
        } catch (err) {
            errorAlert("Error interno: " + err);
            setError(err instanceof Error ? err.message : 'Error desconocido');
            return false;
        } finally {
            setLoading(false);
        }
    }

    const deleteCertificado = async (id: number) => {
        confirmAlert("¿Estás seguro de eliminar este certificado?").then(async (result) => {
            if (result.isConfirmed) {
                setLoading(true);
                setError(null);
                const response = await deleteCertificadoCalidad(id);
                if (!response.error) {
                    setCertificados((prev) => prev.filter(c => c.id !== id));
                    successAlert(response.body);
                } else {
                    errorAlert("Error interno: " + response);
                }
            }
        }).catch((err) => {
            errorAlert("Error interno: " + err);
            setError(err instanceof Error ? err.message : 'Error desconocido');
        }).finally(() => {
            setLoading(false)
        });
    }


    

    useEffect(() => {
        getAll();
    },[])

    return {
        certificados,
        setCertificados,
        loading,
        error,
        refresh: getAll,
        addNewCertificado,
        updateCertificado,
        deleteCertificado
    };
};
