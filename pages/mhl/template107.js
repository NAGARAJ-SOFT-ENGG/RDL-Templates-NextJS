import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { handleAccession, handleImage, convertInterpretationTo, handleTemplateId } from "@/utils/utils"
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import React from "react"
import { getInvestigationValuesReportCommonNabl } from "@/services/common"
import { Page } from "@/components/mhl/page"

let TEMPLATE_ID = 107;
export default function template107({ pVisitId, orgId, requiredData, patientDetails, barcode, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary, reportCommonNabl }) {
    return (
        <>
            <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>

                <tr>
                    <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', paddingLeft: '30px' }} colSpan={1}>
                        Investigation
                    </td>
                    <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', }} colSpan={1}>
                        Observed Value
                    </td>
                    <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px' }} colSpan={1}>
                        Unit
                    </td>
                    <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px' }} colSpan={1}>
                        Biological Reference Interval
                    </td>
                </tr>
                {reportCommonNabl && reportCommonNabl.length > 0 && reportCommonNabl.map((item, index) => {
                    const condition1 = item.InvestigationID != null && item.InvestigationID > 0;
                    const condition2 = item.ReferenceRange != null && item.ReferenceRange.trim() !== "" ||
                        item.Units != null && item.Units.trim() !== "";
                    const condition3 = (item.ReferenceRange == null || item.ReferenceRange.trim() === "") &&
                        (item.Units == null || item.Units.trim() === "");

                    if (condition1 || condition2 || condition3) {
                        return (
                            <>
                                <tr key={index} style={{ height: '0.23489in' }}>
                                    <td colSpan={(item.name == "<B><I><U>Immunofixation-quantitative Serum</U></I></B>" || item.name == "<B><I><U>Immunoglobulin Profile IgG, IgM and IgA, Serum</U></I></B>"
                                    ) ? 2 : !item?.Units ? 12 : 1} style={{ padding: '10px', paddingLeft: '30px' }}>
                                        <strong>
                                            <span style={{ fontSize: "10pt" }} dangerouslySetInnerHTML={{ __html: `${item.name || ''} </br>` }} />
                                        </strong>

                                        <span style={{ fontSize: "8pt" }} dangerouslySetInnerHTML={{
                                            __html: `${item.SampleName && item.MethodName ? `(${item.SampleName ?? ""}, ${item.MethodName ?? ""})` : item.SampleName ?? item.MethodName ?? ""}`
                                        }} />

                                        <span style={{ fontSize: "8pt" }} dangerouslySetInnerHTML={{
                                            __html: `${item.IsRejected === "Y" ? `* Result Invalidated <br /> ${item.Description || ''}` : ""}`
                                        }} />
                                        <span style={{ fontSize: "8pt" }} dangerouslySetInnerHTML={{
                                            __html: `${item.Iswithheld === "Y" ? `* Result hold <br /> ${item.Description || ''}` : ""}`
                                        }} />
                                    </td>

                                    <td style={{ padding: '10px', textAlign: 'left', fontSize: "10pt" }} colSpan={1}>
                                        {condition2 ? (
                                            <span dangerouslySetInnerHTML={{
                                                __html: ["A", "L", "P"].includes(item.isabnormal)
                                                    ? `<b><u>${item.Result || ''} ${item.retestrecheck || ''}</u></b>`
                                                    : `${item.Result || ''} ${item.retestrecheck || ''}`
                                            }} />
                                        ) : (
                                            <span>{item.Result || ""}</span>
                                        )}
                                    </td>

                                    <td style={{ padding: '10px', textAlign: 'left', fontSize: "10pt" }} colSpan={1}>
                                        <span>{item.Units || ""}</span>
                                    </td>

                                    <td style={{ padding: '10px', textAlign: 'left', fontSize: "10pt" }} colSpan={1}>
                                        <span dangerouslySetInnerHTML={{
                                            __html: item.ReferenceRange?.toString().trim() || ""
                                        }} />
                                    </td>
                                </tr>
                                {item.MedicalRemarks && item.MedicalRemarks.trim() !== "" ? (
                                    <tr style={{ fontSize: "10pt" }} key={index}>
                                        <td style={{ padding: '2pt', border: 'none', fontSize: "10pt" }} colSpan={10} >
                                            <div style={{ zIndex: 12, left: '2.57325in', padding: '2pt', border: 'none' }}>
                                                <p style={{ textAlign: 'left', color: '#000000', fontStyle: 'normal', textDecoration: 'none', paddingLeft: '26px' }}>
                                                    <span dangerouslySetInnerHTML={{ __html: `<strong>Medical Remarks:</strong> ${item.MedicalRemarks}` }} />
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : null}
                            </>
                        );
                    }

                    return null;




                })}

                <tr>
                    <td colSpan={4}>
                        <table>

                            {reportCommonNabl.length > 0 && reportCommonNabl.reduce((acc, current) => {
                                if (!acc.some(item => item.grpid === current.grpid)) {
                                    acc.push(current);
                                }
                                return acc;
                            }, []).map((item, index) => (
                                <TabluarInterpretationMultiColumnNew
                                    key={index}
                                    object={convertInterpretationTo(interpretationList.filter(t => t.grpId === item.grpid))}
                                    colSpan={5}
                                    style={{ paddingLeft: '33px', fontSize: '10pt' }}
                                />
                            ))}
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
        let accession = () => accessionNumber
        TEMPLATE_ID = templateId
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [reportCommonNabl, ...imageSourceResponses] = await Promise.all([
                getInvestigationValuesReportCommonNabl(pVisitId, orgId, TEMPLATE_ID, accession()), , ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = reportCommonNabl.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.grpid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.grpid, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 4), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = []
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, reportCommonNabl, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}