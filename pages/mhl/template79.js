import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPatientBiographyForReportNew } from "@/services/template79-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { handleAccession, handleImage, handleTemplateId, convertInterpretationTo } from "@/utils/utils";
import React from "react";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new"
import { Page } from "@/components/mhl/page";
import { Nabl } from "@/components/mhl/Nabl";
import DataSeperator from "@/utils/dataSeperator";
// template No   : 79
// template name : InvestigationValuesReport4

let TEMPLATE_ID = 79;
export default function template79({ pVisitId, patientDetails, barcode, imageSource, interpretationList, draftStatus, orgs, nablData, image, stationary, patientBiographyReportNew }) {

    return (
        <>
            <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>

                <tr>
                    <td colSpan={12}>
                        <table style={{ fontSize: "9pt" }}>
                            {patientBiographyReportNew && patientBiographyReportNew.length > 0 &&

                                <tr className="top-header">
                                    <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', textAlign: 'left' }} colSpan={1}>
                                        Investigation
                                    </td>
                                    <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', textAlign: 'left', paddingLeft: '180px' }} colSpan={1}>
                                        Observed Value
                                    </td>
                                    {/* <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', textAlign: 'center' }} colSpan={1}>
                                </td>
                                <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', textAlign: 'center' }} colSpan={1}>
                                </td> */}
                                </tr>
                            }
                            {patientBiographyReportNew && patientBiographyReportNew.length > 0 && patientBiographyReportNew.map((item, index) =>

                                <tr key={index} style={{ height: '0.23489in', fontSize: '9pt' }}>
                                    <td colSpan={1} style={{ padding: '10px', whiteSpace: 'nowrap' }}>
                                        <span style={{ width: '50px' }}><Nabl item={item} /></span>
                                        <span
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    item?.NAME && item.NAME.split("- (")[0].indexOf("<font") >= 0
                                                        ? item.NAME.split("- (")[0]
                                                        : `<b><font size="2">${item?.NAME.split("- (")[0] || ""}</font></b>`
                                            }}
                                        />
                                        <span dangerouslySetInnerHTML={{
                                            __html: `${item.SampleName && item.MethodName ? "" : ""}`
                                        }} />
                                        <span dangerouslySetInnerHTML={{
                                            __html: `${item?.MethodName && item.MethodName !== ""
                                                ? (item?.SampleName && item.SampleName !== ""
                                                    ? ""
                                                    : "")
                                                : ""}
            `
                                        }} />
                                        <span
                                            dangerouslySetInnerHTML={{
                                                __html: item?.IsRejected === "Y"
                                                    ? `<br/>* Result Invalidated <br/>${item.Description || ""}`
                                                    : ""
                                            }}
                                        />
                                        <span
                                            dangerouslySetInnerHTML={{
                                                __html: item?.Iswithheld === "Y"
                                                    ? `<br/>* Result hold <br/>${item.Description || ""}`
                                                    : ""
                                            }}
                                        />
                                    </td>
                                    <td style={{ padding: '20px', textAlign: 'left', fontSize: '9pt', paddingLeft: '180px' }} className="asd" colSpan={1}>
                                        <span
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    (item?.IsAbnormal === "A" || item?.IsAbnormal === "L" || item?.IsAbnormal === "P")
                                                        ? (item?.RetestRecheck ?
                                                            `<b><u>${item.Result} ${item.RetestRecheck}</u></b>`
                                                            : `<b><u>${item.Result}</u></b>`)
                                                        : (item?.RetestRecheck
                                                            ? `${item.Result} ${item.RetestRecheck}`
                                                            : item.Result)
                                            }}
                                        />
                                    </td>
                                    {/* <td style={{ padding: '20px', textAlign: 'center', fontSize: '9pt' }} colSpan={1}>
                                        <span
                                            dangerouslySetInnerHTML={{
                                                __html: (item?.Units?.trim() === "" || item?.Units == null)
                                                    ? (typeof item?.InvestigationID === 'string' && item?.InvestigationID.trim() === "" || item?.InvestigationID == null
                                                        ? ""
                                                        : "")
                                                    : item?.Units
                                            }}
                                        />
                                    </td>
                                    <td style={{ padding: '20px', textAlign: 'center', fontSize: '9pt' }} colSpan={1}>
                                        <span
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    (item?.ReferenceRange?.trim() === "" || item?.ReferenceRange == null)
                                                        ? (item?.InvestigationID === "" || item?.InvestigationID == null
                                                            ? ""
                                                            : "")
                                                        : item?.ReferenceRange
                                            }}
                                        />
                                    </td> */}
                                </tr>
                            )}

                            {patientBiographyReportNew && patientBiographyReportNew.length > 0 && patientBiographyReportNew.map((item, index) => (
                                item?.MedicalRemarks?.trim() !== "" ? (
                                    <tr key={index} style={{ height: '0.23489in', fontSize: '9pt' }}>
                                        <td colSpan={12} style={{ padding: '10px' }}>
                                            <span
                                                dangerouslySetInnerHTML={{
                                                    __html: `Medical Remarks: ${item?.MedicalRemarks || ""}`
                                                }}
                                            />
                                        </td>
                                    </tr>
                                ) : null
                            ))}

                            {patientBiographyReportNew && patientBiographyReportNew.length > 0 && patientBiographyReportNew.map((item, index) => (
                                item?.Notes?.trim() !== "" ? (
                                    <tr key={index} style={{ fontSize: '9pt' }}>
                                        <td colSpan={12} style={{ padding: '10px' }}>
                                            {/* <div
                                                dangerouslySetInnerHTML={{
                                                    __html: `<b><u><font size="2"></font></u></b><br/>${item?.Notes?.trim() || ""}`
                                                }}
                                            /> */}
                                            <DataSeperator tableStyle={{ lineHeight: '1', fontSize: "9pt" }} htmlString={item.Notes} colSpan={4} />


                                        </td>
                                    </tr>
                                ) : null
                            ))}

                            {/* {patientBiographyReportNew && patientBiographyReportNew.length > 0 && patientBiographyReportNew.map((item, index) => (
                                (index < patientBiographyReportNew.length - 1 || (item?.InstrumentName?.trim() === "" || item?.InstrumentName == null)) ? (
                                    <tr key={index} style={{ height: '0.23489in', fontSize: '9pt' }}>
                                        <td colSpan={12} style={{ padding: '10px', width: '100%' }}>
                                            <span
                                                dangerouslySetInnerHTML={{
                                                    __html: `* Test done on ${item?.TestedDeviceNameList?.[0] || ""}`
                                                }}
                                            />
                                        </td>
                                    </tr>
                                ) : null
                            ))} */}
                        </table>
                    </td>
                </tr>



                {patientBiographyReportNew?.length > 0 && (
                    <tr >
                        <td colSpan={12} style={{ fontSize: '9pt', padding: 0 }}>
                            {patientBiographyReportNew.reduce((acc, current) => {
                                if (!acc.some(item => item.RootGroupID === current.RootGroupID)) {
                                    acc.push(current);
                                }
                                return acc;
                            }, [])
                                .map((item, index) => (
                                    <TabluarInterpretationMultiColumnNew
                                        key={index}
                                        object={convertInterpretationTo(
                                            interpretationList.filter(t => t.grpId === item.RootGroupID)
                                        )}
                                        colSpan={12}
                                        style={{ fontSize: '9pt', width: '100%' }}
                                    />
                                ))}
                        </td>
                    </tr>
                )}






            </Page>
        </>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId),
        ]);
        let reportTemplate = []
        let accession = () => accessionNumber
        TEMPLATE_ID = templateId
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [patientBiographyReportNew, ...imageSourceResponses] = await Promise.all([
                getPatientBiographyForReportNew(pVisitId, orgId, TEMPLATE_ID, accession()),
                ...imageSourcePromises
            ]);
            let accessionNumbers = accession();
            const interpretation = patientBiographyReportNew.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.RootGroupID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.RootGroupID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, 4),
                getPendingListPendingItems(pVisitId, orgId), ...interpretation]);
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = []
            let image = handleImage(stationary, orgs);
            return {
                props: {
                    reportTemplate, pVisitId, orgId, patientDetails, barcode, patientBiographyReportNew, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false
                },
            };
        } else {
            return {
                props: {
                    reportTemplate: [], pVisitId: [], orgId: [], valuesforNonPathology: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false
                },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: {
                reportTemplate: [], pVisitId: [], orgId: [], valuesforNonPathology: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false
            },
        };
    }

}