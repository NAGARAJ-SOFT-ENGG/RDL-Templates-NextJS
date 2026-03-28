
import DataSeperator from "@/utils/dataSeperator";
import React, { useEffect, useState } from "react";


export default function TabluarInterpretationMultiColumnNewTemplate110({ object, colSpan, style , tableStyle}) {

    if (object != undefined) {
        const { dataType, textDataList, tableDataList } = object
        const uncontrolledDataOneHTML = `<br />
        "<p>The CAG repeat expansion in Atrophin-1/ATN1 gene in DRPLA is determined by PCR and Capillary Electrophoresis on DNA sequencer followed by Fragment Analysis using GeneMapper software.<br />\n<br />\n<strong>Interpretation: </strong><br />\nNormal alleles: 7-35 CAG repeats<br />\nAbnormal alleles: 49-93 CAG repeats\n<strong>Clinical Background :</strong></p><br />
        <ul><li>Dentatorubropallidoluysian atrophy (DRPLA) is an autosomal dominant neurodegenerative disease characterized by a variable combination of progressive ataxia, epilepsy, myoclonus, choreoathetosis and dementia.</li>\n    <li>The DRPLA mutation is most prevalent in Japan, but several families of non-Japanese ancestry have been identified. Although rare, DRPLA has been identified in other populations including Europe and North America.</li>\n    <li>It is caused by a defect (CAG repeat expansion) in DRPLA gene, also called atrophin-1 (ATN1). This trinucleotide repeat is polymorphic in the general population, with the number of repeats ranging from 7 to 35. In affected individuals the CAG expansion ranges from 48 to 93 repeats.</li>\n    <li>As with other trinucleotide repeat disorders, anticipation is frequently observed, and larger CAG expansions are associated with earlier onset and a more severe and rapid clinical course.</li>\n</ul><br />
        <strong>Indications for Testing:</strong><br />
        <ul>\n    <li>Molecular confirmation of a diagnosis of DRPLA for symptomatic patients</li>\n    <li>Predictive testing for individuals with a family history of DRPLA and a documented expansion in the ATN1 gene in an affected family member</li>\n</ul><br />
        <strong>Note: </strong>This test has been developed and its performance is validated at Metropolis Healthcare Ltd.<br />
        <strong>Limitation of the Assay: </strong>Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due selection of inappropriate specimens and contamination during specimen collection.<br />
        <strong>References:</strong>\n<ul>\n    <li>Sunami et al., 2011, AJNR Am J Neuroradiol 32:109 &ndash;14</li>\n    <li>Tsuji et al., 2012, Handb Clin Neurol., 103:587-94</li>\n    <li>Veneziano et al., 2014, Journal of Human Genetics, 59, 153&ndash;157</li>\n</ul>"`;


        const controlledDataOneHTML = [
            `<p>The CAG repeat expansion in Atrophin-1/ATN1 gene in DRPLA is determined by PCR and Capillary Electrophoresis on DNA sequencer followed by Fragment Analysis using GeneMapper software.<br />\n<br />\n<strong>Interpretation: </strong><br />\nNormal alleles: 7-35 CAG repeats<br />\nAbnormal alleles: 49-93 CAG repeats<br />\n<br />\n<strong>Clinical Background :</strong></p><br />
        <ul><li>Dentatorubropallidoluysian atrophy (DRPLA) is an autosomal dominant neurodegenerative disease characterized by a variable combination of progressive ataxia, epilepsy, myoclonus, choreoathetosis and dementia.</li>\n    <li>The DRPLA mutation is most prevalent in Japan, but several families of non-Japanese ancestry have been identified. Although rare, DRPLA has been identified in other populations including Europe and North America.</li>\n    <li>It is caused by a defect (CAG repeat expansion) in DRPLA gene, also called atrophin-1 (ATN1). This trinucleotide repeat is polymorphic in the general population, with the number of repeats ranging from 7 to 35. In affected individuals the CAG expansion ranges from 48 to 93 repeats.</li>\n    <li>As with other trinucleotide repeat disorders, anticipation is frequently observed, and larger CAG expansions are associated with earlier onset and a more severe and rapid clinical course.</li>\n</ul><br />
        <strong>Indications for Testing:</strong><br />
        <ul>\n    <li>Molecular confirmation of a diagnosis of DRPLA for symptomatic patients</li>\n    <li>Predictive testing for individuals with a family history of DRPLA and a documented expansion in the ATN1 gene in an affected family member</li>\n</ul><br />
        <strong>Note: </strong>This test has been developed and its performance is validated at Metropolis Healthcare Ltd.<br />
        <strong>Limitation of the Assay: </strong>Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due selection of inappropriate specimens and contamination during specimen collection.<br />
    `,
            `
             <strong>References:</strong>\n<ul>\n    <li>Sunami et al., 2011, AJNR Am J Neuroradiol 32:109 &ndash;14</li>\n    <li>Tsuji et al., 2012, Handb Clin Neurol., 103:587-94</li>\n    <li>Veneziano et al., 2014, Journal of Human Genetics, 59, 153&ndash;157</li>\n</ul>"

    `,
          
        ];



        // Helper to normalize HTML for comparison
        const normalizeHTML = (html) => {
            if (html != null && html != undefined && html != "") {
                // Remove unwanted <br> tags and newline characters
                return html.replace(/<br\s*\/?>/g, '') // Remove <br> tags
                           .replace(/\n+/g, ' ')          // Remove newline characters
                           .replace(/\s+/g, ' ')          // Replace multiple spaces with a single space
                           .trim();                       // Trim leading and trailing spaces
            }
            return '';
        };
        


        return (
            <>
                {dataType && dataType.length > 0 && dataType.map((types, index) =>
                    <> {
                        types?.includes("text") &&
                            <>
                                {textDataList && textDataList.length > 0 && textDataList.length > 0 && textDataList.filter(t => t.type == types).map((item, index) =>
                                    <React.Fragment key={index}>
                                        {/* {console.log(item?.data[0].Value)} */}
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