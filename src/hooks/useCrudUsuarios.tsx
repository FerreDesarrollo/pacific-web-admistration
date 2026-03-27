import { useState, useCallback } from 'react';
import { UsuariosService } from '../api/services/UsuariosService';
import { UserType } from '../types';
import { errorAlert, successAlert } from '../utils/utils';

export const useCrudUsuarios = () => {
    const [usuarios, setUsuarios] = useState<UserType[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const usuariosService = new UsuariosService();

    const getUsuarios = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await usuariosService.getAllUsuarios();
            if (!response.error) {
                setUsuarios(response.body);
            } else {
                setError("Error interno: " + response);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
        } finally {
            setLoading(false);
        }
    }, []);

    const addUsuario = useCallback(async (usuario: UserType) => {
        try {
            setLoading(true);
            setError(null);
            const response = await usuariosService.addUser(usuario);
            if (!response.error) {
                //await getUsuarios();
                setUsuarios((prev) => [...prev, response.body.data]);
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
    }, [getUsuarios]);

    const deleteUsuario = useCallback(async (id: number) => {
        try {
            setLoading(true);
            setError(null);
            const response = await usuariosService.deleteUsuario(id);
            if (!response.error) {
                setUsuarios((prev) => prev.filter((usuario) => usuario.id !== id));
                successAlert(response.body)
                //await getUsuarios();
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
    }, [getUsuarios]);

    return {
        usuarios,
        loading,
        error,
        getUsuarios,
        addUsuario,
        deleteUsuario,
    };
};
