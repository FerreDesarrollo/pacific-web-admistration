import  { useState, useEffect } from 'react';
import { Chart } from 'primereact/chart';
import { GraficaPastelDataType } from '../../types';


interface PastelChartProps {
    data: GraficaPastelDataType[];
}

export default function PastelChart({data}: PastelChartProps) {
    const [chartData, setChartData] = useState({});
    const [chartOptions, setChartOptions] = useState({});
    useEffect(() => {
        const documentStyle = getComputedStyle(document.documentElement);
        const chartData = {
            datasets: [
                {
                    data: data.map(item => item.total_cantidad),
                    backgroundColor: [
                        documentStyle.getPropertyValue('--blue-600'), 
                        documentStyle.getPropertyValue('--blue-500'), 
                        documentStyle.getPropertyValue('--blue-400')
                    ],
                    hoverBackgroundColor: [
                        documentStyle.getPropertyValue('--blue-500'), 
                        documentStyle.getPropertyValue('--blue-400'), 
                        documentStyle.getPropertyValue('--blue-300')
                    ],
                    spanGaps: true
                }
            ],
            labels: data.map(item => item.categoria),

        };
        const options = {
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        boxHeight: 10,
                        boxWidth: 10
                    },
                    margin: {
                        top: 30
                    }
                }
            },
            spanGaps: true 
        };

        setChartData(chartData);
        setChartOptions(options);
    }, [data]);

    if (data.length <= 0 ) return <div className='text-center text-black/80'>No hay datos disponibles</div>

    return (
        <div className="w-full flex justify-center justify-items-center">
            <Chart type="pie" data={chartData} options={chartOptions}/>
        </div>
    )
}
