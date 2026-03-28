import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"
import { getInvestigationValuesReportCommon } from "@/services/template114-service"
import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
/**
 * 
 * template No   : 114
 * template name : InvestigationValuesCommonThyroid
 * 
 */
export default function template114({ pVisitId, orgId, requiredData, patientDetails, barcode, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary, investigationReportCommon }) {
    return (
        <>
            <Page templateId={114} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {/* <table style={{ tableLayout: 'auto', width: '150%' }}> */}

                <tr className="heading" style={{ height: '0.03125in' }}>
                    <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline' }}>
                       <p style={{marginLeft:"30px"}}> Investigation</p>
                    </td>
                    <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline', textAlign: 'left' }}>
                        Observed Value
                    </td>
                    <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline' }}>
                        Unit
                    </td>
                    <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline' }}>
                        Biological Reference Interval
                    </td>
                </tr>

                {investigationReportCommon && investigationReportCommon.length > 0 && investigationReportCommon.map((item, index) => {
                    const condition1 = item.InvestigationID != null && item.InvestigationID > 0;
                    const condition2 = item.ReferenceRange != null && item.ReferenceRange.trim() !== "" ||
                        item.Units != null && item.Units.trim() !== "";
                    const condition3 = (item.ReferenceRange == null || item.ReferenceRange.trim() === "") &&
                        (item.Units == null || item.Units.trim() === "");

                    if (condition1 || condition2 || condition3) {
                        return (
                            <tr key={index} style={{ height: '0.23489in', fontSize: '10pt' }}>
                                <td colSpan={condition3 ? 4 : 1} style={{ padding: '10px' }}>
                                    <strong style={{display:"flex"}}>
                                        <span>
                                            <div  style={{ width: "0.24447in"}}/>
                                            <Nabl item={item} />
                                            </span>
                                        <span dangerouslySetInnerHTML={{ __html: `${item.name || ''} <br>` }} />
                                    </strong>
                                    <div style={{marginLeft:"22px"}}>
                                    <span dangerouslySetInnerHTML={{
                                        __html: ` ${(item.SampleName == null || item.SampleName === "")
                                            ? (item.MethodName == null || item.MethodName === "")
                                                ? ""
                                                : "("
                                            : `(${item.SampleName}`}`
                                    }} />
                                    <span dangerouslySetInnerHTML={{
                                        __html: `${item.SampleName && item.MethodName ? "," : ""}`
                                    }} />

                                    <span dangerouslySetInnerHTML={{
                                        __html: `${(item.MethodName == null || item.MethodName === "")
                                            ? (item.SampleName == null || item.SampleName === "")
                                                ? ""
                                                : ")"
                                            : `${item.MethodName})`
                                            }`
                                    }} />
                                    <span dangerouslySetInnerHTML={{
                                        __html: `${item.IsRejected === "Y" ? `* Result Invalidated <br /> ${item.Description || ''}` : ""}`
                                    }} />
                                    <span dangerouslySetInnerHTML={{
                                        __html: `${item.Iswithheld === "Y" ? `* Result hold <br /> ${item.Description || ''}` : ""}`
                                    }} />
                                    </div>
                                </td>

                                <td style={{ padding: '10px', textAlign: 'left' }} colSpan={1}>
                                    {condition2 ? (
                                        <span dangerouslySetInnerHTML={{
                                            __html: ["A", "L", "P"].includes(item.IsAbnormal)
                                                ? `<b><u>${item.Result || ''} ${item.RetestRecheck || ''}</u></b>`
                                                : `${item.Result || ''} ${item.RetestRecheck || ''}`
                                        }} />
                                    ) : (
                                        <span>{item.Result || ""}</span>
                                    )}
                                </td>
                                <td style={{ padding: '10px', textAlign: 'left' }} colSpan={1}>
                                    <span>{item.Units || ""}</span>
                                </td>
                                <td style={{ padding: '20px', textAlign: 'left' }} colSpan={1}>
                                    <span dangerouslySetInnerHTML={{
                                        __html: item.ReferenceRange?.toString().trim() || ""
                                    }} />
                                </td>
                            </tr>
                        );
                    }
                    return null;
                })}
                {/* </table> */}

                <tr>
                    <td style={{ textDecoration: 'underline', display:"flex" }}>
                    <div  style={{ width: "0.24447in"}}/>

                        <strong>

                            INTERPRETATION

                        </strong>
                    </td>
                </tr>

               <tr>
                <td colSpan={4}>
                    <table>
                <tr style={{ height: '0.26929in' }}>
                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', fontWeight: 'bold', width: '13%' }}>
                        TSH
                    </td>
                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', fontWeight: 'bold' }}>
                        T3 / FT3
                    </td>
                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', fontWeight: 'bold' }}>
                        T4 / FT4
                    </td>
                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                        Suggested Interpretation for the Thyroid Function Tests Pattern
                    </td>
                </tr>
                <tr style={{ height: '0.26929in' }}>
                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', width: '13%' }}>
                        Within Range
                    </td>
                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>
                        Decreased
                    </td>
                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>
                        Within Range
                    </td>
                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>
                        • Isolated Low T3 - often seen in elderly & associated Non-Thyroidal illness. In elderly, the drop in T3 level can be up to 25%.
                    </td>
                </tr>

                <tr style={{ height: '0.26929in' }}>
                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', width: '13%' }}>
                        Raised
                    </td>
                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>
                        Within Range
                    </td>
                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>
                        Within Range
                    </td>
                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>
                        • Isolated High TSH, especially in the range of 4.7 to 15 mIU/ml, is commonly associated with Physiological & Biological TSH Variability. <br />
                        • Subclinical Autoimmune Hypothyroidism <br />
                        • Intermittent T4 therapy for hypothyroidism <br />
                        • Recovery phase after Non-Thyroidal illness
                    </td>
                </tr>
                <>
                    <tr style={{ height: '0.26929in' }}>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', width: '13%' }}>Raised</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>Decreased</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>Decreased</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>
                            • Chronic Autoimmune Thyroiditis<br />
                            • Post thyroidectomy, Post radioiodine<br />
                            • Hypothyroid phase of transient thyroiditis
                        </td>
                    </tr>
                    <tr style={{ height: '0.26929in' }}>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', width: '13%' }}>Raised or within Range</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>Raised</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>Raised or within Range</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>
                            • Interfering antibodies to thyroid hormones (anti-TPO antibodies)<br />
                            • Intermittent T4 therapy or T4 overdose<br />
                            • Drug interference - Amiodarone, Heparin, Beta blockers, steroids, anti-epileptics
                        </td>
                    </tr>
                </>
                <>
                    <tr style={{ height: '0.26929in' }}>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' , width: '13%'}}>Decreased</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>Raised or within Range</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>Raised or within Range</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>
                            • Isolated Low TSH - especially in the range of 0.1 to 0.4 often seen in elderly &amp; associated with Non-Thyroidal illness<br />
                            • Subclinical Hyperthyroidism<br />
                            • Thyroxine ingestion
                        </td>
                    </tr>
                    <tr style={{ height: '0.26929in' }}>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', width: '13%' }}>Decreased</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>Decreased</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>Decreased</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>
                            • Central Hypothyroidism<br />
                            • Non-Thyroidal illness<br />
                            • Recent treatment for Hyperthyroidism (TSH remains suppressed)
                        </td>
                    </tr>
                </>

                <>
                    <tr style={{ height: '0.26929in' }}>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', width: '13%' }}>Decreased</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>Raised</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>Raised</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>
                            • Primary Hyperthyroidism (Graves’ disease), Multinodular goitre, Toxic nodule<br />
                            • Transient thyroiditis: Postpartum, Silent (lymphocytic), Postviral (granulomatous, subacute, DeQuervain’s), Gestational thyrotoxicosis with hyperemesis gravidarum
                        </td>
                    </tr>
                    <tr style={{ height: '0.26929in' }}>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' , width: '13%'}}>Decreased or within Range</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>Raised</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>Within Range</td>
                        <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid' }}>
                            • T3 toxicosis<br />
                            • Non-Thyroidal illness
                        </td>
                    </tr>
                </>
                </table>
                </td>
               </tr>
                <tr>
                    <td colSpan={4} style={{ paddingLeft: '', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong>
                                References:</strong>  1.  Interpretation of thyroid function tests. Dayan et al. THE LANCET • Vol 357 • February 24, 2001 <br />
                                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;2.  Laboratory Evaluation of Thyroid Function, Indian Thyroid Guidelines, JAPI, January 2011,vol. 59
                            </p>

                        </div>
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
        let TEMPLATE_ID = templateId
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [investigationReportCommon, ...imageSourceResponses] = await Promise.all([
                getInvestigationValuesReportCommon(pVisitId, orgId, TEMPLATE_ID, accession()), , ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = investigationReportCommon.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 4), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = [];
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, investigationReportCommon, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}