import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate, getCommonGroupNameForFish } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { getRandDReportvalues } from "@/services/template31-services"
import { getInvestigationValuesElectro, getInvestigationValuesReportBombayBloodGroup } from "@/services/template112-service"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"
/**
 * 
 * template No   : 112
 * template name : InvestigationValuesBombay
 * 
 */
let TEMPLATE_ID = 112;
export default function Template112({ pVisitId, patientDetails, barcode, randDReportValues, imageSource, draftStatus, orgs, nablData, image, stationary, groupNameForFish, investigationValuesElectro }) {
    return (
        <>
            {randDReportValues && randDReportValues.length > 0 && <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) => (
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td style={{ padding: '2pt', border: 'none', fontWeight: 'bold', fontSize: "10pt", textAlign: 'center', }} className="d-flex justify-content-center">
                            <div style={{ zIndex: 12, width: '100%', padding: '2pt', border: 'none', display: 'flex', justifyContent: 'center' }}>
                                <p style={{ textAlign: 'center', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                                    {item.NAME}
                                </p>
                            </div>
                        </td>
                    </tr>
                ))}
                <tr>
                    <td>
                        <table style={{ borderCollapse: "collapse", marginLeft: '24px', marginBottom: '16px', width: '7.6in' }}>
                            <thead>
                                <tr style={{ padding: "26px" }}>
                                    <th style={{ width: "0.34145in", padding: "5px", border: "1px solid", fontWeight: "bold" }}>
                                        Test
                                    </th>
                                    <th style={{ width: "0.34145in", padding: "5px", border: "1px solid", fontWeight: "bold", textAlign: "center", whiteSpace: "nowrap" }} colSpan={4}>
                                        Forward Grouping
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {randDReportValues && randDReportValues.length > 0 && (
                                    <>
                                        <tr>
                                            <td style={{ padding: "2pt", border: "1px solid", fontWeight: "bold" }}>Reagent/cells</td>
                                            {randDReportValues
                                                .filter(item => item.GroupName === 'FORWARD Grouping')
                                                .map((item, index) => (
                                                    <td key={index} style={{ padding: "2pt", border: "1px solid", textAlign: "left", whiteSpace: "nowrap" }}>
                                                        <span dangerouslySetInnerHTML={{ __html: item.NAME }} />
                                                    </td>
                                                ))}
                                        </tr>
                                        <tr>
                                            <td style={{ padding: "2pt", border: "1px solid", fontWeight: "bold" }}>Agglutination</td>
                                            {randDReportValues
                                                .filter(item => item.GroupName === 'FORWARD Grouping')
                                                .map((item, index) => (
                                                    <td key={index} style={{ padding: "2pt", border: "1px solid", textAlign: "left", whiteSpace: "nowrap" }}>
                                                        <span dangerouslySetInnerHTML={{ __html: item.Value }} />
                                                    </td>
                                                ))}
                                        </tr>
                                    </>
                                )}
                            </tbody>
                        </table>
                    </td>
                </tr>
                <tr style={{ borderCollapse: "collapse", marginLeft: '24px', marginBottom: '40px', height: '20px', }}></tr>
                <tr>
                    <td>
                        <table style={{ borderCollapse: "collapse", marginLeft: '24px', marginBottom: '40px', width: '7.6in' }}>
                            <thead>
                                <tr>
                                    <th style={{ width: "0.34145in", padding: "2pt", border: "1px solid", fontWeight: "bold" }}>
                                        Test
                                    </th>
                                    <th style={{ width: "0.34145in", padding: "2pt", border: "1px solid", fontWeight: "bold", textAlign: "center", whiteSpace: "nowrap" }} colSpan={4}>
                                        REVERSE Grouping
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {randDReportValues && randDReportValues.length > 0 && (
                                    <>
                                        <tr style={{ padding: "26px" }}>
                                            <td style={{ padding: "2pt", border: "1px solid", fontWeight: "bold" }}>Reagent/cells</td>
                                            {randDReportValues
                                                .filter(item => item.GroupName === 'REVERSE Grouping')
                                                .map((item, index) => (
                                                    <td key={index} style={{ padding: "2pt", border: "1px solid", textAlign: "left", whiteSpace: "nowrap" }}>
                                                        <span dangerouslySetInnerHTML={{ __html: item.NAME }} />
                                                    </td>
                                                ))}
                                        </tr>
                                        <tr>
                                            <td style={{ padding: "2pt", border: "1px solid", fontWeight: "bold" }}>Agglutination</td>
                                            {randDReportValues
                                                .filter(item => item.GroupName === 'REVERSE Grouping')
                                                .map((item, index) => (
                                                    <td key={index} style={{ padding: "2pt", border: "1px solid", textAlign: "left", whiteSpace: "nowrap" }}>
                                                        <span dangerouslySetInnerHTML={{ __html: item.Value }} />
                                                    </td>
                                                ))}
                                        </tr>
                                    </>
                                )}
                            </tbody>
                        </table>
                    </td>
                </tr>
                {investigationValuesElectro && investigationValuesElectro.length > 0 && (
                    <>
                        <tr style={{ marginTop: '15px' }}>
                            {investigationValuesElectro
                                .filter(item => item.OutputGroupingCode === 'FGRG')
                                .map((item, index) => (
                                    <td key={index} style={{ padding: "5pt", textAlign: "left", whiteSpace: "nowrap" }}>
                                        <span
                                            dangerouslySetInnerHTML={{ __html: item.Name }}
                                            style={{ display: 'block', marginTop: '10px' }}
                                        />
                                    </td>
                                ))}
                        </tr>
                    </>
                )}

                <tr>
                    <td colSpan={4} style={{ paddingLeft: "10px" }}>
                        <table style={{ width: '95%', border: 'none', height: '0.26in' }}>
                            {investigationValuesElectro && investigationValuesElectro.filter(item => item.OutputInvestigationCode === 'FGRG').length > 0 && (
                                <tbody>
                                    {investigationValuesElectro
                                        .filter(item => item.OutputInvestigationCode === 'FGRG')
                                        .map((item, index) => (
                                            <tr key={index} style={{ height: '0.26in', fontSize: "10pt" }}>
                                                <td style={{ padding: '2pt', textAlign: 'center', textAlign: 'left' }}>
                                                    <span style={{ display: 'inline-block', width: '7.8rem' }}>{item.Name}</span> : <span>{item.Result}</span>
                                                </td>
                                            </tr>
                                        ))}
                                </tbody>

                            )}
                        </table>
                    </td>
                </tr>


                {/* <tr style={{ borderCollapse: "collapse", marginLeft: '24px', marginBottom: '40px', height: '10px', }}></tr>
                <tr style={{ height: '15px' }}>
                    {investigationValuesElectro && investigationValuesElectro.length > 0 && (
                        <>
                            <tr style={{ paddingTop: '15px' }}>
                                {investigationValuesElectro
                                    .filter(item => item.OutputInvestigationCode === 'FGRG')
                                    .map((item, index) => (
                                        <td key={index} style={{ padding: "5pt", textAlign: "left", whiteSpace: "nowrap" }}>
                                            <span dangerouslySetInnerHTML={{ __html: item.Name }} />
                                        </td>
                                    ))}
                            </tr>
                            <tr style={{ paddingTop: '15px' }}>
                                {investigationValuesElectro
                                    .filter(item => item.OutputInvestigationCode === 'FGRG')
                                    .map((item, index) => (
                                        <td key={index} style={{ padding: "5pt", textAlign: "left", whiteSpace: "nowrap" }}>
                                            <span dangerouslySetInnerHTML={{ __html: item.Result }} />
                                        </td>
                                    ))}
                            </tr>
                        </>
                    )}
                </tr> */}

                <tr>
                    <td colSpan={4} style={{ fontSize: "10pt" }}>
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
                                Method:
                            </strong></p>
                            <p>Column Agglutination Test (CAT)</p>
                            <p>  Test performed on fully automated Ortho AutoVue Innova System</p>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong> Interpretation:</strong></p>
                            <ol>
                                <li>
                                    Agglutination with Anti H : Indicates the presence of H antigen.                                </li>
                                <li>
                                    No agglutination with Anti H: Indicates the absence of H antigen and the red cells being of Bombay phenotype (Oh)
                                </li>
                            </ol>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong> Summary:</strong></p>
                            <ol>
                                <li>
                                    The H antigen is a basic blood group antigen present in human beings.
                                </li>
                                <li>
                                    There is considerable variation in the H antigen content in different individuals of the same ABO group.
                                </li>
                                <li>
                                    Human red blood cells that do not agglutinate with Anti-H lectin are classified as Bombay phenotype(Oh).
                                </li>
                                <li>
                                    The Bombay phenotype is more common in India than other parts of the world.
                                </li>
                            </ol>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong>Ref: </strong>American Association of Blood Bank( AABB).</p>
                        </div>
                    </td>
                </tr>
            </Page>
            }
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
        let TEMPLATE_ID = templateId;
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [
                randDReportValues,
                groupNameForFish,
                investigationValuesElectro,
                investigationValuesReportBombayBloodGroup,
                ...imageSourceResponses
            ] = await Promise.all([
                getRandDReportvalues(pVisitId, orgId, TEMPLATE_ID, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, TEMPLATE_ID, accession()),
                getInvestigationValuesElectro(pVisitId, orgId, TEMPLATE_ID, accession()),
                getInvestigationValuesReportBombayBloodGroup(pVisitId, orgId, TEMPLATE_ID, accession()),
                ...imageSourcePromises
            ]);
            let accessionNumbers = accession();
            const interpretation = randDReportValues.map(element => [
                getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"),
                getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")
            ]).flat();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [
                draftStatus,
                orgs,
                pendingList,
                ...interpretationRes
            ] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, 4),
                getPendingListPendingItems(pVisitId, orgId),
                ...interpretation
            ]);
            let interpretationList = interpretationRes.flat().map(src => ({
                ...src,
                invId: src?.invId ?? null,
                grpId: src?.grpId ?? null
            })).filter(src => src !== null && src !== undefined);
            let departments = [];
            let image = handleImage(stationary, orgs);
            return {
                props: {
                    reportTemplate,
                    randDReportValues,
                    pVisitId,
                    orgId,
                    patientDetails,
                    barcode,
                    groupNameForFish,
                    investigationValuesElectro,
                    investigationValuesReportBombayBloodGroup,
                    accessionNumbers,
                    imageSource,
                    departments,
                    interpretationList,
                    draftStatus,
                    orgs,
                    pendingList,
                    nablData,
                    image: image != undefined && image != null ? image : "",
                    stationary: stationary != undefined ? stationary : false,
                },
            };
        } else {
            console.log("No accessions found, returning empty data...");
            return {
                props: {
                    reportTemplate: [],
                    randDReportValues: [],
                    pVisitId: [],
                    orgId: [],
                    patientDetails: [],
                    barcode: [],
                    accessionNumbers: [],
                    imageSource: [],
                    departments: [],
                    interpretationList: [],
                    draftStatus: [],
                    orgs: [],
                    pendingList: [],
                    nablData: [],
                    image: "",
                    stationary: false,
                },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: {
                reportTemplate: [],
                randDReportValues: [],
                pVisitId: [],
                orgId: [],
                patientDetails: [],
                barcode: [],
                accessionNumbers: [],
                imageSource: [],
                departments: [],
                interpretationList: [],
                draftStatus: [],
                orgs: [],
                pendingList: [],
                nablData: [],
                image: "",
                stationary: false,
            },
        };
    }
}
