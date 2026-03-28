import { PageWithoutTable } from "@/components/mhl/pageWithoutTable"
import SubGttPlot from "@/components/mhl/sub-templates/sub-gtt-plot"
import SubInterpretationThyroid from "@/components/mhl/sub-templates/sub-interpretation-thyroid"
import SubInterpretationVitamin from "@/components/mhl/sub-templates/sub-interpretation-vitamin"
import SubElectroImages from "@/components/mhl/sub-templates/subElectroImages"
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column"
import TabluarInterpretationMultiColumnCommon from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-common"
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new"
import Tr from "@/components/mhl/table-row"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getClientStatus, getGrpLevelReportGraphs, getImagesForImmulite, getInvestigationForMerged } from "@/services/inv-values-merged"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import ConvertXmlToHtml from "@/utils/convert-xml-to-html"
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React, { useEffect, useState } from "react"


/**
 * 
 * template No   : 143
 * template name : InvestigationValuesCommonTabularMergedTemplate
 * 
 */
export default function Template143({ pVisitId, orgId, requiredData, patientDetails, barcode, data, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image, electroImages, graphData, clientStatus, stationary, activeUnitId, activeBiologyId }) {
    //   console.log(data);



    return (
        <>
            {departments && departments.length > 0 && departments.sort().map((department, depIndex) =>
                <React.Fragment key={depIndex}>
                    {data && data.length > 0 && data.filter(f => f.DeptName === department).map(t => t.ApprovedType).filter((value, index, self) => {
                        return self.indexOf(value) === index;
                    }).map((approvedType, gIndex) =>
                        <PageWithoutTable key={gIndex} templateId={143} data={patientDetails[0]} barcode={barcode} bgImage={image} imageData={orgs} pVisitId={pVisitId} inv={data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)} orgs={orgs} nablData={nablData} draftStatus={draftStatus} stationary={stationary} >
                            <table className="text-dark" style={{ fontSize: "10pt" }}>
                                <thead style={{ height: "2px" }}>
                                    <tr>
                                        <th style={{ width: '3%' }}></th>
                                        <th style={{ width: '35%' }}></th>
                                        <th style={{ width: '20%' }}></th>
                                        {activeUnitId == 'unitEnable143' &&
                                            <th style={{ width: '11%' }}></th>}
                                        {activeBiologyId == 'biologyEnable143' &&
                                            <th style={{ width: '31%' }}></th>}
                                    </tr>
                                </thead>
                                <tbody>
                                    {data && data.length > 0 && data.sort((a, b) => a.Rowid - b.Rowid).filter(f => f.DeptName === department && f.ApprovedType === approvedType).map((item, index) =>
                                        <React.Fragment key={index}>

                                            {(item.IsBelowHeaderInReport == false && item.InvestigationID == null) &&
                                                <tr className="top-header" style={{ height: "0.32104in", verticalAlign: "top" }}>
                                                    <td>
                                                        {item.IsNabl == 1 && <img
                                                            src={item.Paths}
                                                            alt=""
                                                            style={{ width: "0.24447in", height: "0.23489in", objectFit: "contain", border: "none" }}
                                                        />}
                                                    </td>
                                                    <td colSpan={7} style={{ padding: "2pt", border: "none" }}>
                                                        <span style={{ fontWeight: "bold" }}
                                                            dangerouslySetInnerHTML={{
                                                                __html: `
                                                        ${item.Name}`
                                                            }} />
                                                        <span
                                                            dangerouslySetInnerHTML={{
                                                                __html: `
                                                                    ${(!item.SampleName || item.SampleName === "")
                                                                        ? (!item.MethodName || item.MethodName === "") ? ""
                                                                            : (item.IsSampleName === 0 ? null : "<br>(")
                                                                        : (item.IsSampleName === 0 ? null : `<br>(${item.SampleName})`)}
                                                                     ${(!item.SampleName || !item.MethodName || item.SampleName === "" || item.MethodName === "")
                                                                        ? ""
                                                                        : (item.IsSampleName === 0 ? null : ",")}
                                                                     ${(!item.SampleName || !item.MethodName || item.SampleName === "" || item.MethodName === "")
                                                                        ? ""
                                                                        : item.IsSampleName === 0 ? null : ","}
                                                           
                                                        `,
                                                            }}
                                                        />
                                                    </td>
                                                    <td style={{ textAlign: `${item?.ReportNameAlign != null ? item?.ReportNameAlign.toLowerCase() : ""}`, padding: "2pt", fontWeight: "bold", border: "none" }} />
                                                    <td style={{ textAlign: `${item?.ReportNameAlign != null ? item?.ReportNameAlign.toLowerCase() : ""}`, padding: "2pt", fontWeight: "bold", border: "none" }} />
                                                </tr>}
                                            {data.find(item => item?.ForHeaderRow) != 1 && index == 0 &&
                                                <tr className="heading" style={{ height: "0.33333in" }}>
                                                    <td></td>
                                                    <td style={{ fontWeight: "bold", textDecoration: "underline", padding: "2pt", border: "none" }}>
                                                        Investigation
                                                    </td>
                                                    <td style={{ fontWeight: "bold", textDecoration: "underline", padding: "2pt", border: "none" }}>
                                                        Observed Value
                                                    </td>
                                                    {item.IsUnitsColumn && item.OutputInvestigationCode !== "MicroBio" ? (
                                                        <td id="" style={{ fontWeight: "bold", textDecoration: "underline", padding: "2pt", border: "none" }}>Unit</td>
                                                    ) : (
                                                        <td id="" style={{ display: "" }}>Unit</td>
                                                    )}
                                                    {item.IsReferenceRange && item.OutputInvestigationCode !== "MicroBio" ? (
                                                        <td id="biologyEnable143" style={{ fontWeight: "bold", textDecoration: "underline", padding: "2pt", border: "none" }}>
                                                            Biological Reference Interval
                                                        </td>
                                                    ) : (
                                                        <td id="biologyDisable143" style={{ display: "none" }}></td>
                                                    )}
                                                    <td style={{ fontWeight: "bold", textDecoration: "underline", padding: "2pt", border: "none" }}></td>
                                                    <td style={{ fontWeight: "bold", textDecoration: "underline", padding: "2pt", border: "none" }}></td>
                                                </tr>}
                                            {false &&
                                                <tr style={{ height: "0.48958in" }}>
                                                    <td colSpan={2} style={{ padding: "2pt", border: "none" }}>
                                                        {item.ForHeaderRow === 1 || item.OutputGroupingCode === "Amino Acid" || item.OutputInvestigationCode === "Amino Acid" ? 1 : null}
                                                    </td>
                                                    <td style={{ padding: "2pt", border: "none" }}></td>
                                                    <td style={{ fontWeight: "bold", padding: "2pt", border: "none", textAlign: `${item?.ReportNameAlign != null ? item?.ReportNameAlign.toLowerCase() : ""}` || "left" }}></td>
                                                    <td style={{ fontWeight: "bold", padding: "2pt", border: "none", textAlign: `${item?.ReportNameAlign != null ? item?.ReportNameAlign.toLowerCase() : ""}` || "left" }}></td>
                                                    <td style={{ fontWeight: "bold", padding: "2pt", border: "none", textAlign: `${item?.ReportNameAlign != null ? item?.ReportNameAlign.toLowerCase() : ""}` || "left" }}></td>
                                                    <td style={{ fontWeight: "bold", padding: "2pt", border: "none", textAlign: `${item?.ReportNameAlign != null ? item?.ReportNameAlign.toLowerCase() : ""}` || "left" }}></td>
                                                    <td style={{ fontWeight: "bold", padding: "2pt", border: "none", textAlign: `${item?.ReportNameAlign != null ? item?.ReportNameAlign.toLowerCase() : ""}` || "left" }}></td>
                                                </tr>}
                                            {(item.InvestigationID == null || item.InvestigationID <= 0)
                                                && (item.OutputGroupingCode == "NeedinHeader" || item.Name.includes("<B>")) && item.IsBelowHeaderInReport != false &&
                                                <tr style={{ height: "0.23489in" }}>
                                                    <td style={{ padding: "2pt", border: "none", verticalAlign: "top" }}>
                                                        {item.IsBelowHeaderInReport !== false && item.IsNabl == 1 && (
                                                            <img
                                                                src={item.Paths}
                                                                alt=""
                                                                style={{ width: "0.24447in", height: "0.23489in", objectFit: "scale-down" }}
                                                            />
                                                        )}
                                                    </td>
                                                    <td colSpan={4} style={{ padding: "2pt", border: "none", verticalAlign: "top" }}>
                                                        <strong dangerouslySetInnerHTML={{ __html: item.Name }} />
                                                        <span dangerouslySetInnerHTML={{
                                                            __html:
                                                                `${(!item.SampleName || item.SampleName === "")
                                                                    ? (!item.MethodName || item.MethodName === "") ? ""
                                                                        : (item.OutputInvestigationCode === "MicroBio" ? null : "<br>(")
                                                                    : (item.OutputInvestigationCode === "MicroBio" ? null : `<br>(${item.SampleName}`)}
                                                                 ${(!item.SampleName || !item.MethodName || item.SampleName === "" || item.MethodName === "")
                                                                    ? ""
                                                                    : (item.IsSampleName === 0 || item.OutputInvestigationCode === "MicroBio") ? null : ","}
                                                                 ${(!item.MethodName || !item.MethodName === "")
                                                                    ? (!item.SampleName || item.SampleName === "") ? ""
                                                                        : (item.IsSampleName === 0 || item.OutputInvestigationCode === "MicroBio") ? null : ")"
                                                                    : (item.IsSampleName === 0 || item.OutputInvestigationCode === "MicroBio") ? null : item.MethodName + ")"}


                                                                `}
                                                        } />


                                                        {item.IsRejected === "Y" && (
                                                            <span dangerouslySetInnerHTML={{ __html: `<br>* Result Invalidated <br>${item.Description}` }} />
                                                        )}
                                                        {item.Iswithheld === "Y" && (
                                                            <span dangerouslySetInnerHTML={{ __html: `<br>* Result hold <br>${item.Description}` }} />
                                                        )}
                                                    </td>
                                                    <td style={{ padding: "2pt", border: "none", fontWeight: "bold", textAlign: `${item?.ReportNameAlign != null ? item?.ReportNameAlign.toLowerCase() : ""}` || "left" }}></td>
                                                    <td style={{ padding: "2pt", border: "none", fontWeight: "bold", textAlign: `${item?.ReportNameAlign != null ? item?.ReportNameAlign.toLowerCase() : ""}` || "left" }}></td>
                                                    <td style={{ padding: "2pt", border: "none", fontWeight: "bold", textAlign: `${item?.ReportNameAlign != null ? item?.ReportNameAlign.toLowerCase() : ""}` || "left" }}></td>
                                                    <td style={{ padding: "2pt", border: "none", fontWeight: "bold", textAlign: `${item?.ReportNameAlign != null ? item?.ReportNameAlign.toLowerCase() : ""}` || "left" }}></td>
                                                </tr>}
                                            {((item.InvestigationID != null || item.InvestigationID > 0)
                                                && (((!item.ReferenceRange || item.ReferenceRange.trim() == "") &&
                                                    (!item.Units || item.Units.trim() == "")))) &&
                                                <tr style={{ height: '0.23489in' }}>
                                                    <td style={{ verticalAlign: "top" }}>
                                                        {item.IsBelowHeaderInReport && (
                                                            <img
                                                                src={item.Paths}
                                                                alt="Path Image"
                                                                style={{ width: '0.24447in', height: '0.23489in', objectFit: 'scale-down', border: 'none' }}
                                                            />
                                                        )}
                                                    </td>

                                                    <td style={{ padding: '2pt', verticalAlign: "top" }}>
                                                        <div style={{ fontWeight: 'bold' }}>
                                                            {item.Name}
                                                        </div>
                                                        <div>
                                                            {item.SampleName && item.MethodName && item.OutputInvestigationCode !== 'MicroBio' && (
                                                                <span>
                                                                    ({item.SampleName}, {item.MethodName})
                                                                </span>
                                                            )}
                                                        </div>
                                                        {item.IsRejected === 'Y' && (
                                                            <div style={{ fontSize: '9pt' }}>
                                                                <br />* Result Invalidated <br />
                                                                {item.Description}
                                                            </div>
                                                        )}
                                                        {item.IsWithheld === 'Y' && (
                                                            <div style={{ fontSize: '9pt' }}>
                                                                <br />* Result hold <br />
                                                                {item.Description}
                                                            </div>
                                                        )}
                                                    </td>

                                                    <td style={{ padding: '2pt', verticalAlign: "top" }} colSpan={`${[1, 2].includes(item.patternID) ? 7 : 2}`}>
                                                        <span dangerouslySetInnerHTML={{
                                                            __html: ["A", "L", "P"].includes(item.IsAbnormal)
                                                                ? `<b><u>${[1, 2].includes(item.patternID) && item.Result?.trim().includes(",") ? item.Result : item.Result}${item.RetestRecheck?.trim() ? ` ${item.RetestRecheck}` : ''}</u></b>`
                                                                : `${[1, 2].includes(item.patternID) && item.Result?.trim().includes(",") ? item.Result : item.Result}${item.RetestRecheck?.trim() ? ` ${item.RetestRecheck}` : ''}`
                                                        }} />
                                                    </td>

                                                    <td style={{ padding: '2pt', display: item.Textbox74Visibility ? 'none' : 'table-cell' }}>
                                                        {item.Textbox74Value}
                                                    </td>

                                                    <td style={{ padding: '2pt' }}>
                                                    </td>

                                                    <td style={{ padding: '2pt' }}>
                                                    </td>
                                                </tr>
                                            }
                                            {!(item?.InvestigationID == null ||
                                                item.OutputInvestigationCode == "Electro" ||
                                                item.OutputInvestigationCode == "MicroBio" ||
                                                item.InvestigationID <= 0) &&
                                                ((item.ReferenceRange?.trim() !== "" || item.Units?.trim() !== "")) &&
                                                <tr style={{ height: '0.23489in', }}>

                                                    <td style={{ border: 'none', verticalAlign: "top" }}>
                                                        {item.Paths && (
                                                            <img
                                                                src={item.Paths}
                                                                alt="Path Image"
                                                                style={{ width: '0.24447in', height: '0.23489in', objectFit: 'scale-down', border: 'none' }}
                                                            />
                                                        )}
                                                    </td>


                                                    <td style={{ border: 'none', padding: '2pt', verticalAlign: "top" }}>
                                                        <div style={{ fontWeight: 'bold' }}>{item.Name}</div>
                                                        {(item.SampleName || item.MethodName) && (
                                                            <div style={{ fontSize: '8pt' }}>
                                                                {`(${item.SampleName || ''}${item.SampleName && item.MethodName ? ', ' : ''}${item.MethodName || ''})`}
                                                            </div>
                                                        )}
                                                        {item.IsRejected === 'Y' && (
                                                            <div style={{ fontSize: '9pt' }}>
                                                                <br />* Result Invalidated <br />
                                                                {item.Description}
                                                            </div>
                                                        )}
                                                        {item.IsWithheld === 'Y' && (
                                                            <div style={{ fontSize: '9pt' }}>
                                                                <br />* Result hold <br />
                                                                {item.Description}
                                                            </div>
                                                        )}
                                                    </td>


                                                    <td style={{ border: 'none', padding: '2pt', verticalAlign: "top" }}>

                                                        <span dangerouslySetInnerHTML={{
                                                            __html: `${["A", "L", "P"].includes(item.IsAbnormal)
                                                                ? (!item.RetestRecheck || item.RetestRecheck === "")
                                                                    ? `<b><u>${[1, 2].includes(item.patternID) && item.Result.trim().includes(",") ? item.Result : item.Result}</u></b>`
                                                                    : `<b><u>${[1, 2].includes(item.patternID) && item.Result.trim().includes(",") ? item.Result : item.Result} ${item.RetestRecheck}</u></b>`
                                                                : (!item.RetestRecheck || item.RetestRecheck === "")
                                                                    ? [1, 2].includes(item.patternID) && item.Result.trim().includes(",") ? item.Result : item.Result
                                                                    : ([1, 2].includes(item.patternID) && item.Result.trim().includes(",") ? item.Result : item.Result) + " " + item.RetestRecheck}`
                                                        }} />

                                                    </td>

                                                    <td style={{ border: 'none', padding: '2pt', verticalAlign: "top", display: item.IsUnitsColumn === 0 || item.OutputInvestigationCode === 'MicroBio' ? 'none' : 'table-cell' }}>
                                                        {item.Units}
                                                    </td>

                                                    <td style={{ border: 'none', padding: '2pt', verticalAlign: "top", display: item.IsReferenceRange === 0 || item.OutputInvestigationCode === 'MicroBio' ? 'none' : 'table-cell' }}>
                                                        <div dangerouslySetInnerHTML={{ __html: item.ReferenceRange }} />
                                                    </td>

                                                    <td style={{ border: 'none', padding: '2pt' }}>
                                                    </td>

                                                    <td style={{ border: 'none', padding: '2pt' }}>
                                                    </td>
                                                </tr>}
                                            {/* <tr style={{ height: '0.03125in' }}>
                                            <td colSpan="2" style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                                <strong>{item.Textbox114}</strong>
                                            </td>
                                            <td style={{ border: 'none', padding: '3.5pt 2pt' }}></td>
                                            <td style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                                {item.Textbox16}
                                            </td>
                                            <td style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                                {item.IsUnitsColumn === 0 ? 1 : 0}
                                            </td>
                                            <td style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                                {item.IsReferenceRange === 0 ? 1 : 0}
                                            </td>
                                            <td style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                                {item.Textbox28}
                                            </td>
                                            <td style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                                {item.Textbox59}
                                            </td>
                                        </tr> */}
                                            {(!(item?.ConvValue === "0" || item.ConvValue === "" || item.ConvValue == null)) &&
                                                <tr style={{ height: '0.03125in' }}>
                                                    <td colSpan="2" style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                                        <strong>{item.Textbox115}</strong>
                                                    </td>
                                                    <td style={{ border: 'none', padding: '3.5pt 2pt' }}></td>
                                                    <td style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                                        {item.IsAbnormal === "A" || item.IsAbnormal === "L" || item.IsAbnormal === "P"
                                                            ? <span dangerouslySetInnerHTML={{ __html: `<b><u>${item.ConvValue}</u></b>` }} />
                                                            : item.ConvValue}
                                                    </td>
                                                    <td style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                                        {`${item.ConvUOMCode} (Calculated)`}
                                                    </td>
                                                    <td style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                                        {item.ConvReferenceRange}
                                                    </td>
                                                    <td style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                                        {item.Textbox29}
                                                    </td>
                                                    <td style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                                        {item.Textbox60}
                                                    </td>
                                                </tr>}
                                            {!(item.MedicalRemarks == null || item.MedicalRemarks.trim() === "") &&
                                                <tr style={{ height: '0.03125in' }}>
                                                    <td></td>
                                                    <td colSpan={5}>
                                                        <div style={{ fontSize: '9pt', border: 'none', padding: '2pt' }}>
                                                            {(item.OutputGroupingCode == 'Electro' || item.OutputInvestigationCode == 'MicroBio')
                                                                ? <b>Comments: <b>{item.MedicalRemarks}</b></b>
                                                                : <>Medical Remarks: {item.MedicalRemarks}</>
                                                            }
                                                        </div>
                                                    </td>
                                                </tr>}
                                            {(item.Notes != null && item.Notes != "" &&
                                                data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].IsShowInterpretationOnlyParent != 1 && data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputGroupingCode != "Thyroid" &&
                                                data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputGroupingCode != "Vitamin" && data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputGroupingCode != "NoNotes" && data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputInvestigationCode != "NoNotes") &&
                                                <TabluarInterpretationMultiColumnCommon classNameDSBT={"interpretation-9pt"} td colSpan={5} object={convertInterpretationTo(interpretationList.filter(t => t.invId == item.InvestigationID))} />
                                            }
                                            {(item.SubGroupInterpretation != null && item.SubGroupInterpretation != "" &&
                                                data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].IsShowInterpretationOnlyParent != 1 && data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputGroupingCode != "Thyroid" &&
                                                data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputGroupingCode != "Vitamin") &&
                                                <TabluarInterpretationMultiColumnCommon classNameDSBT={"interpretation-9pt"} td colSpan={5} object={convertInterpretationTo(interpretationList.filter(t => t.grpId == item.GrpID))} />
                                            }
                                            {data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputGroupingCode == "Thyroid" && clientStatus.Status != "S" && item.SubGroupInterpretation != "" && !(item.Name.includes("<B>")) &&
                                                <Tr colSpan={5}>< SubInterpretationThyroid /></Tr>}
                                            {data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputGroupingCode == 'Vitamin' && !(item.Name.includes("<B>")) && item.SubGroupInterpretation != "" &&
                                                <Tr colSpan={5}><SubInterpretationVitamin /></Tr>}
                                            {(data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputGroupingCode == "Amino Acid" || data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputInvestigationCode == "Amino Acid") &&
                                                <tr>
                                                    <td colSpan={5}>
                                                        <table>
                                                            <thead>
                                                                <th></th>
                                                                <th></th>
                                                            </thead>
                                                            <tbody>
                                                                <tr style={{ height: '0.03125in' }}>
                                                                    <td style={{ fontWeight: 'bold', textDecoration: 'underline' }}>
                                                                        Amino Acid
                                                                    </td>
                                                                    <td style={{ fontWeight: 'bold', textDecoration: 'underline' }}>
                                                                        Result
                                                                    </td>
                                                                </tr>

                                                                {/* //need to check */}
                                                                {item.Name.split("- (")[0].indexOf('<font') >= 0 && item.InvestigationID === "8876" ? null :
                                                                    <tr style={{ height: '0.36515in' }}>
                                                                        <td colSpan="2" style={{ border: 'none', padding: '2pt' }}>
                                                                            <span style={{ fontSize: '9pt' }}>
                                                                                {item.Name && item.Name.split("- (")[0].includes("<font")
                                                                                    ? <div className="fw-bold" dangerouslySetInnerHTML={{ __html: `${item.Name.split("- (")[0]}` }} />
                                                                                    : <div className="fw-bold" dangerouslySetInnerHTML={{ __html: `${`<b>${item.Name?.split("- (")[0]}</b>`}` }} />}

                                                                                {(item.SampleName && item.MethodName && item.SampleName !== "" && item.MethodName !== "")
                                                                                    ? " / "
                                                                                    : ""}

                                                                                {item.MethodName && item.MethodName !== ""
                                                                                    ? `${item.MethodName})`
                                                                                    : ""}

                                                                                {item.IsRejected === "Y"
                                                                                    ? `<br/>* Result Invalidated <br/>${item.Description}`
                                                                                    : ""}

                                                                                {item.Iswithheld === "Y"
                                                                                    ? `<br/>* Result hold <br/>${item.Description}`
                                                                                    : ""}
                                                                            </span>
                                                                        </td>
                                                                        <td />
                                                                    </tr>
                                                                }
                                                                {item.Name.split("- (")[0].indexOf('<font') >= 0 && item.InvestigationID !== "8876" ? null :

                                                                    <tr style={{ height: '0.0515in' }}>
                                                                        <td style={{ border: 'none', padding: '2pt' }}>
                                                                            <span style={{ fontSize: '9pt' }}>
                                                                                {item.Name && item.Name.split("- (")[0].includes("<font")
                                                                                    ? <div className="fw-bold" dangerouslySetInnerHTML={{ __html: `${item.Name.split("- (")[0]}` }} />
                                                                                    : <div className="fw-bold" dangerouslySetInnerHTML={{ __html: `${`<b>${item.Name?.split("- (")[0]}</b>`}` }} />}
                                                                            </span>
                                                                            <span style={{ fontStyle: 'italic', fontSize: '9pt' }}>
                                                                                {item.IsRejected === "Y"
                                                                                    ? `<br/>* Result Invalidated <br/>${item.Description}`
                                                                                    : ""}
                                                                                {item.Iswithheld === "Y"
                                                                                    ? `<br/>* Result hold <br/>${item.Description}`
                                                                                    : ""}
                                                                            </span>
                                                                        </td>
                                                                        <td style={{ border: 'none', padding: '2pt' }}>
                                                                            <span style={{ fontSize: '9pt' }}>
                                                                                {["A", "L", "P"].includes(item.IsAbnormal)
                                                                                    ? `<b><u>${item.Result}${item.RetestRecheck ? ` ${item.RetestRecheck}` : ''}</u></b>`
                                                                                    : `${item.Result}${item.RetestRecheck ? ` ${item.RetestRecheck}` : ''}`}
                                                                            </span>
                                                                        </td>
                                                                    </tr>}
                                                                {!(!item.MedicalRemarks && item.MedicalRemarks.trim() == "") &&
                                                                    <tr style={{ height: '0.0515in' }}>
                                                                        <td style={{ border: 'none', padding: '2pt' }} colSpan={2}>
                                                                            <span style={{ fontSize: '9pt' }}>
                                                                                {`Medical Remarks: ${item.MedicalRemarks}`}
                                                                            </span>
                                                                        </td>
                                                                        <td />
                                                                    </tr>}

                                                                {!(!item.Notes && item.Notes === "") &&
                                                                    <tr style={{ height: '0.0515in' }}>
                                                                        <td style={{ border: '0.5pt solid none', padding: '2pt' }} colSpan={2}>
                                                                            <span style={{ fontSize: '9pt', fontStyle: 'normal' }}>
                                                                                {`${item.Notes.trim()}`}
                                                                            </span>
                                                                        </td>
                                                                        <td />
                                                                    </tr>}

                                                                {false &&
                                                                    <tr style={{ height: '0.0515in' }}>
                                                                        <td style={{ padding: '2pt', textAlign: 'center', fontSize: '9pt', fontWeight: 'bold', border: 'none' }} colSpan={2}>
                                                                            1
                                                                        </td>
                                                                        <td />
                                                                    </tr>}

                                                            </tbody>
                                                        </table>
                                                    </td>
                                                </tr>}
                                            {data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputGroupingCode == "GRAPH" || data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputInvestigationCode == "GRAPH" && <Tr colSpan={5}> <SubGttPlot data={graphData} /></Tr>}
                                            {(data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputGroupingCode == "Electro" || data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputInvestigationCode == "Electro") && item.SubGroupInterpretation != "" &&
                                                <Tr colSpan={5}>
                                                    {electroImages[0]?.ImageSource && (
                                                        <img
                                                            src={`data:image/jpeg;base64,${electroImages[0].ImageSource}`}
                                                            alt=""
                                                            width={750}
                                                            height={650}
                                                        />
                                                    )}                                                </Tr>}
                                            {(data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputGroupingCode == "Electro" || data.filter(i => i.DeptName === department).filter(a => a.ApprovedType == approvedType)[0].OutputInvestigationCode == "Electro") && item.SubGroupInterpretation != "" && <Tr colSpan={5}>
                                                {electroImages[0]?.ServerFilePath != null && <img src={`data:image/jpeg;base64,${electroImages[0].ServerFilePath}`} alt="" width={750} height={650} />}
                                            </Tr>}
                                        </React.Fragment>

                                    )}
                                </tbody>
                            </table>
                        </PageWithoutTable>)}
                </React.Fragment >
            )
            }

        </>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            let [data, graphData, electroImages, clientStatus, ...imageSourceResponses] = await Promise.all([getInvestigationForMerged(pVisitId, orgId, templateId, accession()), getGrpLevelReportGraphs(pVisitId, orgId, templateId, accession(), 0), getImagesForImmulite(pVisitId, orgId, templateId, accession()), getClientStatus(pVisitId, orgId), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 143), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat()
            let departments = data && data.length > 0 && data.map(item => item.DeptName).filter((value, index, self) => {
                return self.indexOf(value) === index;
            })
            let image = handleImage(stationary, orgs)



            let activeUnitId = null
            if (data?.some(item => item.IsUnitsColumn && item.OutputInvestigationCode !== "MicroBio")) {
                activeUnitId = 'unitEnable143'
            } else if (data?.some(item => item.IsReferenceRange && item.OutputInvestigationCode !== "MicroBio")) {
                activeUnitId = 'unitDisable143'
            } else {
                activeUnitId = null
            }

            let activeBiologyId = null
            if (data?.some(item => item.IsUnitsColumn && item.OutputInvestigationCode !== "MicroBio")) {
                activeBiologyId = "biologyEnable143"
            } else if (data?.some(item => item.IsReferenceRange && item.OutputInvestigationCode !== "MicroBio")) {
                activeBiologyId = "biologyDisable143"
            } else {
                activeBiologyId = null
            }

            return {
                props: { pVisitId, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", electroImages, graphData, clientStatus, stationary: stationary != undefined ? stationary : false, activeUnitId, activeBiologyId },
            };
        } else {
            return { props: { pVisitId: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", electroImages: [], graphData: [], clientStatus: [], stationary: false, activeUnitId: '', activeBiologyId: '' } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { pVisitId: [], orgId: [], patientDetails: [], barcode: {}, data: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", electroImages: [], graphData: [], clientStatus: [], stationary: false, activeUnitId: '', activeBiologyId: '' } };
    }
}