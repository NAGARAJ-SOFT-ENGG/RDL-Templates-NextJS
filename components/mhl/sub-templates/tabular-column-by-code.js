
import React, { useEffect, useState } from "react";


export default function TabularColumnByCode({ pVisitId, orgId, code, type,data }) {
    let dataType = data && data.length > 0 && data.map(item => item.Type).filter((value, index, self) => {
        return self.indexOf(value) === index;
    })
    const [headers, setHeaders] = useState([])
    const [rows, setRows] = useState([])

    function extractTableData() {
        let header = [];
        let rows = [];

        data.forEach(item => {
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
      // eslint-disable-next-line
    }, [data,code])
    
    return (
        <>
            {dataType && dataType.length > 0 && dataType.map((types, index) =>
                <React.Fragment key={index}>
                    {types?.includes("text") &&
                        <div className="tr d-flex flex-column gap-1 text-start pb-2" style={{ fontSize: "9pt !important", lineHeight: "16px" }}>
                            {data && data.length > 0 && data.filter(t => t?.Type?.includes("text")).map((item, index) =>
                                <div key={index}><div className="fs-9pt" dangerouslySetInnerHTML={{ __html: `${item?.Value}` }} /></div>
                            )}
                        </div>
                    }
                    {types?.includes("table") && <table className=" tr table table-bordered my-1 border-dark" style={{ fontSize: "13px" }}>
                        <thead>
                            <tr>
                                {headers && headers.length > 0 && headers.map((th,index) =>
                                    <th key={index} className=" fw-normal py-1">{th}</th>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {rows && rows.length > 0 && rows.map((row, index) =>
                                <tr key={index}>
                                    {row && row.length > 0 && row.map((td, index) =>
                                        <td key={index} className="lh-1 py-1">{td}</td>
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