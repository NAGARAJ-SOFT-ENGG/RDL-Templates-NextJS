import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const BloodChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data}>
        {/* X-Axis */}
        <XAxis
          dataKey="Time"
          tick={{ fontSize: 8, fontFamily: 'Trebuchet MS' }}
          angle={-45}
        />

        {/* Y-Axis */}
        <YAxis
          label={{ value: 'Levels', angle: -90, position: 'insideLeft', fontSize: 8, fontFamily: 'Trebuchet MS' }}
          tick={{ fontSize: 8 }}
        />

        {/* Cartesian Grid */}
        <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />

        {/* Tooltip */}
        <Tooltip />

        {/* Legend */}
        {/* <Legend
          layout="horizontal"
          verticalAlign="top"
          align="right"
        /> */}

        {/* Data Markers (no line) */}
        <Line
          type="monotone"
          dataKey="Patient Value"
          stroke="none"
          dot={{ stroke: 'blue', strokeWidth: 2 }}
        />
        <Line
          type="monotone"
          dataKey="Cut-Off Value"
          stroke="none"
          dot={{ stroke: '#fa4706', strokeWidth: 2 }}
        />

      </LineChart>
    </ResponsiveContainer>

  );
};

export default BloodChart;
