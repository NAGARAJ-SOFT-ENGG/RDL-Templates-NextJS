import { getGroupLevelGttReportForGraphPKG } from '@/services/template130-service';
import { ChartJSNodeCanvas } from 'chartjs-node-canvas';

export default async function handler(req, res) {
  try {
    const { pVisitId, orgId, templateId, invId } = req.query;
    const [gttReportPkg] = await Promise.all([getGroupLevelGttReportForGraphPKG(pVisitId, orgId, templateId, invId)]);
    if (!gttReportPkg) {
      return res.status(400).json({ error: 'gttReportPkg is required' });
    }
    const trendsData = Array.isArray(gttReportPkg) ? gttReportPkg : gttReportPkg.data || gttReportPkg;
    if (!Array.isArray(trendsData)) {
      return res.status(400).json({ error: 'Invalid gttReportPkg format' });
    }
    const width = 700;
    const height = 300;
    const chartJSNodeCanvas = new ChartJSNodeCanvas({ width, height });
    const graphs = {};
    const labels = [];
    const values = [];
    for (const item of trendsData) {
      const { Time, Blood } = item;

      if (!Time || !Blood || isNaN(parseFloat(Blood))) continue;
      labels.push(Time); 
      values.push(parseFloat(Blood)); 
    }
    if (labels.length === 0 || values.length === 0) {
      return res.status(400).json({ error: 'No valid data available for graph' });
    }
    const configuration = {
      type: 'line',
      data: {
        labels, 
        datasets: [
          {
            label: 'Patient Value',
            data: values, 
            borderColor: 'rgba(0, 0, 251, 1)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderWidth: 4,
            tension: 0,
            pointStyle: 'rect',
            pointRadius: 6,
            pointBorderColor: 'rgba(0, 0, 251, 1)',
            pointBackgroundColor: 'rgba(0, 0, 251, 1)',
          },
        ],
      },
      options: {
        plugins: {
          legend: {
            display: false,
            labels: {
              font: {
                weight: 'bold', 
                color:'black',
                size:18
              },
             
            },
           
          },

        },
        scales: {
          x: {
            grid: {
              display: false, color: 'black',
              borderColor: 'black',
              borderWidth: 2,
              drawTicks: true,
              color: 'gray',
              lineWidth: 2,
            },

            ticks: {
              color: 'black',
              font: {
                size: 18,
                weight: 'normal',
              },
              padding: 10,
              align: 'center',
             
            },
            title: {
              display: true,
              text: 'Time',
              color: 'black',
              font: { size: 24, weight: 'normal' },
            },
            offset: true,
            axisLine: {
              show: true,
              lineColor: 'black',
              lineWidth: 2,
            },
          },
          y: {
            grid: {
              display: true,
              color: '#C0C0C0',
              borderColor: 'black',
              borderWidth: 2,
            },

            title: {
              display: true,
              text: "Levels",
              color: 'black',
              font: { size: 24, weight: 'normal' },
            },
            axisLine: {
              show: true,
              lineColor: 'black',       
              lineWidth: 2,              
            },
            ticks: {
              color: 'black',
              font: { size: 18, weight: 'bold' },
              stepSize: 2,
            },
            min: 0,
            // max: Math.max(...values) + 3.5, // Dynamically set max value based on the data, adding extra space

          },
        },
        responsive: false,
      },
    };
    const graphBuffer = await chartJSNodeCanvas.renderToBuffer(configuration);
    res.setHeader('Content-Type', 'application/json');
    res.json({ graph: graphBuffer.toString('base64') });
  } catch (error) {
    console.error('Error generating graphs:', error.message);
    res.status(500).json({ error: `Failed to generate graphs: ${error.message}` });
  }
}
