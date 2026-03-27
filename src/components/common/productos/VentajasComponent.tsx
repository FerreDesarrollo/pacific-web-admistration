import { VentajasProductoType } from "../../../types"
import { Accordion, AccordionTab } from 'primereact/accordion';


interface VentajasComponentProps {
  ventajas : VentajasProductoType[]
}

export default function VentajasComponent({ventajas} : VentajasComponentProps) {
  return (
    <div className="text-justify mt-28 border-t-2 border-appBase-black pt-16">
        <h1 className="text-4xl font-bold">Ventajas</h1>

        <div className="mt-12 mb-12">
          <Accordion activeIndex={1}>
            {ventajas.map(item => item.text != '' &&(
            <AccordionTab header={item.title} className="bg-white" style={{backgroundColor : 'white'}}>
              <p className="m-0">
                {item.text}
              </p>
            </AccordionTab>
            ))}
        </Accordion>

        </div>
    </div>
  )
}
