import { Page } from "@/components/mhl/page"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { handleAccession, handleImage } from "@/utils/utils"
import React from "react"
import { getInvestigationValuesReportCommonNabl } from "@/services/common"
import { Nabl } from "@/components/mhl/Nabl"
// template No   : 101
// template name : InvestigationValuesCommonVitamin

export default function template101({ pVisitId, patientDetails, barcode, imageSource, draftStatus, orgs, nablData, image, stationary, reportCommonNabl }) {
    return (
        <>
            <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                <tr >
                    <td>
                        <table style={{ width: "200%" }}>
                            <tr className="top-header" >
                                <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px' }} colSpan={1}>
                                    Investigation
                                </td>
                                <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px' }} colSpan={1}>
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
                                        <tr key={index} style={{ height: '0.23489in', fontSize: '10pt' }}>
                                            <td colSpan={1} style={{ padding: '10px' }}>
                                                <span style={{ width: '50px' }}><Nabl item={item} /></span>
                                                <strong>
                                                    <span dangerouslySetInnerHTML={{ __html: `${item.name || ''} </br>` }} />
                                                </strong>
                                                <span dangerouslySetInnerHTML={{
                                                    __html: `${item.SampleName && item.MethodName ? `(${item.SampleName ?? ""}, ${item.MethodName ?? ""})` : item.SampleName ?? item.MethodName ?? ""}`
                                                }} />

                                                <span dangerouslySetInnerHTML={{
                                                    __html: `${item.IsRejected === "Y" ? `* Result Invalidated <br /> ${item.Description || ''}` : ""}`
                                                }} />
                                                <span dangerouslySetInnerHTML={{
                                                    __html: `${item.Iswithheld === "Y" ? `* Result hold <br /> ${item.Description || ''}` : ""}`
                                                }} />
                                            </td>
                                            <td style={{ padding: '10px', textAlign: 'center' }} colSpan={1}>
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
                            })}
                        </table>
                    </td>
                </tr>
                {reportCommonNabl && reportCommonNabl.length > 0 && reportCommonNabl.map((item, index) => {
                    return (
                        (!item?.MedicalRemarks || item?.MedicalRemarks.trim() === "") ? null : (
                            <tr style={{ height: '0.03125in' }} key={index}>
                                <td colSpan="5" style={{ paddingLeft: '21pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                    <span
                                        style={{ fontSize: '9pt' }}
                                        dangerouslySetInnerHTML={{
                                            __html: `Medical Remarks: ${item?.MedicalRemarks}`,
                                        }}
                                    />
                                </td>
                            </tr>
                        )
                    );
                })}

                <tr>
                    <td style={{ padding: '2pt', border: 'none', fontSize: '12px', paddingLeft: '26px' }} colSpan={8}>
                        <strong>INTERPRETATION:</strong>
                    </td>
                </tr>
                <tr style={{ fontSize: "10pt" }}>
                    <td colSpan={8} style={{ paddingLeft: '26px' }}>
                        <ul>
                            <li>Vitamin D is a fat soluble vitamin and exists in two main forms as cholecalciferol (vitamin D3) which is synthesized in skin from 7-dehydrocholesterol in response to sunlight exposure & Ergocalciferol(vitamin D2) present mainly in dietary sources.Both cholecalciferol & Ergocalciferol are converted to 25(OH)vitamin D in liver. Testing for 25(OH) vitamin D is recommended as it is the best indicator of vitamin D nutritional status.
                            </li>
                            <li>For diagnosis of vitamin D deficiency it is recommended to have clinical correlation with serum 25(OH)vitamin D, serumcalcium, serum PTH.An inverse relationship exists between PTH and 25(OH)D levels, Parathyroid hormone levels start to rise at 25(OH)D levels below 31 ng/mL & usually decrease after the correction of vitamin D insufficiency.Thus, restoration of PTH and 25(OH)D levels to normalcy after adequate vitamin D replacement therapy is a useful monitoring strategy.During monitoring of oral vitamin D therapy- suggested testing interval for serum 25(OH)vitamin D is after 12 weeks of treatment.However, the time to achieve sufficient vitamin D levels significant seasonal(especially winter) & individual variability depending on age, body fat, sun exposure, physical activity, genetic factors(especially variable vitamin D receptor responses), associated liver or renal disease, malabsorption syndromes and magnesium deficiency influencing the vitamin D metabolism.</li>
                        </ul>
                    </td>
                </tr>
                <tr>
                    <td colSpan={5}>
                        <div style={{ paddingLeft: '26px' }}>
                            <table style={{ fontSize: '10pt' }}>
                                <tr style={{ height: '0.00489in', fontSize: '10pt', width: '100pt' }}>
                                    <td style={{ padding: '10px', textAlign: 'left', border: '1px solid black', fontSize: '10pt' }} colSpan={1}>
                                        <strong>PTH</strong>
                                    </td>
                                    <td style={{ padding: '10px', textAlign: 'left', border: '1px solid black', fontSize: '10pt' }} colSpan={1}>
                                        <strong>Vitamin D</strong>
                                    </td>
                                    <td style={{ padding: '10px', textAlign: 'left', border: '1px solid black', fontSize: '10pt' }} colSpan={1}>
                                        <strong>Suggested Interpretation for Vitamin D & PTH Correlation</strong>
                                    </td>
                                </tr>
                                <tr style={{ height: '0.00489in', fontSize: '8pt' }}>
                                    <td style={{ padding: '10px', textAlign: 'left', border: '1px solid black', fontSize: '10pt' }} colSpan={1}>
                                        Normal
                                    </td>
                                    <td style={{ padding: '10px', textAlign: 'left', border: '1px solid black', fontSize: '10pt' }} colSpan={1}>
                                        Deficient or insufficient
                                    </td>
                                    <td style={{ padding: '10px', textAlign: 'left', border: '1px solid black', fontSize: '10pt' }} colSpan={1}>
                                        Vitamin D insufficiency with blunted PTH response, possibly due to associated magnesium deficiency or dietary calcium intake.
                                    </td>
                                </tr>
                                <tr style={{ height: '0.00489in', fontSize: '8pt' }}>
                                    <td style={{ padding: '10px', textAlign: 'left', border: '1px solid black', fontSize: '10pt' }} colSpan={1}>
                                        Raised
                                    </td>
                                    <td style={{ padding: '10px', textAlign: 'left', border: '1px solid black', fontSize: '10pt' }} colSpan={1}>
                                        Deficient or insufficient
                                    </td>
                                    <td style={{ padding: '10px', textAlign: 'left', border: '1px solid black', fontSize: '10pt' }} colSpan={1}>
                                        Vitamin D insufficiency/deficiency with secondary hyperparathyroidism, or possibly primary hyperparathyroidism masked by co-existent vitamin D deficiency.
                                    </td>
                                </tr>
                                <tr style={{ height: '0.00089in', fontSize: '8pt' }}>
                                    <td style={{ padding: '10px', textAlign: 'left', border: '1px solid black', fontSize: '10pt' }} colSpan={1}>
                                        Low
                                    </td>
                                    <td style={{ padding: '10px', textAlign: 'left', border: '1px solid black', fontSize: '10pt' }} colSpan={1}>
                                        Deficient or insufficient
                                    </td>
                                    <td style={{ padding: '10px', textAlign: 'left', border: '1px solid black', fontSize: '10pt' }} colSpan={1}>
                                        Further correlation with serum calcium is suggested-
                                        <ol>
                                            <li>Associated low or normal serum calcium consider possibility of Improper PTH response to calcium, probably hypoparathyroidism with vitamin D deficiency, Preanalytical causes - as PTH being a labile analyte, Repeat testing may be advisable if indicated.</li>
                                            <li>Associated high serum calcium consider possibility of physiological PTH response to high calcium & suspect non-parathyroid related diseases like unsuspected stimulation of bone resorption (as with thyrotoxicosis, immobilization, Paget&apos;s disease), possibility of
                                                malignancy with increased PTH-rp (paraneoplastic syndromes)</li>
                                        </ol>
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr style={{ height: '0.00089in', }}></tr>
                <tr style={{ fontSize: "9pt" }}>
                    <td colSpan={9}>
                        <ol>
                            <li>Holick MF et al. Evaluation, Treatment & Prevention of Vitamin D Deficiency. Endocrine Society Clinical Practice Guidelines. J Clin Endo Metab. June 2011</li>
                            <li>Relationship Between Serum PTH Levels, Vitamin D Sufficiency & Calcium Intake. JAMA, Nov. 9, 2005, Vol 294, No. 18</li>
                        </ol>
                    </td>
                </tr>

            </Page>
        </>
    )
}
export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate =[]
        let TEMPLATE_ID = templateId
        let accession = () => handleAccession(accessionNumber, status, reportTemplate, templateId)
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [reportCommonNabl, ...imageSourceResponses] = await Promise.all([
                getInvestigationValuesReportCommonNabl(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = reportCommonNabl.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 4), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = [];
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