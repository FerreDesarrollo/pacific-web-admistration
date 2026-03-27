import { MdDelete } from 'react-icons/md'
import { FaEdit, FaEye } from 'react-icons/fa'

interface ActionsButtonProps {
    type?: 'delete' | 'edit' | 'view';
    onClick?: () => void;
}

export default function ActionsButton({ type, onClick }: ActionsButtonProps) {
  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  const getButtonConfig = () => {
    switch (type) {
      case 'delete':
        return {
          icon: <MdDelete />,
          className: "border rounded-full p-4 text-red-400 border-red-300 hover:text-red-600 hover:border-red-500 hover:bg-red-50 transition-all duration-300 ease-in-out"
        };
      case 'edit':
        return {
          icon: <FaEdit />,
          className: "border rounded-full p-4 text-gray-600 hover:text-gray-800 border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 ease-in-out"
        };
      case 'view':
        return {
          icon: <FaEye />,
          className: "border rounded-full p-4 text-blue-400 border-blue-300 hover:text-blue-600 hover:border-blue-500 transition-all duration-300 ease-in-out"
        };
      default:
        return {
          icon: <FaEye />,
          className: "border rounded-full p-4 text-gray-400 border-gray-300 hover:text-gray-600 hover:border-gray-500 transition-all duration-300 ease-in-out"
        };
    }
  };

  const config = getButtonConfig();

  return (
    <button 
      className={config.className}
      onClick={handleClick}
    >
      {config.icon}
    </button>
  );
}
