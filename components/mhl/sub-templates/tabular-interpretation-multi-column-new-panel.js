
import React, { useEffect, useState } from "react";


export default function TabluarInterpretationMultiColumnNewPanel({ object, colSpan, tableNoHeader }) {

    if (object != undefined) {
        const { dataType, textDataList, tableDataList } = object

        return (
            <>
                {dataType && dataType.length > 0 && dataType.map((types, index) =>
                    <>{types?.includes("text") &&
                        <tr key={index}>
                            <td colSpan={colSpan}>
                                <div className="d-flex gap-1">
                                    <div className="col-3"></div>
                                    <div className="col">
                                        <div className="d-flex  flex-column gap-1 " style={{ fontSize: "9pt", lineHeight: "16px" }}>
                                            {textDataList && textDataList.length > 0 && textDataList.length > 0 && textDataList.filter(t => t.type == types).map((item, index) =>
                                                <React.Fragment key={index}>
                                                    {item.data[0].Value !== null && <div className="" dangerouslySetInnerHTML={{ __html: `${item?.data[0].Value}` }} />}
                                                </React.Fragment>)}
                                        </div>
                                    </div>
                                </div>
                            </td>
                        </tr>
                    }
                        {/* {types?.includes("table") &&
                            <>
                                {tableDataList && tableDataList.filter(t => t.type == types).length > 0 && tableDataList.filter(t => t.type == types).map((item, index) => {
                                    <>
                                        {item.header && item.header.length > 0 &&
                                            <tr key={index}>
                                                <td colSpan={colSpan}>
                                                    <div className="d-flex gap-1">
                                                        <div className="col-3"></div>
                                                        <div className="col">
                                                            <table key={index} className=" table table-bordered my-1 border-dark" style={{ fontSize: "8.5pt", lineHeight: "16px" }}>
                                                                <thead>
                                                                    <tr>
                                                                        {item.header && item.header.length > 0 && item.header.map((th, index) =>
                                                                            <th style={{ width: `${100 / item.header.length}%` }} key={index}><div dangerouslySetInnerHTML={{ __html: `${th}` }} /></th>
                                                                        )}
                                                                    </tr>
                                                                </thead>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>

                                        } {item.row && item.row.length > 0 &&
                                            <tr key={index}>
                                                <td colSpan={colSpan}>
                                                    <div className="d-flex gap-1">
                                                        <div className="col-3"></div>
                                                        <div className="col">
                                                            <table key={index} className=" table table-bordered my-1 border-dark" style={{ fontSize: "8.5pt", lineHeight: "16px" }}>
                                                                <tbody>
                                                                    {item.row && item.row.length > 0 && item.row.map((r, index) =>
                                                                        <tr key={index}>
                                                                            {r && r.length > 0 && r.map((td, tdd) =>
                                                                                <td style={{ width: `${100 / item.header.length}%` }} key={tdd}><div dangerouslySetInnerHTML={{ __html: `${td}` }} /></td>
                                                                            )}
                                                                        </tr>
                                                                    )}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>}
                                    </>

                                })}
                            </>
                        } */}
                        {types?.includes("table") &&
    <>
        {tableDataList && tableDataList.filter(t => t.type === types).length > 0 &&
            tableDataList.filter(t => t.type === types).map((item, index) => (
                <>
                
                    { !tableNoHeader && item.header && item.header.length > 0 &&
                        <tr key={`header-${index}`}>
                            <td colSpan={colSpan}>
                                <div className="d-flex gap-1">
                                    <div className="col-3"></div>
                                    <div className="col">
                                        <table key={`table-${index}`} className="table table-bordered my-0 border-dark" style={{ fontSize: "8.5pt", lineHeight: "16px" }}>
                                            <thead>
                                                <tr>
                                                    {item.header.map((th, headerIndex) =>
                                                        <th style={{ width: `${100 / item.header.length}%` }} key={`th-${headerIndex}`}>
                                                            <div dangerouslySetInnerHTML={{ __html: th }} />
                                                        </th>
                                                    )}
                                                </tr>
                                            </thead>
                                        </table>
                                    </div>
                                </div>
                            </td>
                        </tr>
                    }
                    {item.row && item.row.length > 0 &&
                    <>
                     {tableNoHeader && item.header && item.header.length > 0 &&
                        <tr key={`header-${index}`}>
                            <td colSpan={colSpan}>
                                <div className="d-flex gap-1">
                                    <div className="col-3"></div>
                                    <div className="col">
                                        <table key={`table-${index}`} className="table table-bordered my-0 border-dark" style={{ fontSize: "8.5pt", lineHeight: "16px" }}>
                                            <tbody>
                                                <tr>
                                                    {item.header.map((th, headerIndex) =>
                                                        <td style={{ width: `${100 / item.header.length}%` }} key={`th-${headerIndex}`}>
                                                            <div dangerouslySetInnerHTML={{ __html: th }} />
                                                        </td>
                                                    )}
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </td>
                        </tr>
                    }
                    {item.row.map((r, rowIndex) => (
                        <tr key={`row-${index}`}>
                            <td colSpan={colSpan}>
                                <div className="d-flex gap-1">
                                    <div className="col-3"></div>
                                    <div className="col">
                                        <table key={`table-row-${index}`} className="table table-bordered m-0 border-dark" style={{ fontSize: "8.5pt", lineHeight: "16px" }}>
                                            <tbody>
                                                
                                                    <tr key={`tr-${rowIndex}`}>
                                                        {r.map((td, tdIndex) =>
                                                            <td style={{ width: `${100 / item.header.length}%` }} key={`td-${tdIndex}`}>
                                                                <div dangerouslySetInnerHTML={{ __html: td }} />
                                                            </td>
                                                        )}
                                                    </tr>
                                                
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </td>
                        </tr>
                        ))}
                        </>
                    }
                </>
            ))
        }
    </>
}

                    </>
                )}
            </>
        )
    } else {
        <></>
    }
}