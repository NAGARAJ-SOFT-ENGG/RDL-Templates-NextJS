import Notes from "@/components/mhl/notes";
import { Page } from "@/components/mhl/page";
import { PageWithoutTable } from "@/components/mhl/pageWithoutTable";
import TabluarInterpretationMultiColumnBasedBreakTag from "@/components/mhl/sub-templates/tabular-interpretation-based-break-tag";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import Tr from "@/components/mhl/table-row";
import { getCommonAccessionNumberForPageBreak, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getDataset1 } from "@/services/microbiology1";
import { getCulturePendingInv, getDataset3, getInvestigationValuesReportForMicroScopy, getSensitivityReportV2, getStatinReportV2, getSubDataset1 } from "@/services/sub-microbiology1";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import StringSplitter from "@/utils/stringSplitter";
import { convertInterpretation, convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
import sharp from "sharp";
/**
 *
 * template No   : 84
 * template name : MicroBiology1
 *
 */

export default function Template84({ accessionData }) {

    function addLineBreaks(data) {
        let firstNumber = true;

        return data.replace(/(\d+\.\s)/g, (match) => {
            if (firstNumber) {
                firstNumber = false;
                return match;
            }
            return `<br/>${match}`;
        });
    }
    
    return (
        <>
            {accessionData && accessionData.length > 0 && accessionData.map((accessionDataItem, accessionDataIndex) => (
                <React.Fragment key={accessionDataIndex}>
                    {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map(t => t.ParentPageNumber).filter((value, index, self) => {
                        return self.indexOf(value) === index;
                    }).sort().map((parentPageNumber, ppIndex) =>
                        <React.Fragment key={ppIndex}>
                            {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map(t => t.ChildPageNumber).filter((value, index, self) => {
                                return self.indexOf(value) === index;
                            }).sort().map((childPageNumber, cpIndex) =>
                                <PageWithoutTable key={cpIndex} noHeader stationary={accessionDataItem.stationary} templateId={84} data={accessionDataItem.patientDetails[0]} imageData={accessionDataItem.orgs} orgs={accessionDataItem.orgs} nablData={accessionDataItem.nablData} barcode={accessionDataItem.rotatedBase64} image={""} pVisitId={accessionDataItem.pVisitId} inv={accessionDataItem.imageSource} draftStatus={accessionDataItem.draftStatus} bgImage={accessionDataItem.image}>
                                    <table className=" table w-100 table-borderless">
                                        <thead>
                                            <tr>
                                                <th style={{ width: '3%', border: 'none' }}></th>
                                                <th style={{ width: '30%', border: 'none' }}></th>
                                                <th style={{ width: '30%', border: 'none' }}></th>
                                                <th style={{ width: '35%', border: 'none' }}></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.filter(p => p.ParentPageNumber == parentPageNumber && p.ChildPageNumber == childPageNumber).map((item, index) => (
                                                <>

                                                    <React.Fragment key={index}>
                                                        {(
                                                            (item.RowID == 1 &&
                                                                (item.PatientvisiId == null || item.PatientvisiId === undefined) &&
                                                                item.IsPackageName == "Y")
                                                            && !(item.PackageName == "RNTCP_TB CULTURE" || item.PackageName == "RNTCP_LPA")
                                                        ) &&
                                                            <tr className="top-header">
                                                                <td></td>
                                                                <td colSpan="4" style={{ fontSize: '11pt', fontWeight: 'bold', border: 'none' }}>
                                                                    {item.PackageName}
                                                                </td>
                                                            </tr>
                                                        }
                                                    </React.Fragment>
                                                    <React.Fragment key={index}>
                                                        {(item.PatientvisiId == null &&
                                                            !((item.Name.trim().toLowerCase() == "microscopy result" && (item.GroupName != null && item.GroupName.trim().toLowerCase() != "microscopy result")) ||
                                                                item.Name.trim().toLowerCase() == "<b>microscopy result</b>")) &&
                                                            <tr className="top-header">
                                                                <td style={{ padding: 0, border: 'none' }}>
                                                                    <div style={{ position: 'relative' }}>
                                                                        <div className="d-flex justify-content-start">
                                                                            {item.Paths != null ? <img
                                                                                src={item.Paths}
                                                                                alt=""
                                                                                style={{ width: '0.24447in', height: '0.23489in', objectFit: 'contain' }}
                                                                            /> : <div style={{ objectFit: 'contain' }} />}
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td colSpan={4}
                                                                    style={{ fontFamily: "Arial", fontSize: '11pt', border: 'none' }}
                                                                >
                                                                    <div dangerouslySetInnerHTML={{ __html: `${item?.Name}` }} />
                                                                </td>
                                                            </tr>
                                                        }
                                                    </React.Fragment>

                                                    {/* MicroScopicSubReport */}
                                                    {/* {data && data.length > 0 && */}
                                                    <React.Fragment key={index}>
                                                        {((item.Name.trim().toLowerCase() === "microscopy result" &&
                                                            item.GroupName.trim().toLowerCase() !== "microscopy result") ||
                                                            item.Name.trim().toLowerCase() === "<b>microscopy result</b>") &&
                                                            <>
                                                                <>
                                                                    {accessionDataItem.grpRes
                                                                        .filter(item => !['G0046_G1', 'C0203_G1'].includes(item.TestCode))
                                                                        .map((item, index) =>
                                                                            <tr key={index} style={{ display: item.Remarks === '' ? 'none' : '' }}>
                                                                                <td colSpan={4}>
                                                                                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th style={{ width: '3%', border: 'none' }}></th>
                                                                                                <th style={{ width: '28%', border: 'none' }}></th>
                                                                                                <th style={{ width: '0%', border: 'none' }}></th>
                                                                                                <th style={{ width: '67%', border: 'none' }}></th>
                                                                                            </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                            <tr style={{ height: '0.28125in' }}>
                                                                                                <td style={{ border: 'none' }} colSpan={1}>
                                                                                                    <img
                                                                                                        src={item.Paths}
                                                                                                        alt=""
                                                                                                        style={{ width: '100%', height: 'auto', display: (!item.Remarks || item.Remarks == '') ? 'none' : 'block' }}
                                                                                                    />
                                                                                                </td>
                                                                                                <td style={{ border: 'none',  verticalAlign:"top" }}>
                                                                                                    <div style={{ fontWeight: 'bold' }}>
                                                                                                        {item.Type}
                                                                                                        <br />
                                                                                                    </div>
                                                                                                </td>
                                                                                                <td style={{ border: 'none', padding: '2pt' , verticalAlign:"top"}}>
                                                                                                    <div style={{ fontWeight: 'bold', fontSize: '10pt' }}>
                                                                                                        :
                                                                                                    </div>
                                                                                                </td>
                                                                                                <td style={{ border: 'none', padding: '2pt', lineHeight: '1.3' }}>
                                                                                                    {item.Result.includes('<br') ?
                                                                                                        <StringSplitter htmlString={item.Result} />
                                                                                                        : item.Result.includes('1.') ?
                                                                                                            <div style={{ textAlign: 'left' }} dangerouslySetInnerHTML={{ __html: item.Result.replace(/(\d\.)/g, '<br>$1') }} />
                                                                                                            : <div style={{ textAlign: 'left' }} dangerouslySetInnerHTML={{ __html: item.Result }} />
                                                                                                    }

                                                                                                </td>
                                                                                            </tr>
                                                                                            {item?.Remarks != null && item.Remarks.trim() != "" &&
                                                                                                <tr >
                                                                                                    <td style={{ border: 'none' }}>
                                                                                                        <img
                                                                                                            src={item.Paths}
                                                                                                            alt=""
                                                                                                            style={{ width: '100%', height: 'auto', display: (!item.Remarks || item.Remarks == '') ? 'none' : 'block' }}
                                                                                                        />
                                                                                                    </td>
                                                                                                    <td style={{ border: 'none' }}>
                                                                                                        <div style={{ fontWeight: 'bold', display: 'flex' }}>
                                                                                                            Comments
                                                                                                        </div>
                                                                                                    </td>
                                                                                                    <td style={{ border: 'none', padding: '2pt' }}>
                                                                                                        <div style={{ fontWeight: 'bold', fontSize: '10pt' }}>
                                                                                                            :
                                                                                                        </div>
                                                                                                    </td>
                                                                                                    <td style={{ width: '4.6924in', border: 'none', padding: '2pt' }}>
                                                                                                        <div style={{ textAlign: 'left' }}>
                                                                                                            {item.Remarks}
                                                                                                        </div>
                                                                                                    </td>
                                                                                                </tr>}
                                                                                        </tbody>
                                                                                    </table>
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                </>
                                                                <>
                                                                    {accessionDataItem.grpRes
                                                                        .filter(item => ['G0046_G1', 'C0203_G1'].includes(item.TestCode))
                                                                        .map((item, index) =>
                                                                            <tr key={index} style={{ display: item.Remarks === '' ? 'none' : '', position: 'relative', top: '0.70834in', height: '0.5625in', width: '7.27683in', zIndex: 1 }}>
                                                                                <td colSpan={4}>
                                                                                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                                                                        <thead>
                                                                                            <tr>
                                                                                                <th style={{ width: '3%', border: 'none' }}></th>
                                                                                                <th style={{ width: '28%', border: 'none' }}></th>
                                                                                                <th style={{ width: '0%', border: 'none' }}></th>
                                                                                                <th style={{ width: '67%', border: 'none' }}></th>
                                                                                            </tr>
                                                                                        </thead>

                                                                                        <tbody>
                                                                                            <tr style={{ height: '0.28125in' }}>
                                                                                                <td style={{ width: '0.20833in', border: 'none' }}>
                                                                                                    <img
                                                                                                        src={item.Paths}
                                                                                                        alt=""
                                                                                                        style={{ width: '100%', height: 'auto', display: item.Remarks === '' ? 'none' : 'block' }}
                                                                                                    />
                                                                                                </td>
                                                                                                <td style={{ width: '2.3761in', border: 'solid 1px black', verticalAlign:"top" }}>
                                                                                                    <div style={{ fontWeight: 'bold' }}>
                                                                                                        {item.Type}
                                                                                                        <br />
                                                                                                    </div>
                                                                                                </td>
                                                                                                <td style={{ width: '4.6924in', border: 'solid 1px black', padding: '2pt', lineHeight: '1.3' }}>
                                                                                                    <div style={{ textAlign: 'left' }}>
                                                                                                        {item.Result.includes('<br') ?
                                                                                                            <StringSplitter htmlString={item.Result} />
                                                                                                            : item.Result.includes('1.') ?
                                                                                                                <div style={{ textAlign: 'left' }} dangerouslySetInnerHTML={{ __html: item.Result.replace(/(\d\.)/g, '<br>$1') }} />
                                                                                                                : <div style={{ textAlign: 'left' }} dangerouslySetInnerHTML={{ __html: item.Result }} />
                                                                                                        }
                                                                                                    </div>
                                                                                                </td>
                                                                                            </tr>
                                                                                            {item?.Remarks != null && item.Remarks.trim() != "" &&

                                                                                                <tr style={{ height: '0.28125in' }}>
                                                                                                    <td style={{ width: '0.20833in', border: 'none' }}>
                                                                                                        <img
                                                                                                            src={item.Paths}
                                                                                                            alt=""
                                                                                                            style={{ width: '100%', height: 'auto', display: item.Remarks === '' ? 'none' : 'block' }}
                                                                                                        />
                                                                                                    </td>
                                                                                                    <td style={{ width: '2.3761in', border: 'solid 1px black' }}>
                                                                                                        <div style={{ fontWeight: 'bold' }}>
                                                                                                            Comments
                                                                                                        </div>
                                                                                                    </td>
                                                                                                    <td style={{ width: '4.6924in', border: 'solid 1px black', padding: '2pt' }}>
                                                                                                        <div style={{ textAlign: 'left' }}>
                                                                                                            {item.Remarks}
                                                                                                        </div>
                                                                                                    </td>
                                                                                                </tr>}
                                                                                        </tbody>
                                                                                    </table>
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                </>
                                                            </>
                                                        }
                                                    </React.Fragment>
                                                    {/* } */}

                                                    {/* {data && data.length > 0 && data.map((dataItem, index) => ( */}
                                                    <React.Fragment key={index}>
                                                        <tr>
                                                            <td colSpan={4}>

                                                                {(item.PatientvisiId == null ||
                                                                    item.Name.trim().toLowerCase() == "<b>microscopy result</b>" ||
                                                                    (item.Name.trim().toLowerCase() == "microscopy result" && item.GroupName.trim().toLowerCase() !== "microscopy result")) ? null :
                                                                    <>
                                                                        <table style={{ width: '100%' }}>
                                                                            <thead>
                                                                                <tr>
                                                                                    <th style={{ width: '3%', border: 'none' }}></th>
                                                                                    <th style={{ width: '28%', border: 'none' }}></th>
                                                                                    <th style={{ width: '0%', border: 'none' }}></th>
                                                                                    <th style={{ width: '67%', border: 'none' }}></th>
                                                                                </tr>
                                                                            </thead>
                                                                            <tbody>
                                                                                {/* {item.Name != 'Interpretation' && */}
                                                                                <tr style={{ height: '0.28125in', verticalAlign: "top" }}>
                                                                                    <td style={{ border: 'none' }} colSpan={1}>
                                                                                        <img
                                                                                            src={item.Paths}
                                                                                            alt=""
                                                                                            style={{ width: '100%', height: 'auto', display: (!item.Remarks || item.Remarks == '') ? 'none' : 'block' }}
                                                                                        />
                                                                                    </td>
                                                                                    <td style={{ border: 'none' }}>
                                                                                        <div style={{ fontWeight: "bold" }} dangerouslySetInnerHTML={{ __html: item.Name }} />

                                                                                    </td>
                                                                                    <td style={{ border: 'none', padding: '2pt' }}>
                                                                                        <div style={{ fontWeight: 'bold', fontSize: '10pt' }}>
                                                                                            {/* : */}
                                                                                        </div>
                                                                                    </td>
                                                                                    <td style={{ border: 'none', padding: '2pt', lineHeight: '1.3' }}>
                                                                                        {item.Result.includes('<br') ?
                                                                                            <StringSplitter htmlString={item.Result} />
                                                                                            : item.Result.includes('1.') ?
                                                                                                <div style={{ textAlign: 'left' }} dangerouslySetInnerHTML={{ __html: item.Result.replace(/(\d\.)/g, '<br>$1') }} />
                                                                                                : <div style={{ textAlign: 'left' }} dangerouslySetInnerHTML={{ __html: item.Result }} />
                                                                                        }
                                                                                    </td>
                                                                                </tr>
                                                                                {/* } */}
                                                                            </tbody>
                                                                        </table>
                                                                    </>
                                                                }
                                                            </td>
                                                        </tr>
                                                        {(item.MedicalRemarks == "" ||
                                                            item.MedicalRemarks == null ||
                                                            item.MedicalRemarks == undefined ||
                                                            item.Name.trim().toLowerCase() == "microscopy result"
                                                        ) ? null :
                                                            // <tr style={{ height: "0.28385in" }}>
                                                            //     <td colSpan="1" style={{ padding: "2pt", border: "none", fontWeight: "bold" }}>
                                                            //         Comments
                                                            //     </td>
                                                            //     <td colSpan={3} style={{ padding: "2pt", border: "none" }}>
                                                            //         <div style={{ fontWeight: "normal" }} dangerouslySetInnerHTML={{ __html: item?.MedicalRemarks }} />
                                                            //     </td>
                                                            // </tr>
                                                            <tr>
                                                                <td colSpan={4}>
                                                                    <table style={{ width: '100%' }}>
                                                                        <thead>
                                                                            <tr>
                                                                                <th style={{ width: '3%', border: 'none' }}></th>
                                                                                <th style={{ width: '28%', border: 'none' }}></th>
                                                                                <th style={{ width: '0%', border: 'none' }}></th>
                                                                                <th style={{ width: '67%', border: 'none' }}></th>
                                                                            </tr>
                                                                        </thead>
                                                                        <tbody>
                                                                            <tr style={{ height: '0.28125in' }}>
                                                                                <td></td>
                                                                                <td colSpan="1" style={{ border: "none", fontWeight: "bold", display: 'flex' }}>
                                                                                    Comments
                                                                                </td>
                                                                                <td></td>
                                                                                <td colSpan={3} style={{ padding: "2pt", border: "none" }}>
                                                                                    <div style={{ fontWeight: "normal" }} dangerouslySetInnerHTML={{ __html: item?.MedicalRemarks }} />
                                                                                </td>

                                                                            </tr>
                                                                        </tbody>
                                                                    </table>
                                                                </td>
                                                            </tr>
                                                        }
                                                        {item?.Notes == null || item?.Notes?.trim() === '' ? null :
                                                            <TabluarInterpretationMultiColumnBasedBreakTag td colSpan={4} object={convertInterpretationTo(accessionDataItem.interpretationList.filter(t => t.invId == item.InvestigationID))} />
                                                        }
                                                        {item?.SubGroupInterpretation == null || item?.SubGroupInterpretation.trim() === '' ? null :
                                                            <TabluarInterpretationMultiColumnBasedBreakTag td colSpan={4} object={convertInterpretationTo(accessionDataItem.interpretationList.filter(t => t.grpId == item.GrpID))} />
                                                        }
                                                    </React.Fragment>
                                                    {/* ))} */}
                                                </>
                                            ))}

                                            {accessionDataItem.sensitivity && accessionDataItem.sensitivity.length > 0 && accessionDataItem.sensitivity.map(t => t.OrganismName).filter((value, index, self) => {
                                                return self.indexOf(value) === index;
                                            }).map((organismName, oAIndex) =>
                                                <React.Fragment key={oAIndex}>

                                                    {accessionDataItem.sensitivity && accessionDataItem.sensitivity.length > 0 &&
                                                        // accessionDataItem.sensitivity[0].OutputGroupingCode != "ANTIBIO" &&
                                                        <React.Fragment >

                                                            <tr>

                                                                <td colSpan={4} style={{ textAlign: "center" }}>  {accessionDataItem.sensitivity && accessionDataItem.sensitivity[0]?.OrganismName && accessionDataItem.sensitivity[0].OrganismName.trim() !== '' ? (
                                                                    <div style={{ fontWeight: 'bold', textDecoration: 'underline' }}>
                                                                        {accessionDataItem.sensitivity.filter(i => i.OutputGroupingCode != 'ANTIBIO' && i.OrganismName == organismName).length > 0 ? accessionDataItem.sensitivity.filter(i => i.OutputGroupingCode != 'ANTIBIO' && i.OrganismName == organismName)[0].OrganismName : ''}
                                                                    </div>
                                                                ) : null}</td>
                                                            </tr>


                                                        </React.Fragment>
                                                    }
                                                    {accessionDataItem.sensitivity?.length > 0 && accessionDataItem.sensitivity.filter(i => i.OutputGroupingCode != 'ANTIBIO' && i.OrganismName == organismName)
                                                        .reduce((acc, current) => {
                                                            if (!acc.some(item => item.TestCode === current.TestCode)) {
                                                                acc.push(current);
                                                            }
                                                            return acc;
                                                        }, []).map((item, index) => (item.OutputGroupingCode != "ANTIBIO" && item?.TestCode &&
                                                            ["C0192_M", "C8092", "C8091", "C8090", "C8089", "C8088", "C8087", "C8086", "C8085", "C8084", "C8083", "C8082", "C8081", "C8080", "C8079", "C8078"
                                                            ].includes(item?.TestCode) &&

                                                            <tr key={index} style={{ height: '0.42292in' }}>
                                                                <td></td>
                                                                <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                    <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                        {(item?.TestCode == "F0065" || item?.TestCode == "F0089_CT") ? "Antifungal Agent" : "Antimicrobial Agent"}
                                                                    </div>
                                                                </td>
                                                                <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                    <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                        {"Zone of Inhibition(mm)"}
                                                                    </div>
                                                                </td>
                                                                <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                    <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                        {"Interpretation"}
                                                                    </div>
                                                                </td>
                                                            </tr>

                                                        ))}


                                                    {accessionDataItem.sensitivity?.length > 0 && accessionDataItem.sensitivity.filter(i => i.OutputGroupingCode != 'ANTIBIO' && i.OrganismName == organismName).reduce((acc, current) => {
                                                        if (!acc.some(item => item.TestCode === current.TestCode)) {
                                                            acc.push(current);
                                                        }
                                                        return acc;
                                                    }, []).map((item, index) => (item.OutputGroupingCode != "ANTIBIO" && item?.TestCode &&
                                                        !["C0192_M", "C8092", "C8091", "C8090", "C8089", "C8088", "C8087", "C8086", "C8085", "C8084", "C8083", "C8082", "C8081", "C8080", "C8079", "C8078"
                                                        ].includes(item?.TestCode) &&
                                                        <tr key={index}>
                                                            <td></td>
                                                            <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                    {(item?.TestCode === "F0065" || item?.TestCode === "F0089_CT") ? "Antifungal Agent" : "Antimicrobial Agent"}
                                                                </div>
                                                            </td>
                                                            <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                    {"MIC Value (µg/ml)"}
                                                                </div>
                                                            </td>
                                                            <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                    {"Interpretation"}
                                                                </div>
                                                            </td>
                                                        </tr>

                                                    ))}

                                                    {accessionDataItem.sensitivity && accessionDataItem.sensitivity.length > 0 &&
                                                        // dataItem.OutputGroupingCode != "ANTIBIO" &&
                                                        <React.Fragment >

                                                            {accessionDataItem.orgId == 94 &&
                                                                <tr style={{ height: '0.42292in' }}>
                                                                    <td></td>
                                                                    <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                        <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                            {(dataItem?.TestCode === "F0065" || dataItem?.TestCode === "F0089_CT") ? "Antifungal Agent" : "Antimicrobial Agent"}
                                                                        </div>
                                                                    </td>
                                                                    <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                        <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                            {"MIC"}
                                                                        </div>
                                                                    </td>
                                                                    <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                        <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                            {"Interpretation"}
                                                                        </div>
                                                                    </td>
                                                                </tr>}

                                                        </React.Fragment>

                                                    }
                                                    {accessionDataItem.sensitivity && accessionDataItem.sensitivity.length > 0 && accessionDataItem.sensitivity.filter(i => i.OutputGroupingCode != 'ANTIBIO' && i.OrganismName == organismName).map((dataItem, index) =>
                                                        // dataItem.OutputGroupingCode != "ANTIBIO" 
                                                        <React.Fragment key={index}>
                                                            {
                                                                ((dataItem?.Sensitivity === null || dataItem?.Sensitivity?.trim() === '') &&
                                                                    (dataItem?.Zone === null || dataItem?.Zone?.trim() === '')) ? null :
                                                                    <tr>
                                                                        <td></td>
                                                                        <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'left', fontSize: '9pt' }}>
                                                                            {dataItem?.AntiBioticName}
                                                                        </td>
                                                                        <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'left', fontSize: '9pt' }}>
                                                                            {dataItem?.Zone}
                                                                        </td>
                                                                        <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'left', fontSize: '9pt' }}>
                                                                            {dataItem?.Sensitivity}
                                                                        </td>
                                                                    </tr>}
                                                        </React.Fragment>
                                                    )}

                                                </React.Fragment>)}

                                            {accessionDataItem.sensitivity && accessionDataItem.sensitivity.length > 0 && accessionDataItem.sensitivity.map(t => t.OrganismName).filter((value, index, self) => {
                                                return self.indexOf(value) === index;
                                            }).map((organismName, oNAIndex) =>

                                                <React.Fragment key={oNAIndex}>
                                                    {accessionDataItem.sensitivity && accessionDataItem.sensitivity.length > 0 &&
                                                        // accessionDataItem.sensitivity[0].OutputGroupingCode == "ANTIBIO" &&
                                                        <React.Fragment >
                                                            <tr>

                                                                <td colSpan={4} style={{ textAlign: "center" }}>  {accessionDataItem && accessionDataItem.sensitivity[0].OrganismName ? (
                                                                    <div style={{ fontWeight: 'bold' }}>
                                                                        {accessionDataItem.sensitivity.filter(i => i.OutputGroupingCode == 'ANTIBIO' && i.OrganismName == organismName).length > 0 ? accessionDataItem.sensitivity.filter(i => i.OutputGroupingCode == 'ANTIBIO' && i.OrganismName == organismName)[0].OrganismName : ''}
                                                                    </div>
                                                                ) : null}</td>
                                                            </tr>
                                                        </React.Fragment>
                                                    }
                                                    {accessionDataItem.sensitivity?.length > 0 && accessionDataItem.sensitivity.filter(i => i.OutputGroupingCode == 'ANTIBIO' && i.OrganismName == organismName).reduce((acc, current) => {
                                                        if (!acc.some(item => item.TestCode === current.TestCode)) {
                                                            acc.push(current);
                                                        }
                                                        return acc;
                                                    }, []).map((item, index) => (item.OutputGroupingCode == "ANTIBIO" &&
                                                        ["C0192_M", "C8092", "C8091", "C8090", "C8089", "C8088", "C8087", "C8086", "C8085", "C8084", "C8083", "C8082", "C8081", "C8080", "C8079", "C8078"
                                                        ].includes(item?.TestCode) &&
                                                        <tr key={index} style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                            <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center', fontWeight: 'bold' }}>
                                                                Types of Antibiotics
                                                            </td>
                                                            <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                    {(item?.TestCode === "F0065" || item?.TestCode === "F0089_CT") ? "Antifungal Agent" : "Antimicrobial Agent"}
                                                                </div>
                                                            </td>
                                                            <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                    {"Zone of Inhibition(mm)"}
                                                                </div>
                                                            </td>
                                                            <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                    {"Interpretation"}
                                                                </div>
                                                            </td>
                                                        </tr>

                                                    ))}

                                                    {accessionDataItem.sensitivity?.length > 0 && accessionDataItem.sensitivity.filter(i => i.OutputGroupingCode == 'ANTIBIO' && i.OrganismName == organismName).reduce((acc, current) => {
                                                        if (!acc.some(item => item.TestCode === current.TestCode)) {
                                                            acc.push(current);
                                                        }
                                                        return acc;
                                                    }, []).map((item, index) => (item.OutputGroupingCode == "ANTIBIO" &&
                                                        !["C0192_M", "C8092", "C8091", "C8090", "C8089", "C8088", "C8087", "C8086", "C8085", "C8084", "C8083", "C8082", "C8081", "C8080", "C8079", "C8078"
                                                        ].includes(item?.TestCode) &&
                                                        <tr key={index} style={{ height: '0.42292in' }}>
                                                            <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center', fontWeight: 'bold' }}>
                                                                Types of Antibiotics
                                                            </td>
                                                            <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                    {(item?.TestCode === "F0065" || item?.TestCode === "F0089_CT") ? "Antifungal Agent" : "Antimicrobial Agent"}
                                                                </div>
                                                            </td>
                                                            <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                    {"MIC Value (µg/ml)"}
                                                                </div>
                                                            </td>
                                                            <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                    {"Interpretation"}
                                                                </div>
                                                            </td>
                                                        </tr>

                                                    ))}

                                                    {accessionDataItem.sensitivity && accessionDataItem.sensitivity.length > 0 &&
                                                        // item.OutputGroupingCode == "ANTIBIO" &&
                                                        <React.Fragment>
                                                            {accessionDataItem.orgId == 94 &&
                                                                <tr >
                                                                    <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center', fontWeight: 'bold' }}>
                                                                        Types of Antibiotics
                                                                    </td>
                                                                    <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                        <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                            {(item?.TestCode === "F0065" || item?.TestCode === "F0089_CT") ? "Antifungal Agent" : "Antimicrobial Agent"}
                                                                        </div>
                                                                    </td>
                                                                    <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                        <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                            {"Zone of Inhibition(mm)"}
                                                                        </div>
                                                                    </td>
                                                                    <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                        <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                                                            {"Interpretation"}
                                                                        </div>
                                                                    </td>
                                                                </tr>}
                                                        </React.Fragment>
                                                    }
                                                    {accessionDataItem.sensitivity && accessionDataItem.sensitivity.length > 0 && accessionDataItem.sensitivity.filter(i => i.OutputGroupingCode == 'ANTIBIO' && i.OrganismName == organismName).map((item, index) =>
                                                        // item.OutputGroupingCode == "ANTIBIO" &&
                                                        <React.Fragment key={index}>
                                                            {((item?.Sensitivity === null || item?.Sensitivity?.trim() === '') &&
                                                                (item?.Zone === null || item?.Zone?.trim() === '')) ? null :
                                                                <tr style={{ height: '0.42292in' }}>
                                                                    <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'center' }}>
                                                                        {item.Strength}
                                                                    </td>
                                                                    <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'left', fontSize: '9pt' }}>
                                                                        {item?.AntiBioticName}
                                                                    </td>
                                                                    <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'left', fontSize: '9pt' }}>
                                                                        {item?.Zone}
                                                                    </td>
                                                                    <td style={{ padding: '2pt', border: 'solid 1px', textAlign: 'left', fontSize: '9pt' }}>
                                                                        {item?.Sensitivity}
                                                                    </td>
                                                                </tr>}
                                                        </React.Fragment>
                                                    )}
                                                </React.Fragment>
                                            )}
                                            {/* {data && data.length > 0 && data.map((dataItem, index) => (
                    // !dataItem?.SubGroupInterpretation || dataItem?.SubGroupInterpretation.trim() === ''
                    //     ? null :
                    <TabluarInterpretationMultiColumnNew key={index} colSpan={4} object={convertInterpretationTo(interpretationListRoot.filter(t => t.grpId == dataItem.RootGroupID))} />
                ))} */}
                                            {accessionDataItem.data.map(t => t.ChildPageNumber).filter((value, index, self) => {
                                                return self.indexOf(value) === index;
                                            }).length - 1 == cpIndex && accessionDataItem.data && accessionDataItem.data.length > 0 && (
                                                    // <tr style={{ width: '100%', paddingLeft: '38px' }}>
                                                    //     <td colSpan={12} style={{ fontSize: '10px', width: '100%', padding: 0 }}>
                                                    <React.Fragment>
                                                        {accessionDataItem.data
                                                            .reduce((acc, current) => {
                                                                if (!acc.some(item => item.RootGroupID === current.RootGroupID)) {
                                                                    acc.push(current);
                                                                }
                                                                return acc;
                                                            }, [])
                                                            .map((item, index) => (
                                                                <TabluarInterpretationMultiColumnBasedBreakTag td key={index} colSpan={4} object={convertInterpretationTo(accessionDataItem.interpretationListRoot.filter(t => t.grpId == item.RootGroupID))} />

                                                            ))}
                                                    </React.Fragment>

                                                )}
                                        </tbody>
                                    </table>

                                </PageWithoutTable>)}
                        </React.Fragment>
                    )}
                </React.Fragment>
            ))}

        </>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ]);

        const buffer = Buffer.from(barcode.Barcode, 'base64');
        const rotatedBuffer = await sharp(buffer).rotate(90).toBuffer();
        const rotatedBase64 = rotatedBuffer.toString('base64');

        let reportTemplate = []
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        let accessionData = []
        if (accession().length > 0) {
            let [accessionValues] = await Promise.all([getCommonAccessionNumberForPageBreak(pVisitId, orgId, templateId, accession())])
            accessionValues = accessionValues.sort((a,b) => a.SequenceNo - b.SequenceNo)
            // const accessionValues = accession().split(",");
            for (let i = 0; i < accessionValues.length; i++) {
                let [data, ...imageSourceResponses] = await Promise.all([getDataset1(pVisitId, orgId, templateId, accessionValues[i].AccessionNo), ...imageSourcePromises]);
                const groupIds = data.map(i => i.GrpID).filter((value, index, self) => self.indexOf(value) === index)
                const grp = groupIds.map(element => getInvestigationValuesReportForMicroScopy(pVisitId, orgId, element))
                const [dataset1, dataset3, stain, culture, sensitivity, ...finalGrpRes] = await Promise.all([getSubDataset1(pVisitId, orgId, templateId, accessionValues[i].AccessionNo), getDataset3(pVisitId, orgId), getStatinReportV2(pVisitId, orgId, templateId, accessionValues[i].AccessionNo), getCulturePendingInv(pVisitId, orgId, templateId, accessionValues[i].AccessionNo), getSensitivityReportV2(pVisitId, orgId, templateId, accessionValues[i].AccessionNo), ...grp])
                const grpRes = finalGrpRes.flat();
                let accessionNumbers = accession();
                const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
                const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
                { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                    .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
                const interpretationRoot = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
                { id: e.RootGroupID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.RootGroupID, "GRP") }]).flat()
                    .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
                let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
                const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accessionValues[i].AccessionNo), getCommonTemplateForORGS(pVisitId, orgId, templateId), ...interpretation]);
                let interpretationList = interpretationRes.flat()
                const [...interpretationRootRes] = await Promise.all([...interpretationRoot])
                let interpretationListRoot = interpretationRootRes.flat()
                let image = handleImage(stationary, orgs)
                accessionData.push({ reportTemplate, pVisitId, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", dataset1, dataset3, stain, culture, sensitivity, stationary: stationary != undefined ? stationary : false, grpRes, interpretationListRoot, rotatedBase64, accessionValues },)

            }
            return {
                props: { accessionData },
            };
        } else {
            return {
                props: { accessionData: [] },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { accessionData: [] },
        };
    }
}