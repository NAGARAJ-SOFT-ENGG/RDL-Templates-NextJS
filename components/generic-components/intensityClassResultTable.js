import React from 'react';

export default function IntensityClassResultTable() {
    const data = [
        { intensity: '0-7', class: '0', result: 'Negative' },
        { intensity: '8-14', class: '(+)', result: 'Borderline' },
        { intensity: '15-35', class: '+', result: 'Positive' },
        { intensity: '36-70', class: '++', result: 'Positive' },
        { intensity: '71-255', class: '+++', result: 'Strong Positive' },
    ];

    return (
        <div>
            <div><b>Interpretation:</b></div>
            <table className="col-12 table table-bordered border-1 border-dark">
                <thead>
                    <tr>
                        <th>Intensity</th>
                        <th>Class</th>
                        <th>Result</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr key={index}>
                            <td>{item.intensity}</td>
                            <td>{item.class}</td>
                            <td>{item.result}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
