import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getValuesForNonPathology } from "@/services/template141-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
/**
 * 
 * template No   : 141
 * template name : InvestigationValuesNonPathology
 * 
 */

let TEMPLATE_ID = 141;
export default function template141({ pVisitId, orgId, requiredData, patientDetails, barcode, data, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary, valuesforNonPathology }) {
    return (
        <>


            <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {valuesforNonPathology && valuesforNonPathology.length > 0 && valuesforNonPathology.map((item, index) =>
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                                    {item.AccessionNo}
                                </p>
                            </div>
                        </td>
                    </tr>)}

                {valuesforNonPathology && valuesforNonPathology.length > 0 && valuesforNonPathology.map((item, index) => (
                    item.OutputInvestigationCode !== "ECG" ? (
                        <tr style={{ fontSize: "10pt" }} key={index}>
                            <td colSpan={4} className="d-flex" style={{ padding: '2pt', border: 'none', fontWeight: 'bold', fontSize: "10pt" }} >
                                <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                    <p style={{ fontWeight: 'bold' }}>
                                        {item.Attribute}
                                    </p>
                                </div>
                                <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                    <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>:</p>
                                </div>
                                <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                    <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                                        {item.AttributeValue}
                                    </p>
                                </div>
                            </td>
                        </tr>
                    ) : null
                ))
                }

                {valuesforNonPathology && valuesforNonPathology.length > 0 && valuesforNonPathology.map((item, index) => (
                    item.OutputInvestigationCode !== "ECG" ? (
                        <tr style={{ fontSize: "10pt" }} key={index}>
                            <td style={{
                                padding: '2pt',
                                border: 'none',
                                fontWeight: 'bold',
                                fontSize: "10pt"
                            }} colSpan={4} className="d-flex">
                                <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                    <p style={{ fontWeight: 'bold' }}>
                                        {item.NextAttribute}
                                    </p>
                                </div>
                                <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                    <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                        :
                                    </p>
                                </div>
                                <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                    <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                                        {item.NextAttributeValue}
                                    </p>
                                </div>
                            </td>
                        </tr>
                    ) : null
                ))
                }

                {valuesforNonPathology && valuesforNonPathology.length > 0 && valuesforNonPathology.map((item, index) => (
                    item.OutputInvestigationCode !== "XRAY" ? (
                        <tr style={{ fontSize: "10pt" }} key={index}>
                            <td style={{
                                padding: '2pt',
                                border: 'none',
                                fontWeight: 'bold',
                                fontSize: "10pt"
                            }} colSpan={4} className="d-flex">
                                <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                    <p style={{ fontWeight: 'bold' }}>
                                        {item.Attribute}
                                    </p>
                                </div>
                                <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                    <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                        :
                                    </p>
                                </div>
                                <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                    <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                                        {item.AttributeValue}
                                    </p>
                                </div>
                            </td>
                        </tr>) : null
                ))
                }
            </Page>


        </>
    );
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes ,templateId} = context.query;
        const [ patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId),
        ]);
        let reportTemplate =[]
        let accession = () => accessionNumber
        TEMPLATE_ID = templateId
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [valuesforNonPathology, ...imageSourceResponses] = await Promise.all([
                getValuesForNonPathology(pVisitId, orgId, TEMPLATE_ID, accession()),
                ...imageSourcePromises
            ]);
            let accessionNumbers = accession();
            const interpretation = valuesforNonPathology.map(element => ([
                getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"),
                getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")
            ])).flat();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, 4),
                getPendingListPendingItems(pVisitId, orgId),
                ...interpretation
            ]);
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = []
            let image = handleImage(stationary, orgs);
            return {
                props: {
                    reportTemplate, pVisitId, orgId, patientDetails, barcode, valuesforNonPathology, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false
                },
            };
        } else {
            return {
                props: {
                    reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false
                },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: {
                reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false
            },
        };
    }

}
