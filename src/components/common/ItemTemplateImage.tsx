
interface ItemTemplateImageProps {
    file : any,
    img : string | null
}
export default function ItemTemplateImage({file,img}:ItemTemplateImageProps) {
    return (
        <div className="flex justify-between items-start flex-col">
          <div className="flex items-center">
            <img
              alt={file.name}
              role="presentation"
              src={URL.createObjectURL(file)}
              width={50}
              className="mr-3"
            />
            <span>{file.name}</span>
          </div>
          <div className="text-xs mt-8">
            {img ? (
              <span className="bg-green-500 p-2 text-white rounded-lg ">Imagen cargada</span>
            ) : (
              <span className="text-white font-bold bg-red-500 p-2 rounded-lg">Imagen no cargada</span>
            )}
          </div>
        </div>
    );
}
