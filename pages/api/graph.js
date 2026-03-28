import { getresulttrends } from '@/services/template139-service';
import { ChartJSNodeCanvas } from 'chartjs-node-canvas';
import ChartDataLabels from 'chartjs-plugin-datalabels';

export default async function handler(req, res) {
  try {
    const { pVisitId, orgId } = req.query;
    const [resultTrends] = await Promise.all([getresulttrends(pVisitId, orgId, "")]);

    if (!resultTrends) {
      return res.status(400).json({ error: 'resultTrends is required' });
    }

    const trendsData = Array.isArray(resultTrends) ? resultTrends : resultTrends.data || resultTrends;
    if (!Array.isArray(trendsData)) {
      return res.status(400).json({ error: 'Invalid resultTrends format' });
    }
    const investigationIds = trendsData.map(item => item.InvestigationID).filter((value, index, self) => self.indexOf(value) === index)

    const width = 700;
    const height = 300;
    const chartJSNodeCanvas = new ChartJSNodeCanvas({ width, height });

    const graphs = {};

    for (let invId  of investigationIds) {
      let data = trendsData.filter(v=>v.InvestigationID == invId)
      const labels = ['', ...data.map((item) => {
        const date = new Date(item.VisitDate);
        const day = date.getDate().toString().padStart(2, '0'); 
        const month = date.toLocaleString('en-GB', { month: 'short' }); 
        const year = date.getFullYear().toString().slice(-2); 
        return `${day}-${month}-${year}`;
      }), ''];
      const values = [null, ...data.map(i=>i.Value.replace(/,/g, ""))]
      console.log(data);
      
      let uomCode = data[0].UOMCode;
      const fullUOMCode = uomCode
      const name = data[0].NAME
      const configuration = {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label: name,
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
            legend: { display: false, position: 'top' },
            title: { display: false, text: `${name}` },
            datalabels: {
              display: true,
              color: 'black',
              font: { weight: 'normal', size: 24 },
              formatter: (value) => value.toLocaleString('en-US', { minimumFractionDigits: 0 }),
              anchor: 'center',
              align: 'bottom',
              offset: 8,
            },
          },
          scales: {
            x: {
              grid: {
                display: false,
                color: 'black',
                borderColor: 'black',
                borderWidth: 2,
                drawTicks: true,
                lineWidth: 2,
              },
              ticks: {
                color: 'black',
                font: {
                  size: 18,
                  weight: 'normal',
                },
                padding: 10,
              },
              title: {
                display: true,
                text: 'Visit Date',
                color: 'black',
                font: { size: 24, weight: 'normal' },
              },
            },
            y: {
              grid: {
                display: false,
                color: 'black',
                borderColor: 'black',
                borderWidth: 2,
              },
              title: {
                display: true,
                text: `Value (${fullUOMCode})`,
                color: 'black',
                font: { size: 24, weight: 'normal' },
              },
              ticks: {
                color: 'black',
                font: { size: 18, weight: 'normal' },
                callback: function (value) {
                  return value.toString().replace(/,/g, '');
                },
              },
              min: 0,
            },
          },
          responsive: false,
        },
        plugins: [ChartDataLabels],
      };

      graphs[name] = await chartJSNodeCanvas.renderToBuffer(configuration);
    }

    res.setHeader('Content-Type', 'application/json');
    res.json(
      Object.fromEntries(
        Object.entries(graphs).map(([name, buffer]) => [name, buffer.toString('base64')])
      )
    );
  } catch (error) {
    console.error('Error generating graphs:', error.message);
    res.status(500).json({ error: `Failed to generate graphs: ${error.message}` });
  }
}
