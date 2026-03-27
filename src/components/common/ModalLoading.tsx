import logo from '../../../public/logo.png';

interface ModalLoadingProps {
  isLoading: boolean;
}

export default function ModalLoading({ isLoading }: ModalLoadingProps) {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 modalLoading">
      <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col items-center">
        <img
          src={logo}
          alt="Loading Logo"
          className="w-[200px] h-8 animate-pulse"
        />
        {/* Spinner de carga */}
        <div className="mt-12 w-12 h-12 border-4 border-t-4 border-gray-200 border-t-appBase-950 rounded-full animate-spin"></div>
      </div>
    </div>
  );
}