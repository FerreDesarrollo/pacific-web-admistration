interface BotonGuardarProps {
    onSubmit : () => void,
    submitLabel: string,
}
export default function BotonGuardar({onSubmit, submitLabel}:BotonGuardarProps) {
  return (
    <button onClick={onSubmit} className='w-1/5 p-4 bg-appBase-600 text-white hover:bg-appBase-800 transition-all duration-300 ease-in-out rounded-lg font-bold'>
      {submitLabel}
    </button>
  )
}
