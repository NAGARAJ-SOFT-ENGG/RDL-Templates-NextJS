import { PageWithoutTable } from "@/components/mhl/pageWithoutTable"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getClientStatus, getGrpLevelReportGraphs, getImagesForImmulite, getInvestigationForMerged } from "@/services/inv-values-merged"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { handleAccession, handleImage, convertInterpretationTo, handleTemplateId } from "@/utils/utils"
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import React from "react"
import { getInvestigationValuesReportCommonNabl } from "@/services/common"
import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"

export default function template109({ pVisitId, orgId, requiredData, patientDetails, barcode, data, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image, electroImages, graphData, clientStatus, stationary, reportCommonNabl }) {

    return (
        <>
            <Page templateId={109} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                <tr>
                    <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', textAlign: 'center', whiteSpace: 'nowrap' }} colSpan={1}>
                        Investigation
                    </td>
                    <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', textAlign: 'center', whiteSpace: 'nowrap' }} colSpan={3}>
                        Observed Value
                    </td>
                    <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', textAlign: 'center', whiteSpace: 'nowrap' }} colSpan={4}>
                        Biological Reference Interval
                    </td>
                </tr>
                {reportCommonNabl && reportCommonNabl.length > 0 && (
                    <>
                        {reportCommonNabl.length === 2 && reportCommonNabl.map((item, index) => {
                            const checkInvestigationID = (investigationID) => investigationID && investigationID > 0;
                            const result = checkInvestigationID(item?.InvestigationID);

                            return (
                                <tr key={index} style={{ height: '0.23489in', fontSize: '10pt', whiteSpace: 'nowrap' }}>
                                    <td colSpan={1} style={{ padding: '10px', whiteSpace: 'nowrap' }}>
                                        <strong>
                                            <span><Nabl item={item} /></span>
                                            <span dangerouslySetInnerHTML={{ __html: `  ${item.name}` }} />
                                        </strong>
                                        <span>
                                            {(!item?.SampleName || item.SampleName.trim() === "")
                                                ? (!item?.MethodName || item.MethodName.trim() === "")
                                                    ? ""
                                                    : <><br /> </>
                                                : <><br /> ({item.SampleName.trim()}</>
                                            }
                                        </span>
                                        <span className="" dangerouslySetInnerHTML={{
                                            __html: `${(item.SampleName && item.MethodName) ? "," : ""}`
                                        }} />
                                        <span className="" dangerouslySetInnerHTML={{
                                            __html: `${item.MethodName ? item.MethodName + ")" : ""}`
                                        }} />
                                        <span className="" dangerouslySetInnerHTML={{
                                            __html: `${item.IsRejected === "Y" ? `* Result Invalidated <br /> ${item.Description}` : ""}`
                                        }} />
                                        <span className="" dangerouslySetInnerHTML={{
                                            __html: `${item.Iswithheld === "Y" ? `* Result hold <br /> ${item.Description}` : ""}`
                                        }} />
                                    </td>
                                </tr>
                            );
                        })}

                        {reportCommonNabl.length === 3 && reportCommonNabl.map((item, index) => {
                            const shouldRenderRow = (!item.InvestigationID || item.InvestigationID <= 0)
                                || (!item.ReferenceRange?.trim() && !item.Units?.trim());

                            if (shouldRenderRow) {
                                return (
                                    <tr key={index} style={{ height: '0.23489in', fontSize: '10pt', whiteSpace: 'nowrap' }}>
                                        <td colSpan={1} style={{ padding: '10px', whiteSpace: 'nowrap' }}>
                                            <strong>
                                                <span><Nabl item={item} /></span>
                                                <span dangerouslySetInnerHTML={{ __html: `  ${item.name}` }} />
                                            </strong>
                                            <span>
                                                {(!item?.SampleName || item.SampleName.trim() === "")
                                                    ? (!item?.MethodName || item.MethodName.trim() === "")
                                                        ? ""
                                                        : <><br /> </>
                                                    : <><br /> ({item.SampleName.trim()}</>
                                                }
                                            </span>
                                            <span>
                                                {(!item?.SampleName || !item?.MethodName || item.MethodName.trim() === "" || item.SampleName.trim() === "")
                                                    ? ""
                                                    : ","}
                                            </span>
                                            <span>
                                                {!item?.MethodName || item.MethodName.trim() === ""
                                                    ? (!item?.SampleName || item.SampleName.trim() === ""
                                                        ? ""
                                                        : ")")
                                                    : item.MethodName.trim() + ")"}
                                            </span>
                                            <span>
                                                {item?.IsRejected === "Y"
                                                    ? (
                                                        <>
                                                            <br />* Result Invalidated <br />
                                                            {item?.Description || ""}
                                                        </>
                                                    )
                                                    : ""}
                                            </span>
                                            <span>
                                                {item?.Iswithheld === "Y"
                                                    ? (
                                                        <>
                                                            <br />* Result hold <br />
                                                            {item?.Description || ""}
                                                        </>
                                                    )
                                                    : ""}
                                            </span>
                                        </td>
                                        <td style={{ padding: '90px', textAlign: 'left', whiteSpace: 'pre' }} colSpan={3}>
                                            <span
                                                className=""
                                                dangerouslySetInnerHTML={{
                                                    __html: /Positive(\s*\(\+{1,3}\))?/.test(item.Result) || ["A", "L", "P"].includes(item.IsAbnormal)
                                                        ? `<b><u>${item.Result} ${item.RetestRecheck || ''}</u></b>`
                                                        : `${item.Result} ${item.RetestRecheck || ''}`
                                                }}
                                            />
                                        </td>
                                    </tr>
                                );
                            }
                            return null;
                        })}

                        {reportCommonNabl.length >= 4 && reportCommonNabl.map((item, index) => {
                            const shouldRenderRow = (!item.InvestigationID || item.InvestigationID <= 0)
                                || (!item.ReferenceRange?.trim() && !item.Units?.trim());

                            if (shouldRenderRow) {
                                return (
                                    <tr key={index} style={{ height: '0.23489in', fontSize: "10pt", whiteSpace: "nowrap" }}>
                                        <td colSpan={1} style={{ padding: '10px', whiteSpace: 'nowrap' }}>
                                            <strong>
                                                <span><Nabl item={item} /></span>
                                                <span dangerouslySetInnerHTML={{ __html: `  ${item.name}` }} />
                                            </strong>
                                            <span>
                                                {(!item?.SampleName || item.SampleName.trim() === "")
                                                    ? (!item?.MethodName || item.MethodName.trim() === "")
                                                        ? ""
                                                        : <><br /> </>
                                                    : <><br /> ({item.SampleName.trim()}</>
                                                }
                                            </span>
                                            <span>
                                                {(item?.SampleName && item.SampleName.trim() !== "" &&
                                                    item?.MethodName && item.MethodName.trim() !== "")
                                                    ? ","
                                                    : ""
                                                }
                                            </span>
                                            <span>
                                                {(!item?.MethodName || item.MethodName.trim() === "")
                                                    ? ((!item?.SampleName || item.SampleName.trim() === "")
                                                        ? ""
                                                        : ")")
                                                    : item.MethodName + ")"}
                                            </span>
                                            <span>
                                                {item?.IsRejected === "Y"
                                                    ? <><br />* Result Invalidated <br />{item?.Description}</>
                                                    : ""}
                                            </span>
                                            <span>
                                                {item?.Iswithheld === "Y"
                                                    ? <><br />* Result hold <br />{item?.Description}</>
                                                    : ""}
                                            </span>
                                        </td>
                                        <td style={{ padding: '90px', textAlign: 'left', whiteSpace: 'nowrap', }} colSpan={3}>
                                            <span>
                                                {/* Check if item.Result contains "Positive" and apply bold/underline if true */}
                                                {["A", "L", "P"].includes(item?.IsAbnormal) ? (
                                                    item?.RetestRecheck ? (
                                                        /Positive(\s*\(\+{1,3}\))?/.test(item.Result) ? (
                                                            <b><u>{item.Result} {item.RetestRecheck}</u></b>
                                                        ) : (
                                                            `${item.Result} ${item.RetestRecheck}`
                                                        )
                                                    ) : (
                                                        /Positive(\s*\(\+{1,3}\))?/.test(item.Result) ? (
                                                            <b><u>{item.Result}</u></b>
                                                        ) : (
                                                            item.Result
                                                        )
                                                    )
                                                ) : (
                                                    item?.RetestRecheck ? (
                                                        /Positive(\s*\(\+{1,3}\))?/.test(item.Result) ? (
                                                            <b><u>{item.Result} {item.RetestRecheck}</u></b>
                                                        ) : (
                                                            `${item.Result} ${item.RetestRecheck}`
                                                        )
                                                    ) : (
                                                        /Positive(\s*\(\+{1,3}\))?/.test(item.Result) ? (
                                                            <b><u>{item.Result}</u></b>
                                                        ) : (
                                                            item.Result
                                                        )
                                                    )
                                                )}
                                            </span>
                                        </td>
                                        <td style={{ padding: '10px', textAlign: 'center', whiteSpace: 'nowrap' }} colSpan={4}>
                                            <span dangerouslySetInnerHTML={{
                                                __html: `${item.ReferenceRange?.toString().trim() || item.ReferenceRange.toString().trim() !== "" ? item.ReferenceRange : ""}`
                                            }} />
                                        </td>
                                    </tr>
                                );
                            }
                            return null;
                        })}
                    </>
                )}

                {/* {reportCommonNabl && reportCommonNabl.length > 0 && reportCommonNabl.map((item, index) =>
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            paddingLeft: '6pt',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                          
                                  MedicalRemarks:  {item.MedicalRemarks}
                              
                        </td>
                    </tr>)} */}
                {reportCommonNabl && reportCommonNabl.length > 0 && reportCommonNabl
                    .filter(item => item.MedicalRemarks) // Only include items with MedicalRemarks
                    .map((item, index) => (
                        <tr style={{ fontSize: "10pt" }} key={index}>
                            <td style={{
                                padding: '2pt',
                                border: 'none',
                                paddingLeft: '6pt',
                                fontSize: "10pt"
                            }} colSpan={4} className="d-flex">
                                Medical Remarks: {item.MedicalRemarks}
                            </td>
                        </tr>
                    ))}

                <tr>
                    <td style={{ fontSize: '10pt' }} colSpan={5}>
                        <table>
                            {reportCommonNabl?.length > 0 && reportCommonNabl.reduce((acc, current) => {
                                if (!acc.some(item => item.grpid === current.grpid)) {
                                    acc.push(current);
                                }
                                return acc;
                            }, []).map((item, index) => (
                                <TabluarInterpretationMultiColumnNew
                                    key={index}
                                    object={convertInterpretationTo(interpretationList.filter(t => t.grpId === item.grpid))}
                                />

                            ))}
                        </table>
                    </td>
                </tr>
                <tr>
                    <td colSpan={5}>
                        <strong>Test Description:</strong>
                    </td>
                </tr>
                <tr>
                    <td colSpan={6}>
                        <p>Ebstein Barr virus (EBV) is the causative agent of infectious mononucleosis, Burkitts Lymphoma and Nasopharyngeal
                            carcinoma. Determination of avidity is an established method for reliable identification of primary infections. Initially in
                            an infection low - avidity antibodies are formed. Past infections are associated with high avidity antibodies.
                        </p>
                    </td>
                </tr>

                <tr>
                    <td colSpan={5}>
                        <strong>
                            Serological profiles of EBV-associated diseases:
                        </strong>
                    </td>
                </tr>

                <tr>
                    <td>

                        <table style={{ border: '1px solid black', borderCollapse: 'collapse', width: '100%' }}>
                            <tbody>
                                <tr>
                                    <td style={{ padding: '10px', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap', paddingLeft: '50px' }}>
                                        <strong>Clinical condition</strong>
                                    </td>
                                    <td style={{ padding: '10px', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap', paddingLeft: '150px ' }}>

                                    </td>
                                    <td style={{ padding: '10px', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap', paddingLeft: '0px' }}>
                                        <strong>&nbsp;EBV-CA IgG</strong>
                                    </td>
                                    <td style={{ padding: '10px', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap', paddingLeft: '0px' }}>
                                        <strong>&nbsp;EBV-CA-IgM</strong>
                                    </td>
                                    <td style={{ padding: '10px', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap', paddingLeft: '0px' }}>
                                        <strong>&nbsp;EBV-EA-IgG</strong>
                                    </td>
                                    <td style={{ padding: '10px', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap', paddingLeft: '0px' }}>
                                        <strong>&nbsp;EBNA-IgG</strong>
                                    </td>
                                    <td style={{ padding: '10px', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap', paddingLeft: '0px' }}>
                                        <strong>&nbsp;IgG Avidity</strong>
                                    </td>
                                </tr>

                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                        <strong>&nbsp;No infection with EBV</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'center', border: '1px solid black' }}>
                                        <strong></strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'center', border: '1px solid black' }}>
                                        <strong> -</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'center', border: '1px solid black' }}>
                                        <strong>-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'center', border: '1px solid black' }}>
                                        <strong>-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'center', border: '1px solid black' }}>
                                        <strong>-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'center', border: '1px solid black' }}>
                                        <strong>-</strong>
                                    </td>
                                </tr>

                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                        <strong>&nbsp;Infectious mononucleosis</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black', whiteSpace: 'nowrap' }}>
                                        &nbsp;Early phase
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;+/++
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;+
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;++
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;-
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;Low
                                    </td>
                                </tr>

                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black', whiteSpace: 'nowrap' }}>
                                        &nbsp;LATE PHASE
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;+/++
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;+/-
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;+/++
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;+/-
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;High
                                    </td>
                                </tr>

                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;Convalescence
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+/++</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+/-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;High
                                    </td>
                                </tr>

                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;infection a long time ago
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+/-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;High
                                    </td>
                                </tr>

                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;Reactivated
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+/-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;High
                                    </td>
                                </tr>

                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;Chronic
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+/++</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;High
                                    </td>
                                </tr>

                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                        <strong>&nbsp;Nasopharyngeal
                                            &nbsp;carcinoma</strong> (EBV-CA IgA &nbsp;++,
                                        EBV-EA-IgA)
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black', verticalAlign: 'top' }}>

                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black', verticalAlign: 'top' }}>
                                        <strong>&nbsp;++</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black', verticalAlign: 'top' }}>
                                        <strong>&nbsp;+/-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black', verticalAlign: 'top' }}>
                                        <strong>&nbsp;++</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black', verticalAlign: 'top' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black', verticalAlign: 'top' }}>
                                        &nbsp;High
                                    </td>
                                </tr>

                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                        <strong>&nbsp;Burkitt&apos;s lymphoma</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>

                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;++</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;++</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;High
                                    </td>
                                </tr>

                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black', verticalAlign: 'top' }}>
                                        <strong>&nbsp;Special serological &nbsp;constellations</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;Early phase without
                                        &nbsp;detectable anti CA - IgM
                                        &nbsp;or retarded formation of
                                        &nbsp;anti -IgM
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black', verticalAlign: 'top' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black', verticalAlign: 'top' }}>
                                        <strong>&nbsp;-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black', verticalAlign: 'top' }}>
                                        <strong>&nbsp;++</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black', verticalAlign: 'top' }}>
                                        <strong>&nbsp;-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black', verticalAlign: 'top' }}>
                                        &nbsp;Low
                                    </td>
                                </tr>

                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;Past infection with
                                        &nbsp;persisting anti VCA - IgM                            </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+/++</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+/-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;High
                                    </td>
                                </tr>


                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;Recent infection with IgM
                                        &nbsp;Reactivation
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+/++</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+/-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;High
                                    </td>
                                </tr>

                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;Early phase without
                                        &nbsp;detectable Anti-EA-IgG
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;+/++
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;+
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;-
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;-
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;Low
                                    </td>
                                </tr>

                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;Past infection with anti
                                        &nbsp;EBNA -1 loss
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+/++</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+/-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;High
                                    </td>
                                </tr>



                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;Past infection With
                                        &nbsp;retarded or absent  anti
                                        &nbsp;EBNA-1 conversion                             </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+/++</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+/-</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        <strong>&nbsp;+</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }}>
                                        &nbsp;High
                                    </td>
                                </tr>

                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '0pt', width: '0.24447in', border: '1px solid black' }}>
                                        <strong>&nbsp;Reactivated Infection</strong>
                                    </td>
                                    <td style={{ padding: '0pt', textAlign: 'left', border: '1px solid black' }} colSpan={6}>
                                        &nbsp;For the Characterisation of reactivated EBV infections in immuno-suppressive individuals or in
                                        &nbsp;persons with weakend immune system the determination of the virul load is recommended since
                                        &nbsp;the serological results often do not correlate with the results of direct tests.
                                    </td>

                                </tr>
                            </tbody>
                        </table>
                    </td>
                </tr>
            </Page>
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
        let reportTemplate = []
        let TEMPLATE_ID = templateId
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [data, graphData, reportCommonNabl, electroImages, clientStatus, ...imageSourceResponses] = await Promise.all([
                getInvestigationForMerged(pVisitId, orgId, TEMPLATE_ID, accession()),
                getGrpLevelReportGraphs(pVisitId, 220, TEMPLATE_ID, '239617834', 0),
                getInvestigationValuesReportCommonNabl(pVisitId, orgId, TEMPLATE_ID, accession()),
                getImagesForImmulite(pVisitId, orgId, TEMPLATE_ID, accession()),
                getClientStatus(pVisitId, orgId), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = data.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 4), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = data && data.length > 0 && data.map(item => item.DeptID).filter((value, index, self) => {
                return self.indexOf(value) === index;
            })
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, reportCommonNabl, data, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", electroImages, graphData, clientStatus, stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", electroImages: [], graphData: [], clientStatus: [], stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", electroImages: [], graphData: [], clientStatus: [], stationary: false } };
    }
}