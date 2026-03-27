import { useState, useEffect } from 'react';
import { Chart } from 'primereact/chart';
import { GraficaDataType } from '../../types';

interface BarChartProps {
    data: GraficaDataType[];
}

export default function BarChart({ data }: BarChartProps) {
    const [chartData, setChartData] = useState({});
    const [chartOptions, setChartOptions] = useState({});
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
        const surfaceBorder = documentStyle.getPropertyValue('--surface-border');
        const diasMovil = ['Lun.', 'Mar.', 'Mie.', 'Jue.', 'Vie.', 'Sab.', 'Dom.'];

        const labels = data.map((item, index) => {
            if (isMobile && item.dia) {
                return diasMovil[index % 7];
            }
            return item.dia || item.semana || '';
        });
        const values = data.map(item => item.cantidad);

        const chartData = {
            labels,
            datasets: [
                {
                    label: 'Cantidad',
                    backgroundColor: documentStyle.getPropertyValue('--blue-500'),
                    borderColor: documentStyle.getPropertyValue('--blue-500'),
                    data: values,
                    borderRadius: 10,
                    barThickness: 20, 
                }
            ]
        };

        const options = {
            maintainAspectRatio: false,
            aspectRatio: 0.7,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: textColor,
                        usePointStyle: true,
                        pointStyle: 'circle',
                        padding: 20
                    },
                    padding: {
                        top: 20,
                        bottom: 20
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: textColorSecondary,
                        font: {
                            weight: 500
                        }
                    },
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                },
                y: {
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                }
            },
            layout: {
                padding: {
                    bottom: 30
                }
            }
        };

        setChartData(chartData);
        setChartOptions(options);
    }, [data, isMobile]);

    return (
        <div className="md:w-full w-full">
            <Chart type="bar" data={chartData} options={chartOptions} />
        </div>
    );
}