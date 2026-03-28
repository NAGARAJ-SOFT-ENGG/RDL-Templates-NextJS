import DataSeperatorBasedOnBreak from "@/utils/dataSperatorBasedOnBreak";
import React, { useEffect, useState } from "react";
 
 
export default function TabluarInterpretationMultiColumnBasedBreakTag({ object, colSpan, style, tableStyle,classNameDSBT, td }) {
 
    if (object != undefined) {
        const { dataType, textDataList, tableDataList } = object
        
        return (
            <>
                {dataType && dataType.length > 0 && dataType.map((dt, index) =>
                    <React.Fragment key={index}>
                        {dt?.includes("text") && <>
                            {textDataList && textDataList.length > 0 && textDataList.length > 0 && textDataList.filter(t => t.type == dt).map((item, index) =>
                                <React.Fragment key={index}>
                                    <DataSeperatorBasedOnBreak td={td} classNameDSBT={classNameDSBT} htmlString={item?.data[0].Value} style={style} tableStyle={tableStyle} colSpan={colSpan} />
                                </React.Fragment>)}
                        </>}
                        {dt?.includes("table") && <>
                            {/* {dataType && dataType.length > 0 && dataType.map((types, index) => */}
                                <tr key={index}>
                                    {td && <td></td>}
                                    <td colSpan={colSpan} style={style}>
                                        {dt?.includes("table") &&
                                            tableDataList && tableDataList.filter(t => t.type == dt).length > 0 && tableDataList.filter(t => t.type == dt).map((item, index) =>
                                                <table key={index} className=" table table-bordered my-1 border-dark" style={{ fontSize: "8.5pt", lineHeight: "16px",...tableStyle }}>
                                                    <thead>
                                                        <tr>
                                                            {item.header && item.header.length > 0 && item.header.map((th, index) =>
                                                                <th style={{ width: `${100 / item.header.length}%` }} key={index}><div dangerouslySetInnerHTML={{ __html: `${th}` }} /></th>
                                                            )}
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {item.row && item.row.length > 0 && item.row.map((r, index) =>
                                                            <tr key={index}>
                                                                {r && r.length > 0 && r.map((td, tdd) =>
                                                                    <td style={{ width: `${100 / item.header.length}%` }} key={tdd}><div dangerouslySetInnerHTML={{ __html: `${td}` }} /></td>
                                                                )}
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>)
                                        }
                                    </td>
                                </tr>
                            {/* )} */}
                        </>}
                    </React.Fragment>)}
            </>
        )
    } else {
        <></>
    }
}