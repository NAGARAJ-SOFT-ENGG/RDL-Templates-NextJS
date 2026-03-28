
import React, { useEffect, useState } from "react";


export default function TabluarInterpretationMultiColumn({ data, pVisitId, orgId, id, type }) {

    data = data[0]?.data
    // const { dataset1 } = useTablularInterpretationMultiColumn({ pVisitId, orgId, id, type })
    let dataType = data && data.length > 0 && data.map(item => item.Type).filter((value, index, self) => {
        return self.indexOf(value) === index;
    })
    const [headers, setHeaders] = useState([])
    const [rows, setRows] = useState([])

    function extractTableData() {
        let header = [];
        let rows = [];
        data && data.length > 0 && data.forEach(item => {
            if (item.Type === "table1") {
                let rowNo = parseInt(item.RowNo);
                let colNo = parseInt(item.ColumnNo);

                if (rowNo === 1) {
                    if (!header[colNo - 1]) {
                        header[colNo - 1] = item.Value;
                    }
                } else {
                    if (!rows[rowNo - 2]) {
                        rows[rowNo - 2] = [];
                    }
                    rows[rowNo - 2][colNo - 1] = item.Value;
                }
            }
        });
        setHeaders(header)
        setRows(rows)
    }

    useEffect(() => {
        if (data && data.length > 0) {
            extractTableData()
        }
        //eslint-disable-next-line
    }, [data])
    
    return (
        <>
            {dataType && dataType.length > 0 && dataType.map((types, index) =>
                <React.Fragment key={index}>
                    {types?.includes("text") && <div className="d-flex  flex-column gap-1 " style={{ fontSize: "12px" }}>
                        {data && data.length > 0 && data.filter(t => t.Type == types).slice(0, 1).map((item, index) =>
                            <React.Fragment key={index}>
                                {item.Value !== null && <div dangerouslySetInnerHTML={{ __html: `${item?.Value.replace("<br />", "")}` }} />}
                            </React.Fragment>)}
                    </div>}
                    {types?.includes("table") && <table className=" table table-bordered my-1 border-dark" style={{ fontSize: "12px" }}>
                        <thead>
                            <tr>
                                {headers && headers.length > 0 && headers.map((th, index) =>
                                    <th key={index}><div dangerouslySetInnerHTML={{ __html: `${th}` }} /></th>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {rows && rows.length > 0 && rows.map((row, index) =>
                                <tr key={index}>
                                    {row && row.length > 0 && row.map((td, tdd) =>
                                        <td key={tdd}><div dangerouslySetInnerHTML={{ __html: `${td}` }} />{td}</td>
                                    )}
                                </tr>
                            )}
                        </tbody>
                    </table>
                    }

                </React.Fragment>)}
        </>
    )
}