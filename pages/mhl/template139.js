import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { handleImage } from "@/utils/utils"
import React from "react"
import { getInvestigationValuesReportCommonSummary, getOrderedInvestigationsandClosed, getReviewsAndComments, getPendingItemsListWithTAT, getresulttrends, getResultTrendsImages } from "@/services/template139-service"
import { getSubTrendInvestigationValuesReport } from "@/services/sub-trend"
import { Page } from "@/components/mhl/page"
import { PageWithoutTable } from "@/components/mhl/pageWithoutTable"
/**
 * 
 * template No   : 139
 * template name : DetailedSummaryReport
 * 
 */
let TEMPLATE_ID = 139;
export default function template139({ investigationValuesReportCommonSummary, orderInvestigationandClosed, resultTrendsImages, reviewsAndComments, pendingItemsListWithTAT, pVisitId, patientDetails, barcode, imageSource, draftStatus, orgs, nablData, image, stationary, resultTrends }) {
    const chunkArray = (array, size) => {
        const result = [];
        for (let i = 0; i < array.length; i += size) {
            result.push(array.slice(i, i + size));
        }
        return result;
    };

    const groupedImages = resultTrendsImages
        ? chunkArray(Object.entries(resultTrendsImages), 2)
        : [];

    return (
        <>
            <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {investigationValuesReportCommonSummary && investigationValuesReportCommonSummary.length > 0 &&

                    <tr style={{ fontSize: "10pt" }} className="top-header">
                        <td style={{ fontWeight: 'bold', fontSize: "10pt" }} colSpan={4} >
                            <div className="d-flex justify-content-center">
                                <p style={{ textAlign: 'center', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                                    SUMMARY REPORT
                                </p>
                            </div>
                        </td>
                    </tr>
                }

                {investigationValuesReportCommonSummary && investigationValuesReportCommonSummary.length > 0 &&
                    <tr className="abnormal-header">
                        <td colSpan={4}  >
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <tr style={{ height: '0.22813in', backgroundColor: 'silver', border: '1px solid' }}>
                                    <td style={{ padding: '0pt', fontFamily: 'Trebuchet MS', fontWeight: 'bold', textAlign: 'left', whiteSpace: 'nowrap' }} >
                                        Investigation Outside Reference Range (Abnormal)
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                }
                {investigationValuesReportCommonSummary && investigationValuesReportCommonSummary.length > 0 &&
                    <tr className="abnormal-heading">
                        <td style={{ width: '100%' }} colSpan={4}>
                            <table style={{ width: "100%", border: '1px solid', borderBottom: '0px', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr>
                                        <th style={{ width: '40%' }}></th>
                                        <th style={{ width: '18%' }}></th>
                                        <th style={{ width: '12%' }}></th>
                                        <th style={{ width: '30%' }}></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="top-header">
                                        <td style={{ fontWeight: 'bold', padding: "10pt" }}>
                                            Investigation
                                        </td>
                                        <td style={{
                                            fontWeight: 'bold',
                                        }}>
                                            Observed Value
                                        </td>
                                        <td style={{ fontWeight: 'bold', }}>
                                            Unit
                                        </td>
                                        <td style={{ fontWeight: 'bold', padding: "10pt" }}>
                                            Biological Reference Interval
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </td>
                    </tr>
                }
                {investigationValuesReportCommonSummary && investigationValuesReportCommonSummary.length > 0 && investigationValuesReportCommonSummary.map((item, index) => {
                    if (["Neutrophilia", "Leucocytosis"].includes(item.NAME)) {
                        return null;
                    }
                    const condition1 = item.InvestigationID != null && item.InvestigationID > 0;
                    const condition2 = item.ReferenceRange != null && item.ReferenceRange.trim() !== "" ||
                        item.Units != null && item.Units.trim() !== "";
                    const condition3 = (item.ReferenceRange == null || item.ReferenceRange.trim() === "") &&
                        (item.Units == null || item.Units.trim() === "");
                    if (condition1 || condition2 || condition3) {
                        return (
                            <tr className="abnormal-content">
                                <td style={{ width: '100%' }} colSpan={4}>
                                    <table style={{ width: "100%", border: '1px solid', borderTop: '0px', borderBottom: '0px', borderCollapse: 'collapse' }}>
                                        <thead>
                                            <tr>
                                                <th style={{ width: '40%' }}></th>
                                                <th style={{ width: '18%' }}></th>
                                                <th style={{ width: '12%' }}></th>
                                                <th style={{ width: '30%' }}></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr key={index} style={{ height: '0.23489in', fontSize: '10pt' }}>
                                                <td style={{ padding: '10px', verticalAlign: "top" }} colSpan={condition3 ? 4 : 1}>
                                                    <strong>
                                                        <span dangerouslySetInnerHTML={{ __html: `${item.NAME || ''} </br>` }} />
                                                    </strong>
                                                    <span dangerouslySetInnerHTML={{
                                                        __html: `${item.SampleName || item.MethodName ? `(${item.SampleName ?? ""} ${item.MethodName ?? ""})` : item.SampleName ?? item.MethodName ?? ""}`
                                                    }} />
                                                    <span dangerouslySetInnerHTML={{
                                                        __html: `${item.IsRejected === "Y" ? `* Result Invalidated <br /> ${item.Description || ''}` : ""}`
                                                    }} />
                                                    <span dangerouslySetInnerHTML={{
                                                        __html: `${item.Iswithheld === "Y" ? `* Result hold <br /> ${item.Description || ''}` : ""}`
                                                    }} />
                                                </td>
                                                <td style={{ verticalAlign: "top" }}>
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

                                                <td style={{ verticalAlign: "top" }}>
                                                    <span>{item.Units || ""}</span>
                                                </td>

                                                <td style={{ padding: '10px', verticalAlign: "top" }}>
                                                    <span dangerouslySetInnerHTML={{
                                                        __html: item.ReferenceRange?.toString().trim() || ""
                                                    }} />
                                                </td>
                                            </tr>
                                            {item.MedicalRemarks != "" && item.MedicalRemarks != null &&
                                                <tr>
                                                    <td colSpan={4} style={{ padding: '10px', fontSize: "9pt" }}>
                                                        Medical Remarks : {item.MedicalRemarks}
                                                    </td>
                                                </tr>}
                                        </tbody>
                                    </table>
                                </td>
                            </tr>
                        );
                    }
                    return null;
                })}
                {investigationValuesReportCommonSummary && investigationValuesReportCommonSummary.length > 0 &&
                    <tr className="abnormal-border" style={{ height: "15px" }}>
                        <td colSpan={4} >
                            <table style={{ width: '100%', height: '1px', background: 'black' }}>

                            </table>
                        </td>
                    </tr>
                }


                {orderInvestigationandClosed && orderInvestigationandClosed.length > 0 &&
                    <tr className="normal-header">
                        <td colSpan={4} >
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <tr style={{ height: '0.22813in' }}>
                                    <td ></td>
                                </tr>
                                <tr style={{ height: '0.22813in', backgroundColor: 'silver', border: '1px solid' }}>
                                    <td style={{ padding: '2pt', fontFamily: 'Trebuchet MS', fontWeight: 'bold', textAlign: 'left', whiteSpace: 'nowrap' }} >
                                        Investigation Within Reference Range (Normal)
                                    </td>
                                </tr>

                            </table>
                        </td>
                    </tr>
                }
                {orderInvestigationandClosed && orderInvestigationandClosed.length > 0 && orderInvestigationandClosed.map((item, index) =>
                    <tr className="normal-content">
                        <td colSpan={4} >
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <tbody>
                                    <tr key={index} style={{ height: '0.22813in' }}>
                                        <td style={{ border: '1px solid', padding: '2pt', fontSize: '9pt' }}>
                                            {item.Name}
                                        </td>

                                    </tr>
                                </tbody>
                            </table>
                        </td>
                    </tr>
                )}
                <tr>
                    <td colSpan={12} >
                        {reviewsAndComments && reviewsAndComments.filter(item => item.Comments).length > 0 && (
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <tr style={{ height: '0.22813in' }}>
                                    <td ></td>
                                </tr>
                                <tr style={{ height: '0.32813in', backgroundColor: 'silver', border: 'solid' }}>
                                    <td colSpan="3" style={{ padding: '2pt', fontFamily: 'Trebuchet MS', fontWeight: 'bold', textAlign: 'left', }}>
                                        Review comments from Pathologist
                                    </td>
                                </tr>
                                {reviewsAndComments
                                    .filter(item => item.Comments)
                                    .map((item, index) => (
                                        <tr key={index} style={{ height: '0.32813in' }}>
                                            <td style={{ border: 'solid', padding: '2pt', fontSize: '9pt' }}>
                                                {item.Comments}
                                            </td>
                                        </tr>
                                    ))}
                            </table>
                        )}
                    </td>
                </tr>
                <tr>
                    <td colSpan={4}>
                        {pendingItemsListWithTAT && pendingItemsListWithTAT.some(item => item.Name || item.TATDateTime) && (
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <tr style={{ height: '0.22813in' }}>
                                    <td ></td>
                                </tr>
                                <tr style={{ height: '0.32813in', backgroundColor: 'silver', border: '1px solid' }}>
                                    <td colSpan="3" style={{ padding: '2pt', fontFamily: 'Trebuchet MS', fontWeight: 'bold', textAlign: 'left', }} >
                                        Pending Reports
                                    </td>
                                </tr>
                                <tr style={{ height: '0.32813in' }}>
                                    <td style={{ border: '1px solid', padding: '2pt', fontWeight: 'bold', fontSize: '9pt', textAlign: 'left' }}>
                                        Investigations
                                    </td>
                                    <td style={{ border: '1px solid', padding: '2pt', fontWeight: 'bold', fontSize: '9pt', textAlign: 'center' }}>
                                        Committed Date
                                    </td>
                                </tr>
                                {pendingItemsListWithTAT.filter(item => item.Name || item.TATDateTime).map((item, index) => (
                                    <tr key={index} style={{ height: '0.32813in' }}>
                                        <td style={{ border: '1px solid', padding: '2pt', fontSize: '9pt' }}>
                                            {item.Name}
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', fontSize: '9pt', textAlign: 'right' }}>
                                            {new Date(item.TATDateTime).toLocaleString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', })}
                                        </td>
                                    </tr>
                                ))}
                            </table>
                        )}
                    </td>
                </tr>


                {/* </Page> */}


                {/* <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}> */}
                {resultTrends && resultTrends.length > 0 &&
                    <tr>
                        <td colSpan={12} >
                            <table style={{ width: '50%', borderCollapse: 'collapse' }}>
                                <tr style={{ height: '0.22813in' }}>
                                    <td ></td>
                                </tr>
                                <tr style={{ height: '0.22813in', backgroundColor: 'silver', border: '1px solid' }}>
                                    <td style={{ padding: '2pt', fontFamily: 'Trebuchet MS', fontWeight: 'bold', textAlign: 'left', whiteSpace: 'nowrap' }} >
                                        Result Trend (For selected tests used for followup)
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                }

                <>
                    {groupedImages.length > 0 && groupedImages.map((chunk, rowIndex) => (
                        <tr key={rowIndex}>
                            <td colSpan={4}>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                                    {chunk.map(([name, src], index) => (
                                        <div key={index} className={'mt-4'}>
                                            <p style={{ textAlign: 'center', fontWeight: 'bold', fontFamily: 'arial' }}>{name}</p>
                                            <img src={`data:image/png;base64,${src}`} alt={name} style={{ width: '100%', height: 'auto' }} />
                                        </div>
                                    ))}
                                </div>
                            </td>
                        </tr>
                    ))}
                </>
            </Page>



        </>

    )
}
export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, templateId, groupIds } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId),
        ]);
        let reportTemplate = []
        let accession = () => accessionNumber
        TEMPLATE_ID = templateId
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [investigationValuesReportCommonSummary, orderInvestigationandClosed, subTrendInvestigationValuesReport, reviewsAndComments, pendingItemsListWithTAT, resultTrends, resultTrendsImages, ...imageSourceResponses] = await Promise.all([
                getInvestigationValuesReportCommonSummary(pVisitId, orgId, TEMPLATE_ID, 0, groupIds, ""),
                getOrderedInvestigationsandClosed(pVisitId, orgId, 0),
                getSubTrendInvestigationValuesReport(pVisitId, orgId, TEMPLATE_ID, 0),
                getReviewsAndComments(pVisitId, orgId),
                getPendingItemsListWithTAT(pVisitId, orgId),
                getresulttrends(pVisitId, orgId, ""),
                getResultTrendsImages(pVisitId, orgId), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = investigationValuesReportCommonSummary.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, 4),
                getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = []
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, investigationValuesReportCommonSummary, orderInvestigationandClosed, resultTrendsImages, subTrendInvestigationValuesReport, reviewsAndComments, resultTrends, pendingItemsListWithTAT, pVisitId, orgId, patientDetails, barcode, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}
