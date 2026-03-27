import Swal from "sweetalert2";

export const API_BASE = import.meta.env.VITE_BACKEND_URL

export const errorAlert = (text: string) => {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: `${text}`,
    });
};

export const successAlert = (text: string) => {
    Swal.fire({
      title: 'Éxito!',
      text: `${text}`,
      icon: 'success',
    });
};

export const confirmAlert = (text: string, confirmText: string = "Aceptar", cancelText: string = "Cancelar") => {
    return Swal.fire({
        title: 'Confirmar',
        text: `${text}`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: confirmText,
        cancelButtonText: cancelText,
    });
}

export const infoAlert  = (text : string) => {
    Swal.fire({
        title : 'Información',
        text: `${text}`,
        icon: 'info',
        confirmButtonText: 'Aceptar',
        cancelButtonText: 'Cancelar',
    });
}


 

