import { useState, useEffect } from 'react';
import { BannerResponse} from '../types';
import { confirmAlert, errorAlert, successAlert } from '../utils/utils';
import { addBanner, deleteBanner, getAllBanners, updateBanner } from '../api/banners';

export const useCrudBanners = () => {
    const [banners, setBanners] = useState<BannerResponse[]>([] as BannerResponse[]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getAll = async () => {
        try {
            setLoading(true);
            setError(null);
            const respose = await getAllBanners();
            if (!respose.error) {
                setBanners(respose.body);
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

    const addNewBanner = async (banner: BannerResponse) => {
        try {
            setLoading(true);
            setError(null);
            const response = await addBanner(banner);
            if (!response.error) {
                setBanners((prev) => [...prev, response.body.data]);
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

    const updateBannerFetch = async (banner: BannerResponse) => {
        try {
            setLoading(true);
            setError(null);
            const response = await updateBanner(banner);
            if (!response.error) {
                //@ts-ignore
                setBanners((prev) => prev.map(b => b.id === banner.id ? {...response.body.data,activo:response.body.data.activo == false ? 0 : 1} : b));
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

    const deleteFetch = async (id: number) => {
        confirmAlert("¿Estás seguro de eliminar este banner?").then(async (result) => {
            if (result.isConfirmed) {
                setLoading(true);
                setError(null);
                const response = await deleteBanner(id);
                if (!response.error) {
                    setBanners((prev) => prev.filter(b => b.id !== id));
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
        banners,
        setBanners,
        loading,
        error,
        refresh: getAll,
        addNewBanner,
        updateBannerFetch,
        deleteFetch
    };
};
