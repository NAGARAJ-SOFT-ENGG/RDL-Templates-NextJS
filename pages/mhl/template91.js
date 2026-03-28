import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getCommonGroupNameForFish } from "@/services/common"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"
import { getInvestigation } from "@/services/mhl-service"
import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
/**
 *
 * template No   : 91
 * template name : InvestigationValuesCommon
 *
 */


let TEMPLATE_ID = 91;
export default function template91({ pVisitId, patientDetails, barcode, imageSource, draftStatus, orgs, nablData, image, stationary, investigation }) {
    let investigationFormatted = [];
    if (investigation?.length > 0) {
        // if (investigation[0][TEMPLATE_ID]) {
        //     investigationFormatted = investigation[0][TEMPLATE_ID];
        // }
        const match = investigation.find(item => item[TEMPLATE_ID]);
        investigationFormatted = match ? match[TEMPLATE_ID] : [];
    }

    return (
        <>
            <Page templateId={91} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                <tr className="top-header">
                    <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px' }} colSpan={1}>
                        Investigation
                    </td>
                    <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px' }} colSpan={1}>
                        Observed Value
                    </td>
                    <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px' }} >
                        Unit
                    </td>
                    <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px' }} colSpan={1}>
                        Biological Reference Interval
                    </td>
                </tr>


                {investigationFormatted && investigationFormatted.length > 0 && investigationFormatted.map((item, index) => {
                    const condition1 = (item.InvestigationID == null || item.InvestigationID <= 0);
                    const condition2 = item.InvestigationID == null || item.InvestigationID <= 0
                        ? true
                        : (
                            (item.ReferenceRange == null || item.ReferenceRange.trim() === '') &&
                            (item.Units == null || item.Units.trim() === '')
                        )
                            ? false
                            : true;
                    const condition3 = item.InvestigationID == null || item.InvestigationID <= 0
                        ? true
                        : (
                            (item.ReferenceRange == null || item.ReferenceRange.trim() === '') &&
                            (item.Units == null || item.Units.trim() === '')
                        )
                            ? true
                            : false;
                    if (condition1 || condition2 || condition3) {
                        return (
                            <tr key={index} style={{ height: '0.23489in', fontSize: '10pt' }}>
                                <td colSpan={1} style={{ padding: '10px' }}>
                                    <span style={{ width: '50px' }}><Nabl item={item} /></span>
                                    <strong>
                                        <span dangerouslySetInnerHTML={{ __html: `${item.name} </br>` }} />
                                    </strong>

                                    <span dangerouslySetInnerHTML={{
                                        __html: (item.SampleName || item.MethodName)
                                            ? `(${item.SampleName || ""}${item.SampleName && item.MethodName ? ", " : ""}${item.MethodName || ""})`
                                            : ""
                                    }} />
                                    <span dangerouslySetInnerHTML={{
                                        __html: `${item.IsRejected === "Y" ? `* Result Invalidated <br /> ${item.Description || ''}` : ""}`
                                    }} />
                                    <span dangerouslySetInnerHTML={{
                                        __html: `${item.Iswithheld === "Y" ? `* Result hold <br /> ${item.Description || ''}` : ""}`
                                    }} />
                                </td>
                                <td style={{ padding: '10px', textAlign: 'center', whiteSpace: 'nowrap' }} colSpan={1}>
                                    {condition2 ? (
                                        <span dangerouslySetInnerHTML={{
                                            __html: ["A", "L", "P"].includes(item.isabnormal)
                                                ? `<b><u>${item.Result || ''} ${item.retestrecheck || ''}</u></b>`
                                                : `${item.Result || ''} ${item.retestrecheck || ''}`
                                        }} style={{ whiteSpace: 'nowrap' }} />
                                    ) : (
                                        <span style={{ whiteSpace: 'nowrap' }}>{item.Result || ""}</span>
                                    )}
                                </td>
                                <td style={{ padding: '10px' }} colSpan={1}>
                                    <span>{item.Units || ""}</span>
                                </td>
                                <td style={{ padding: '10px' }} colSpan={1}>
                                    <span dangerouslySetInnerHTML={{
                                        __html: item.ReferenceRange?.toString().trim() || ""
                                    }} />
                                </td>
                            </tr>
                        );
                    }
                    return null;
                }
                )}
                {/* {investigation && investigation.length > 0 && investigation.map((item, index) => (
                    <>
                        {item.MedicalRemarks && item.MedicalRemarks.trim() !== "" && (
                            <tr style={{ height: "0.03125in" }} key={index}>
                                <td colSpan={5} style={{ padding: "2pt" }}>
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: `Medical Remarks: ${item.MedicalRemarks}`,
                                        }}
                                        style={{
                                            fontSize: "9pt",
                                            paddingLeft: "2pt",
                                            paddingRight: "2pt",
                                            paddingTop: "2pt",
                                            paddingBottom: "2pt",
                                            border: "none",
                                        }}
                                    />
                                </td>
                            </tr>
                        )}

                        {item.Notes && item.Notes.trim() !== "" && (
                            <tr key={index}>
                                <td
                                    colSpan={5}
                                    style={{
                                        paddingLeft: "2pt",
                                        paddingRight: "2pt",
                                        paddingTop: "2pt",
                                        paddingBottom: "2pt",
                                        border: "none",
                                    }}
                                >
                                    <div
                                        style={{
                                            fontSize: "9pt",
                                            fontStyle: "normal",
                                            fontFamily: "Arial",
                                            lineHeight: "16px",
                                        }}
                                        dangerouslySetInnerHTML={{
                                            __html: `<b><u><font size='2'></font></u></b><br/>${item.Notes.trim()}`,
                                        }}
                                    />
                                </td>
                            </tr>
                        )}
                        {item.subgroupinterpretation && item.subgroupinterpretation.trim() !== "" && (
                            <tr key={index}>
                                <td
                                    colSpan={5}
                                    style={{
                                        paddingLeft: "2pt",
                                        paddingRight: "2pt",
                                        paddingTop: "2pt",
                                        paddingBottom: "2pt",
                                        border: "none",
                                    }}
                                >
                                    <div
                                        style={{
                                            fontSize: "9pt",
                                            fontStyle: "normal",
                                            fontFamily: "Arial",
                                            lineHeight: "16px",
                                        }}
                                        dangerouslySetInnerHTML={{
                                            __html: `<b><u><font size='2'></font></u></b><br/>${item.Notes.trim()}`,
                                        }}
                                    />
                                </td>
                            </tr>
                        )}
                    </>
                ))} */}

            </Page>
        </>
    )
}
export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        const [patientDetails, barcode, Name] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId),
            getCommonGroupNameForFish(pVisitId, orgId)
        ])
        let reportTemplate = []
        let accession = () => accessionNumber
        TEMPLATE_ID = templateId
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [investigation, ...imageSourceResponses] = await Promise.all([
                getInvestigation(pVisitId, orgId), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = investigation.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 4), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = []
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, Name, investigation, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}