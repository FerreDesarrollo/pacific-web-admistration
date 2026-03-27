import React, { useState } from "react";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { Password } from 'primereact/password';
import ModalLoading from "../../common/ModalLoading";
import { errorAlert } from "../../../utils/utils";
import { UserType } from "../../../types";
import DoubleButton from "../../common/DoubleButton";

interface AddUsuarioModalProps {
  isVisible: boolean;
  onClose: () => void;
  onAdd: (newUser: UserType) => void;
}

export default function AddUsuarioModal({ isVisible, onClose, onAdd }: AddUsuarioModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<UserType>({
    name: '',
    username: '',
    password: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      onAdd(formData);
      onClose();
    } catch (error) {
      console.error("Error:", error);
      errorAlert("Error al crear usuario");
    } finally {
      setIsLoading(false);
    }
  };

  const resetData = () => {
    setFormData({
      name: '',
      username: '',
      password: ''
    });
    onClose();
  }

  return (
    <Dialog
      draggable={false}    
      visible={isVisible}
      onHide={resetData}
      header="Agregar nuevo usuario"
      modal
      className="w-[90%] md:w-[40%]"
    >
      <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="name">Nombre</label>
          <InputText
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full h-14 border p-3"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="username">Usuario</label>
          <InputText
            id="username"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            className="h-14 border p-3"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="password">Contraseña</label>
          <Password
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            toggleMask
            required
          />
        </div>

        <DoubleButton
          type="submit"
          onCancel={resetData}
        />
      </form>
      <ModalLoading isLoading={isLoading} />
    </Dialog>
  );
}
