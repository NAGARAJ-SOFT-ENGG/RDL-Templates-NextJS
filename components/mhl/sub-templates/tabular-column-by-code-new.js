import DataSeperatorForPanel from "@/utils/dataSeperator-for-panel";
import React from "react";
 
export default function TabularColumnByCodeNew({ object, colSpan }) {
    const { dataType, header, row, textData } = object;
 
    // Check if any textData contains the specific string
    const isProportionIntensityTable = textData?.some(item =>
        item.Value == '<u><b><font size="2" face="Arial"><font size="2" face="Arial"><br />\nPROPORTION &amp; INTENSITY SCORING -&nbsp;ALLRED SCORE</font></font></b></u>'
        || item.Value == '<p><strong><u>PROPORTION &amp; INTENSITY SCORING -&nbsp;ALLRED SCORE</u></strong></p>'
        || item.Value == "<u><strong>PROPORTION &amp; INTENSITY SCORING -&nbsp;ALLRED SCORE</strong></u>"
    );
 
    return (
        <>
            {dataType && dataType.length > 0 && dataType.map((types, index) =>
                <> {
                    types?.includes("text") &&
                    <>
                        {textData && textData.length > 0 && textData.filter(t => t.Type == types).map((item, index) =>
                            <React.Fragment key={index}>
                                <DataSeperatorForPanel htmlString={item?.Value} style={{}} colSpan={4} />
                            </React.Fragment>)}
                    </>
                }
            {types?.includes("table") &&
                <tr key={index}>
                    <td colSpan={colSpan}>
                        <div className="d-flex gap-1">
                            <div className="col-3"></div>
                            <div className="col">
                               
                                    <table className="tr table table-bordered border-dark " style={{ verticalAlign: 'top', fontSize: "9pt", lineHeight: '16px', tableLayout: 'fixed', width: isProportionIntensityTable ? "75%" : "100%" }}>
                                        <thead>
                                            <tr>
                                                {header && header.length > 0 && header.map((th, index) =>
                                                    <th key={index} className="fw-normal py-1 text-center " style={{ verticalAlign: 'top', fontSize: "9pt ", width: `${100 / header.length}%` }}>{th}</th>
                                                )}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {row && row.length > 0 && row.map((r, index) =>
                                                <tr key={index}>
                                                    {r && r.length > 0 && r.map((td, index) =>
                                                        <td key={index} className="lh-1 py-1 text-center" style={{ fontSize: "9pt", width: `${100 / r.length}%` }}>{td}</td>
                                                    )}
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                               
                            </div>
                        </div>
                    </td>
                </tr>
}
                </>
            )}
        </>
    );
}