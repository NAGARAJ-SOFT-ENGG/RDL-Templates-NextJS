import React, { useRef, useState, useEffect } from 'react';
// import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const data = [
  {
    "NAME": "Haemoglobin (Hb)",
    "UOMCode": "gm/dL",
    "PatientVisitid": 59478492,
    "SequenceNo": 2,
    "Value": "14.5",
    "InvestigationID": 5322,
    "VisitDate": "2023-08-25",
  },
  {
    "NAME": "Haemoglobin (Hb)",
    "UOMCode": "gm/dL",
    "SequenceNo": 2,
    "VisitDate": "2023-08-28",
    "Value": "15.4",
    "InvestigationID": 5322,
    "PatientVisitid": 59547343,
  },
  {
    "NAME": "Haemoglobin (Hb)",
    "UOMCode": "gm/dL",
    "SequenceNo": 2,
    "PatientVisitid": 59660190,
    "InvestigationID": 5322,
    "Value": "14.1",
    "VisitDate": "2023-09-01",
  },
  {
    "NAME": "Haemoglobin (Hb)",
    "UOMCode": "gm/dL",
    "SequenceNo": 2,
    "InvestigationID": 5322,
    "Value": "15",
    "PatientVisitid": 67260731,
    "VisitDate": "2024-11-05",
  }
];

const labels = data.map((item) => item.VisitDate);
const values = data.map((item) => parseFloat(item.Value.replace(/,/g, "")));

const chartData = {
  labels: labels,
  datasets: [
    {
      label: 'Investigation Value',
      data: values,
      fill: false,
      borderColor: 'rgba(0, 0, 255, 1)',
      backgroundColor: '#fff',
      borderWidth: 1, 
      tension: 0.1,
      pointStyle: 'rect', 
      pointBorderColor: 'rgba(0, 0, 255, 1)', 
      pointBackgroundColor: 'rgba(0, 0, 255, 1)', 
      pointRadius: 2,
    
    },
  ],
};
// const chartOptions = {
//   responsive: true,
//   plugins: {
//     legend: {
//       display: true,
//       labels: {
//         color: 'black', // Ensure the labels are black
//       },
//     },
//     tooltip: {
//       enabled: true,
//     },
//   },
//   scales: {
//     x: {
//       grid: {
//         display: false, // Hide the grid for the X-axis
//       },
//       ticks: {
//         color: 'black', // Ensure the ticks are black
//       },
//     },
//     y: {
//       grid: {
//         display: false, // Hide the grid for the Y-axis
//       },
//       ticks: {
//         color: 'black', // Ensure the ticks are black
//       },
//     },
//   },
// };
// const chartOptions = {
//   responsive: true,
//   plugins: {
//     legend: {
//       display: true, // Ensure the legend is displayed
//       labels: {
//         color: 'black', // Legend text color
//         font: {
//           size: 12, // Adjust font size if needed
//         },
//       },
//       position: 'top', // Position the legend (top, bottom, left, right)
//     },
//     tooltip: {
//       enabled: true, // Enable tooltips
//     },
//   },
//   scales: {
//     x: {
//       title: {
//         display: true, // Display X-axis label
//         text: 'Visit Date', // X-axis label text
//         color: 'black', // Label color
//         font: {
//           size: 9, // Font size
//         },
//       },
//       grid: {
//         display: false, // Hide X-axis grid lines
//       },
//       ticks: {
//         color: 'black', // X-axis tick color
//       },
//     },
//     y: {
//       title: {
//         display: true, // Display Y-axis label
//         text: 'Investigation Value (gm/dL)', // Y-axis label text
//         color: 'black', // Label color
//         font: {
//           size: 9, // Font size
//         },
//       },
//       grid: {
//         display: false, // Hide Y-axis grid lines
//       },
//       ticks: {
//         color: 'black', // Y-axis tick color
//       },
//     },
//   },
//   layout: {
//     padding: {
//       top: 10,
//       right: 10,
//       bottom: 10,
//       left: 10,
//     },
//   },
// };

const chartOptions = {
  responsive: true,
  plugins: {
    legend: {
      display: false, 
      labels: {
        color: 'black', 
        font: {
          size: 5, 
        },
      },
      position: 'top', 
    },
    tooltip: {
      enabled: true, 
    },
  },
  scales: {
    x: {
      title: {
        display: true, 
        text: 'Visit Date', 
        color: 'black', 
        font: {
          size: 7, 
        },
      },
      grid: {
        display: false, 
      },
      ticks: {
        color: 'black', 
        font: {
          size: 5, 
        },
      },
    },
    y: {
      title: {
        display: true, 
        text: 'Investigation Value (gm/dL)', 
        color: 'black', 
        font: {
          size: 7, 
        },
      },
      grid: {
        display: false,
      },
      ticks: {
        color: 'black', 
        font: {
          size: 5, 
        },
      },
    },
  },
  layout: {
    padding: {
      top: 10,
      right: 10,
      bottom: 10,
      left: 10,
    },
  },
};



const Graph = () => {
  const chartRef = useRef(null);
  const [chartImage, setChartImage] = useState('');

  useEffect(() => {
    const generateImage = () => {
      if (chartRef.current?.canvas) {
        const canvas = chartRef.current.canvas;
        const image = canvas.toDataURL('image/png');
        setChartImage(image);
      }
    };

    const timeout = setTimeout(generateImage, 500);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <div style={{ color: 'black' }}>
      <p>Investigation Value Over Time</p>
      <div style={{ position: 'absolute', visibility: 'hidden', height: 0 }}>
        {/* <Line ref={chartRef} data={chartData} options={chartOptions} /> */}
      </div>
      {chartImage && <img src={chartImage} alt="Investigation Graph" />}
    </div>
  );
};

export {Graph};


// const Graph = () => {
//   const chartRef = useRef(null);
//   const [chartImage, setChartImage] = useState('');

//   useEffect(() => {
//     const generateImage = () => {
//       if (chartRef.current?.canvas) {
//         const canvas = chartRef.current.canvas;
//         const image = canvas.toDataURL('image/png'); 
//         setChartImage(image); 
//       }
//     };

//     const timeout = setTimeout(generateImage, 500);

//     return () => clearTimeout(timeout); 
//   }, []);

//   return (
//     <div style={{ color: 'black' }}>
//       <p>Investigation Value Over Time</p>
//       <div style={{ position: 'absolute', visibility: 'hidden', height: 0 }}>
//         <Line ref={chartRef} data={chartData} />
//       </div>
//       {chartImage && <img src={chartImage} alt="Investigation Graph" />}
//     </div>
//   );
// };

// export {Graph};
