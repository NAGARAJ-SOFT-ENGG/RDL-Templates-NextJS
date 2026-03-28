import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getMethodNameandSample } from "@/services/template31-services";
import { getRandDReportvaluesT1900, getRandDReportValuesYChromeT1900 } from "@/services/template41-service";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 *
 * template No   : 93
 * template name : L0067Melas
 *
 */

const Template93 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, dataY, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) => {
    return (
        <>
            {data && data.length > 0 && 
            <Page templateId={93} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                            <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontWeight: 'bold' }}>
                                    Test Name
                                </p>
                            </div>

                            <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                    :
                                </p>
                            </div>

                            <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                                    {item.NAME}

                                </p>
                            </div>

                        </td>
                    </tr>)}
                {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                    <tr style={{ height: '0.25971in', fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}></div>
                            <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontWeight: 'bold' }}>
                                    Specimen
                                </p>
                            </div>

                            <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                    :
                                </p>
                            </div>

                            <div style={{ zIndex: 12, left: '2.57325in', height: '0.19073in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                    {item.SampleDesc}

                                </p>
                            </div>
                        </td>
                    </tr>)}
                {/* results */}
                <tr>
                    <td style={{
                        padding: '2pt',
                        border: 'none',
                        fontWeight: 'bold',
                        fontSize: "10pt"
                    }} colSpan={4} className="d-flex">
                        <div style={{ width: "0.24447in" }}></div>
                        <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                            <p style={{ fontWeight: 'bold' }}>
                                Results
                            </p>
                        </div>

                    </td>
                </tr>

                {/* table */}
                {data && data.length > 0 &&
                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: '10pt', width: '7.34618in', display: 'flex' }}>
                            <table style={{ borderCollapse: 'collapse', marginTop: '5px' }}>
                                <colgroup>
                                    <col style={{ width: '2.44in' }} />
                                </colgroup>
                                <tbody>
                                    <tr style={{}}>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            <strong style={{ fontWeight: 'bold' }}>Mitochondrial Genes</strong>
                                        </td>
                                    </tr>
                                    <tr style={{}}>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                        ND1
                                        </td>
                                    </tr>
                                    <tr style={{}}>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                        ND2
                                        </td>
                                    </tr>
                                    <tr style={{}}>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                        ND4
                                        </td>
                                    </tr>
                                    <tr style={{}}>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                        ND6
                                        </td>
                                    </tr>
                                    {data.map((item, index) =>
                                    <React.Fragment key={index}>
                                    {item.Groupid == 1675 &&
                                        <>
                                            <tr style={{}}>
                                                <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                    ND5
                                                </td>
                                            </tr>
                                            <tr style={{}}>
                                                <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                    ND5
                                                </td>
                                            </tr>
                                        </>
                                    }
                                    </React.Fragment>
                                    )}
                                </tbody>
                            </table>
                            <table style={{ borderCollapse: 'collapse', marginTop: '5px', display: 'flex', width: '4.88in' }}>
                                <tbody>
                                    <tr style={{}}>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', width: '2.44in' }}>
                                            <strong style={{ fontWeight: 'bold' }}>Reported Mutations</strong>
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', width: '2.44in' }}>
                                            <strong style={{ fontWeight: 'bold' }}>Mutations Observed</strong>
                                        </td>
                                    </tr>
                                    {data.map((item, index) =>
                                        <tr key={index}>
                                            <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', width: '2.44in' }}>
                                                {item.Name}
                                            </td>
                                            <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', width: '2.44in' }}>
                                                {item.Value}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>

                        </td>
                    </tr>
                }
                {data && data.length > 0 && data.map((item, index) =>
                (item.MedicalRemarks && item.MedicalRemarks !== "") &&
                    <tr key={index}>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: '10pt', width: '7.34618in', display: 'flex' }}>
                            {item.MedicalRemarks}
                        </td>
                    </tr>
                )}
                {data && data.length > 0 && data.map((item, index) =>
                (item.Interpretation && item.Interpretation !== "") &&
                    <tr key={index}>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: '10pt', width: '7.34618in', display: 'flex' }}>
                            {item.Interpretation}
                        </td>
                    </tr>
                )}
            </Page >
            }


        </>
    );
};

export default Template93;

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query
        const [ patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [groupNameForFish, methodNameAndSample, dataY, data, ...imageSourceResponses] = await Promise.all([getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getMethodNameandSample(pVisitId, orgId, templateId, accession()), getRandDReportValuesYChromeT1900(pVisitId, orgId, templateId, accession()), getRandDReportvaluesT1900(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);


            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const uniqueIds = new Set();
            const interpretation = data.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.Groupid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.Groupid, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 49), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, methodNameAndSample, groupNameForFish, orgId, patientDetails, barcode, dataY, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };

        } else {
            return {
                props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], dataY: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
            }
        }
    } catch (e) {
        return {
            props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], dataY: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
        };
    }
}
