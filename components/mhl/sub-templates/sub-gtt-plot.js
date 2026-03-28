import React from 'react';
import { Chart as ChartJS, Title, Tooltip, LineElement, LinearScale, CategoryScale, PointElement } from 'chart.js';

ChartJS.register(
    Title,
    Tooltip,
    LineElement,
    LinearScale,
    CategoryScale,
    PointElement
);

const parseBloodLevel = (bloodData) => {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(bloodData, "text/xml");
    const bloodValue = xmlDoc.querySelector("Blood")?.textContent;
    return bloodValue;
};

const SubGttPlot = ({data}) => {
    const transformedData = data && data.length > 0 && data
        .map((item, index) => {
            const bloodValue = parseBloodLevel(item.Blood);
            if (bloodValue === "Absent") return null;
            return { x: index + 1, y: parseFloat(bloodValue) };
        })
        .filter(item => item !== null);

    const chartData = {
        datasets: [
            {
                label: 'Blood Glucose Levels',
                data: transformedData,
                backgroundColor: 'blue',
                borderColor: 'blue',
                borderWidth: 2,
                pointRadius: 2,
                fill: false,
                tension: 0.1 
            }
        ]
    };

    const options = {
        responsive: true,
        scales: {
            x: {
                type: 'linear',
                title: {
                    display: true,
                    text: 'Time'
                },
                min: 0, // Ensure the x-axis starts at 0
                max: data.length, // Extend the x-axis to accommodate "2 Hr"
                ticks: {
                    stepSize: 1,
                    callback: (value, index) => {
                        if (value === 0) return ''; // No label for 0 to ensure the axis label isn't cluttered
                        return data[index]?.Time || ''; // Offset by 1 to match the shifted x values
                    }
                },
                grid: {
                    display: false, // Hide vertical grid lines
                }
            },
            y: {
                min: 0,
                max: 6,
                ticks: {
                    stepSize: 2,
                    callback: (value) => value % 2 === 0 ? value : '',
                },
                title: {
                    display: true,
                    text: 'Blood Glucose (mmol/L)'
                }
            }
        }
    };

    return (
        <div>
            {(data && data.length > 0 && data[0].PackageName !== null) ?
            <h5>{ data[0].PackageName + " Chart" }</h5>
            :
            <h5>Chart</h5>
            }
            {/* <Line data={chartData} options={options} /> */}
        </div>
    );
};

export default SubGttPlot;
