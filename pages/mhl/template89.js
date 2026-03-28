import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getInvestigationValuesMicro } from "@/services/template89-service";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";

/**
 *
 * template No   : 89
 * template name : MicroBiology3
 *
 */

export default function Template89({ pVisitId, orgId, requiredData, groupNameForFish, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) {


    return (
        <>
            <Page templateId={89} noHeader data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary}>

                {data && data.length > 0 &&
                    <tr>
                        <td colSpan={4}>
                            <table style={{ width: '7.52791in', borderCollapse: 'collapse', marginTop: '0.03981in', marginLeft: '0.38188in' }}>
                                <tbody>
                                    {/* First Row */}
                                    <tr style={{}}>
                                        <td colSpan="5" style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '12pt', padding: '2pt' }}>
                                        </td>
                                    </tr>

                                    {/* Second Row */}
                                    <tr style={{}}>
                                        <td colSpan="3" style={{ textAlign: 'center', fontWeight: 'bold', border: '1px solid', padding: '2pt' }}>
                                            Observed Value
                                        </td>
                                        <td style={{ textAlign: 'center', fontWeight: 'bold', border: '1px solid', padding: '2pt' }}>
                                            Interpretation
                                        </td>
                                        <td style={{ textAlign: 'center', fontWeight: 'bold', border: '1px solid', padding: '2pt' }}>
                                            Biological Reference Interval
                                        </td>
                                    </tr>
                                    {data && data.length > 0 && data.map((item, index) =>
                                        <React.Fragment key={index}>
                                            {(!item.PatientvisiId || item.Name?.Value.trim() === "<B>Microscopy Result</B>") ?
                                                <tr style={{}}>
                                                    <td style={{ width: '0.24447in', textAlign: 'center' }}>
                                                        <Nabl item={item} />
                                                    </td>
                                                    <td colSpan="2" style={{ textAlign: 'center', border: '1px solid', padding: '2pt' }}>
                                                        {item.Result.split(",")[0]}
                                                    </td>
                                                    <td style={{ textAlign: 'center', border: '1px solid', padding: '2pt' }}>
                                                        {item.Result.split(",").length <= 1
                                                            ? ",".split(",")[1]
                                                            : item.Result.split(",")[1]}
                                                    </td>
                                                    <td style={{ textAlign: 'left', border: '1px solid', padding: '2pt' }}>
                                                        {item.ReferenceRange}
                                                    </td>
                                                </tr> : null}

                                        </React.Fragment>
                                    )}
                                    {/* Fourth Row */}
                                    {data && data.length > 0 && data.map((item, index) => {
                                        (item.MedicalRemarks && item.MedicalRemarks.trim() != "") &&
                                        < tr style={{}} key={index}>
                                            <td colSpan="5" style={{ padding: '2pt', fontWeight: 'bold' }}>
                                                <div dangerouslySetInnerHTML={{ __html: `<b>Comments:</b> ${item.MedicalRemarks}` }} />
                                            </td>
                                        </tr>
                                    }
                                    )}
                                    {/* Fifth Row */}
                                    {data && data.length > 0 && data.map((item, index) =>
                                        <tr style={{}} key={index}>
                                            <td colSpan="5" style={{ padding: '2pt', fontWeight: 'bold' }}>
                                                {item.Notes}
                                            </td>
                                        </tr>)}
                                </tbody>
                            </table>
                        </td>
                    </tr>
                }


            </Page>

        </>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes,templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ]);
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        let accessionNumbers
        if (accession().length > 0) {
            const [data, groupNameForFish, ...imageSourceResponses] = await Promise.all([getInvestigationValuesMicro(pVisitId, orgId, templateId, accession()), getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            accessionNumbers = accession();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), ...interpretation]);
            let interpretationList = interpretationRes.flat()
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, groupNameForFish, orgId, patientDetails, barcode, data, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, groupNameForFish: [], orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, groupNameForFish: [], orgId: null, patientDetails: [], barcode: [], data: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', stationary: false },
        };
    }
}
