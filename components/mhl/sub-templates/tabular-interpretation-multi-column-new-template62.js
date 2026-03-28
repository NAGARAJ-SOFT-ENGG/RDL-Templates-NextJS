
import DataSeperator from "@/utils/dataSeperator";
import React, { useEffect, useState } from "react";


export default function TabluarInterpretationMultiColumnNewTemplate62({ object, colSpan, style , tableStyle}) {

    if (object != undefined) {
        const { dataType, textDataList, tableDataList } = object
        const uncontrolledDataOneHTML = `<br />
        <strong>GeneXpert Ultra &ndash; </strong>Sensitivity and specificity<br />
        <strong>Cerebrospinal fluid : </strong>89% sensitivity, 91% specificity<br />
        <strong>Pleural fluid :</strong> 75% sensitivity, 87% specificity<br />
        <strong>Lymph node aspirate fluid :</strong> 70% sensitivity 99% specificity<strong><br />
        <br />
        Reference:</strong><br />
        1. Planning for country transitionto Xpert&reg; MTB/RIF Ultra Cartridges.<br />
        Available from - http://www.stoptb.org/wg/gli/assets/documents/gli_ultra.pdf<br />
        <br />
        2. Next-generation Xpert&reg; MTB/RIF Ultra assay recommended by WHO.<br />
        Available from - https://www.who.int/tb/features_archive/Xpert-Ultra/en/<br />
        <br />
        3. Technical Information Notexpert&reg; Mtb/Rif and Ultra. Stop TB Partnership Global Drug Facility.2019.<br />
        Available from - http://www.stoptb.org/assets/documents/gdf/drugsupply/Xpert_info_note.pdf<br />
        <br />
        <strong>Associated test:
        <ul>
            <li>AFB Culture</li>
        </ul>
        </strong>
        <ul>
            <li><strong>Line Probe Assay</strong></li>
        </ul>`;


        const controlledDataOneHTML = [
            `<strong>GeneXpert Ultra &ndash; </strong>Sensitivity and specificity<br />
      <strong>Cerebrospinal fluid :</strong> 89% sensitivity, 91% specificity<br />
      <strong>Pleural fluid :</strong> 75% sensitivity, 87% specificity<br />
      <strong>Lymph node aspirate fluid :</strong> 70% sensitivity, 99% specificity<br />
    `,
            `
      <strong>Reference:</strong><br />
      1. Planning for country transition to Xpert&reg; MTB/RIF Ultra Cartridges.<br />
      Available from - <a href="http://www.stoptb.org/wg/gli/assets/documents/gli_ultra.pdf">http://www.stoptb.org/wg/gli/assets/documents/gli_ultra.pdf</a><br />
      2. Next-generation Xpert&reg; MTB/RIF Ultra assay recommended by WHO.<br />
      Available from - <a href="https://www.who.int/tb/features_archive/Xpert-Ultra/en/">https://www.who.int/tb/features_archive/Xpert-Ultra/en/</a><br />
      3. Technical Information Note Xpert&reg; Mtb/Rif and Ultra. Stop TB Partnership Global Drug Facility, 2019.<br />
      Available from - <a href="http://www.stoptb.org/assets/documents/gdf/drugsupply/Xpert_info_note.pdf">http://www.stoptb.org/assets/documents/gdf/drugsupply/Xpert_info_note.pdf</a><br />
    `,
            `
      <strong>Associated test:</strong>
      <ul>
        <li><strong>AFB Culture</strong></li>
        <li><strong>Line Probe Assay</strong></li>
      </ul>
    `
        ];



        // Helper to normalize HTML for comparison
        const normalizeHTML = (html) => {
            if (html != null && html != undefined && html != ""){
            return html.replace(/\s+/g, " ").trim();
            }
        };


        return (
            <>
                {dataType && dataType.length > 0 && dataType.map((types, index) =>
                    <> {
                        types?.includes("text") &&
                            <>
                                {textDataList && textDataList.length > 0 && textDataList.length > 0 && textDataList.filter(t => t.type == types).map((item, index) =>
                                    <React.Fragment key={index}>
                                      
                                        {/* {item.data[0].Value !== null && <div className="" dangerouslySetInnerHTML={{ __html: `${item?.data[0].Value}` }} />} */}
                                        {normalizeHTML(item?.data[0].Value) === normalizeHTML(uncontrolledDataOneHTML) ? (
                                            controlledDataOneHTML.map((item, index) => (
                                                <tr key={index}>
                                                    <td colSpan={4} >
                                                        <div style={{ marginLeft: '0.35653in', paddingBottom: '6px', fontSize:'8.5pt' }} dangerouslySetInnerHTML={{ __html: item }} />
                                                    </td>
                                                </tr>))
                                        ) : (
                                            <DataSeperator htmlString={item?.data[0].Value} style={{}} colSpan={colSpan} />
                                        )}
                                    </React.Fragment>)}
                            </>
    }{
                            types?.includes("table") &&
                                <>
                                    {tableDataList && tableDataList.filter(t => t.type == types).length > 0 && tableDataList.filter(t => t.type == types).map((item, index) => (
                                        <React.Fragment key={index}>
                                            {item.header && item.header.length > 0 && 
                                                // th != "" &&
                                                <tr key={index}>
                                                    <td colSpan={colSpan} className="pt-2" style={style}>
                                                        <>
                                                            <table key={index} className=" table table-bordered border-dark" style={{...tableStyle ,margin:'0px', fontSize: "8.5pt", lineHeight: "16px" }}>
                                                                <thead>
                                                                    <tr>
                                                                    {item.header.map((th, index) => (
                                                                        <th style={{ width: `${100 / item.header.length}%` }} key={index}><div dangerouslySetInnerHTML={{ __html: `${th}` }} /></th>
                                                                    ))}
                                                                    </tr>
                                                                </thead>
                                                            </table>
                                                        </>

                                                    </td>
                                                </tr>
                                            }
                                            {item.row && item.row.length > 0 && item.row.map((r, index) => (
                                                <tr key={index}>
                                                    <td colSpan={colSpan} style={style}>
                                                        <>
                                                            <table key={index} className=" table table-bordered border-dark" style={{...tableStyle, marginBottom:'0', marginTop:'-1px', fontSize: "8.5pt", lineHeight: "16px" }}>
                                                                <tbody>
                                                                    <tr key={index}>
                                                                        {r && r.length > 0 && r.map((td, tdd) =>
                                                                            <td style={{ width: `${100 / item.header.length}%` }} key={tdd}>
                                                                                <div dangerouslySetInnerHTML={{ __html: `${td}` }} /></td>
                                                                        )}
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </>

                                                    </td>
                                                </tr>
                                            ))}
                                        </React.Fragment>
                                    ))}
                                </>
                                
                    }</>
                )}
            </>
        )
    } else {
        <></>
    }
}