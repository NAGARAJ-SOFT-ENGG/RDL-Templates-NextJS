import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getInvestigationValuesMicro, getSensitivityReportV2 } from "@/services/template85-service";
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 *
 * template No   : 85
 * template name : MicroCulture
 *
 */

export default function Template85({ pVisitId, orgId, requiredData, groupNameForFish, patientDetails, barcode, data, sensitivityV2, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) {


    return (
        <>
            <Page templateId={85} noHeader data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary}>


                {data && data.length > 0 && data.map((item, index) =>
                    <tr key={index}>
                            <td colSpan={4} style={{ width: '7.31348in' }} >
                                {!(item.PatientvisiId == null && item.Name == "<B>ANTIBIOGRAM  FUNGAL MIC PANEL</B>") &&
                                    <div style={{ display: 'flex' }}>
                                        <div style={{ width: '0.24447in' }}>
                                            <Nabl item={item} />
                                        </div>
                                        <div style={{ width: '7.06801in', textAlign: 'center', padding: '2pt', fontSize: '12pt', fontWeight: 'bold' }}>
                                            <span dangerouslySetInnerHTML={{ __html: "<br/>" + item.Name + "<br/>" }} />
                                        </div>
                                    </div>}
                                {!(item.CodeName == "F0065") &&
                                    <div style={{ display: 'flex' }}>
                                        <div style={{ width: '0.24447in' }}>
                                            <Nabl item={item} />
                                        </div>
                                        <div style={{ width: '2.44449in', padding: '2pt', fontWeight: 'bold' }}>
                                            {item.Name}
                                        </div>
                                        <div style={{ width: '0.07166in', fontWeight: 'bold' }}>:</div>
                                        <div style={{ width: '2.47021in', textAlign: 'left', padding: '2pt' }}>
                                            {item.Result.split(",")[0]}
                                        </div>
                                        <div style={{ width: '2.08265in', textAlign: 'left', padding: '2pt' }}>
                                            {item.Result.split(",").length <= 1
                                                ? ",".split(",")[1]
                                                : item.Result.split(",")[1]}
                                        </div>
                                    </div>
                                }
                                {(item.MedicalRemarks && item.MedicalRemarks.trim() != "") &&
                                    <div style={{ display: 'flex' }}>
                                        <div style={{ width: '0.24447in' }} />
                                        <div style={{ width: '2.44449in', padding: '2pt', fontWeight: 'bold' }}>Comments</div>
                                        <div style={{ width: '0.07166in', fontWeight: 'bold' }}>:</div>
                                        <div style={{ width: '4.55286in', textAlign: 'left', padding: '2pt' }}>
                                            {item.MedicalRemarks}
                                        </div>
                                    </div>
                                }
                                <div style={{ display: 'flex' }}>
                                    <div style={{ width: '7.31348in', padding: '2pt' }}>
                                        {!item?.SubGroupInterpretation || item?.SubGroupInterpretation.trim() == ''
                                            ? null :
                                            <TabluarInterpretationMultiColumnNew colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.grpId == item.GrpID))} />
                                        }
                                    </div>
                                </div>
                        </td>
                    </tr>
                )}

                {data && data.length > 0 && data.map((item, index) =>
                    <tr key={index}>
                        <td colSpan={4} >
                            <table style={{ width: '7.31348in', borderCollapse: 'collapse', marginTop: '0.03981in', marginLeft: '0.38188in' }}>
                                <tbody>
                                    {!(!item.PatientvisiId || item.CodeName == "F0065_G1") &&
                                        <tr style={{}}>
                                            <td colSpan="5" style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '12pt', padding: '2pt' }}>
                                                <div style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none', textAlign: 'center' }}>
                                                    <span style={{ fontSize: '12pt', fontWeight: 'bold', textDecoration: 'underline' }}>
                                                        Susceptibility profile
                                                    </span>
                                                </div>
                                            </td>
                                        </tr>}
                                    {!(!item.PatientvisiId || item.CodeName == "F0065_G1") &&
                                        <tr style={{}}>
                                            <td style={{ width: '0.24447in', textAlign: 'center' }}>
                                            </td>
                                            <td colSpan={2} style={{ textAlign: 'center', fontWeight: 'bold', border: '1px solid', padding: '2pt' }}>
                                                <div style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none', textAlign: 'center' }}>
                                                    <span style={{ fontSize: '9pt', fontWeight: 'bold', textDecoration: 'underline' }}>
                                                        Antifungal Agent
                                                    </span>
                                                </div>
                                            </td>
                                            <td style={{ textAlign: 'center', fontWeight: 'bold', border: '1px solid', padding: '2pt' }}>
                                                <div style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none', textAlign: 'center' }}>
                                                    <span style={{ fontSize: '9pt', fontWeight: 'bold', textDecoration: 'underline' }}>
                                                        MIC (µg/ml)
                                                    </span>
                                                </div>
                                            </td>
                                            <td style={{ textAlign: 'center', fontWeight: 'bold', border: '1px solid', padding: '2pt' }}>
                                                <div style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none', textAlign: 'center' }}>
                                                    <span style={{ fontSize: '9pt', fontWeight: 'bold', textDecoration: 'underline' }}>
                                                        Interpretation
                                                    </span>
                                                </div>
                                            </td>
                                        </tr>
                                    }
                                    {item.GroupName == "Susceptibility profile" &&
                                        <React.Fragment>
                                            <tr style={{}}>
                                                <td style={{ width: '0.24447in', textAlign: 'center' }}>
                                                    <Nabl item={item} />
                                                </td>
                                                <td colSpan="2" style={{ textAlign: 'center', border: '1px solid', padding: '2pt' }}>
                                                    {item.Name}
                                                </td>
                                                <td style={{ textAlign: 'center', border: '1px solid', padding: '2pt' }}>
                                                    {item.Result.split(",").length <= 1
                                                        ? ",".split(",")[1]
                                                        : item.Result.split(",")[1]}
                                                </td>
                                                <td style={{ textAlign: 'left', border: '1px solid', padding: '2pt' }}>
                                                    {item.Result.split(",")[0]}
                                                </td>
                                            </tr>
                                        </React.Fragment>
                                    }

                                </tbody>
                            </table>
                        </td>
                    </tr>
                )}
                {sensitivityV2 && sensitivityV2.length > 0 && sensitivityV2.map((item, index) =>
                    <tr key={index}>
                        <td colSpan={4} >
                            <table style={{ width: '6.49459in', borderCollapse: 'collapse', margin: '0', padding: '0', position: 'relative', top: '0.9916in', left: '0.00244in' }}>
                                <tbody>
                                    {/* Organism Name Row */}
                                    <tr style={{ height: '0.03138in' }}>
                                        <td colSpan="3" style={{ textAlign: 'center', padding: '2pt', border: 'none' }}>
                                            <div style={{ fontSize: '12pt', fontWeight: 'bold', textDecoration: 'underline' }}>
                                                <span>{item.OrganismName}</span>
                                            </div>
                                        </td>
                                    </tr>

                                    {/* Headers Row */}
                                    <tr style={{ height: '0.03125in' }}>
                                        <td style={{ textAlign: 'center', padding: '2pt', border: '1px solid black', fontWeight: 'bold', fontSize: '9pt' }}>
                                            Antimicrobial
                                        </td>
                                        <td style={{ textAlign: 'center', padding: '2pt', border: '1px solid black', fontWeight: 'bold', fontSize: '9pt' }}>
                                            MIC Value (µg/ml)
                                        </td>
                                        <td style={{ textAlign: 'center', padding: '2pt', border: '1px solid black', fontWeight: 'bold', fontSize: '9pt' }}>
                                            Interpretation
                                        </td>
                                    </tr>

                                    {((item.Sensitivity != null || item.Sensitivity.trim() != "") &&
                                        (item.Zone != null || item.Zone.trim() != "")) &&
                                        <tr style={{ height: '0.03125in' }}>
                                            <td style={{ textAlign: 'left', padding: '2pt', border: '1px solid black', fontSize: '9pt' }}>
                                                {item.AntiBioticName}
                                            </td>
                                            <td style={{ textAlign: 'left', padding: '2pt', border: '1px solid black', fontSize: '9pt' }}>
                                                {item.Zone}
                                            </td>
                                            <td style={{ textAlign: 'left', padding: '2pt', border: '1px solid black', fontSize: '9pt' }}>
                                                {item.Sensitivity}
                                            </td>
                                        </tr>
                                    }
                                </tbody>
                            </table>
                        </td>
                    </tr>

                )}

                {data && data.length > 0 && data.reduce((acc, current) => {
                    if (!acc.some(item => item.RootGroupID === current.RootGroupID)) {
                        acc.push(current);
                    }
                    return acc;
                }, []).map((item, index) =>
                    <TabluarInterpretationMultiColumnNew key={index} colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.grpId == item.RootGroupID))} />
                )}
            </Page>

        </>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes ,templateId} = context.query;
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
            const [data, sensitivityV2, groupNameForFish, ...imageSourceResponses] = await Promise.all([getInvestigationValuesMicro(pVisitId, orgId, templateId, accession()), getSensitivityReportV2(pVisitId, orgId, templateId, accession()), getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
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
                props: { reportTemplate, pVisitId, groupNameForFish, orgId, patientDetails, barcode, data, sensitivityV2, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, groupNameForFish: [], orgId: null, patientDetails: [], barcode: [], data: [], sensitivityV2: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, groupNameForFish: [], orgId: null, patientDetails: [], barcode: [], data: [], sensitivityV2: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', stationary: false },
        };
    }
}
