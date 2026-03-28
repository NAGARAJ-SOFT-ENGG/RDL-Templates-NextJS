import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate, getCommonGroupNameForFish, getMethodNameandSample } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { getGroupLevelGttReportForGraphPKG, getGroupLevelGttReportForGraphPkgImage } from "@/services/template130-service"
import { handleAccession, handleImage } from "@/utils/utils"
import React from "react"
/**
 * 
 * template No   : 130
 * template name : GTTReportPKG
 * 
 */

const TEMPLATE_ID = 130;

export default function Template130({ pVisitId, orgId, requiredData, patientDetails, barcode, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary, gttReportPkg, gttReportForGraphPkgImage }) {

    return (
        <>
            <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {gttReportPkg && gttReportPkg.length > 0 && gttReportPkg.filter((item, index, self) =>
                    index === self.findIndex((t) => t.PackageName === item.PackageName)).map((item, index) => (
                        <tr style={{ fontSize: "10pt" }} key={index}>
                            <td style={{ padding: "2pt", border: "none", fontWeight: "bold", fontSize: "10pt", textAlign: "center", verticalAlign: "middle", }} colSpan={4} >
                                <div style={{ width: "100%", padding: "2pt", border: "none", }} >
                                    <p
                                        style={{ textAlign: "center", color: "#000000", fontWeight: "bold", fontStyle: "normal", textDecoration: "none", margin: 0 }} >
                                        {item.PackageName}
                                    </p>
                                </div>
                            </td>
                        </tr>
                    ))}

                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px' }}>


                        <table style={{ borderCollapse: "collapse", border: "1px solid black", paddingLeft: "2pt", paddingRight: "2pt", paddingTop: "2pt", paddingBottom: "2pt" }}>
                            <tr>
                                <td colSpan="2" style={{ textAlign: "center", fontFamily: "Trebuchet MS", fontWeight: "bold", padding: "2pt", border: "1px solid black", width: "200px" }} >
                                    Investigation
                                </td>
                                <td colSpan="2" style={{ textAlign: "center", fontFamily: "Trebuchet MS", fontWeight: "bold", padding: "2pt", border: "1px solid black", width: "200px" }}  >
                                    Observed Value
                                </td>
                                <td colSpan="2" style={{ textAlign: "center", fontFamily: "Trebuchet MS", fontWeight: "bold", padding: "2pt", border: "1px solid black", width: "200px" }} >
                                    Unit
                                </td>
                                <td colSpan="2" style={{ textAlign: "center", fontFamily: "Trebuchet MS", fontWeight: "bold", padding: "2pt", border: "1px solid black", width: "200px" }} >
                                    Biological Reference Interval
                                </td>
                            </tr>



                            {gttReportPkg && gttReportPkg.length > 0 && gttReportPkg.map((item, index) => (
                                <tr style={{ fontSize: "10pt" }} key={index}>
                                    <td
                                        style={{
                                            textAlign: "center",
                                            fontFamily: "Trebuchet MS",
                                            fontWeight: "Normal",
                                            padding: "2pt",
                                            border: "1px solid black",
                                            width: "200px",
                                        }}
                                        colSpan={3}
                                    >
                                        <div
                                            style={{
                                                display: "flex",
                                                alignItems: "left",
                                                justifyContent: "left",
                                                gap: "20px", // Adjust the space between Nabl and InvestigationName
                                            }}
                                        >
                                            {/* {item.Nabl && ( */}
                                                <div style={{ padding: "2pt", width: "0.14447in" }}>
                                                    <Nabl item={item} />
                                                </div>
                                         {/* )}  */}

                                            <span>{item.InvestigationName}</span>
                                        </div>
                                    </td>
                                    <td
                                        style={{
                                            textAlign: "center",
                                            fontFamily: "Trebuchet MS",
                                            fontWeight: "Normal",
                                            padding: "2pt",
                                            border: "1px solid black",
                                            width: "200px",
                                        }}
                                    >
                                        <span>
                                            {(item.BloodAbnormal === "A" || item.BloodAbnormal === "P") ? (
                                                <b>
                                                    <u>{item.Blood}</u>
                                                </b>
                                            ) : (
                                                item.Blood
                                            )}
                                        </span>
                                    </td>
                                    <td
                                        style={{
                                            textAlign: "center",
                                            fontFamily: "Trebuchet MS",
                                            fontWeight: "Normal",
                                            padding: "2pt",
                                            border: "1px solid black",
                                            width: "200px",
                                        }}
                                        colSpan={3}
                                    >
                                        <span>{item.UOM}</span>
                                    </td>

                                    <td
                                        style={{
                                            textAlign: "center",
                                            fontFamily: "Trebuchet MS",
                                            fontWeight: "Normal",
                                            padding: "2pt",
                                            border: "1px solid black",
                                            width: "200px",
                                        }}
                                        dangerouslySetInnerHTML={{ __html: item.ReferenceRange }}
                                    ></td>

                                    {item.MeidicalRemarks ?
                                        <>
                                            <tr style={{ fontSize: "10pt" }} key={index}>
                                                <td style={{ padding: '2pt', border: 'none', fontSize: "10pt" }} colSpan={12} className="d-flex">
                                                    <div style={{ zIndex: 12, left: '2.57325in', padding: '2pt', border: 'none' }}>
                                                        <p style={{ textAlign: 'left', color: '#000000', fontStyle: 'normal', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                                                            <span dangerouslySetInnerHTML={{ __html: `<strong>Medical Remarks:</strong> ${item.MeidicalRemarks}` }} />
                                                        </p>
                                                    </div>
                                                </td>
                                            </tr>
                                        </> : null}

                                </tr>
                            ))}


                            {gttReportPkg && gttReportPkg.length > 0 && gttReportPkg.map((item, index, arr) =>
                                (item.MedicalRemarks && (index === 0 || item.MedicalRemarks !== arr[index - 1].MedicalRemarks)) && (
                                    <tr style={{ fontSize: "10pt" }} key={index}>
                                        <td style={{
                                            padding: '2pt', border: 'none', fontWeight: 'bold', fontSize: "10pt"
                                        }} colSpan={4} className="d-flex">
                                            <div style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                                            <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                                <p style={{ fontWeight: 'bold' }}>Medical Remarks</p>
                                            </div>
                                            <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                                <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>:</p>
                                            </div>
                                            <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                                <p style={{
                                                    textAlign: 'left',
                                                    color: '#000000',
                                                    fontWeight: 'bold',
                                                    fontStyle: 'normal',
                                                    textDecoration: 'none'
                                                }}>
                                                    {item.MeidicalRemarks}
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            )}

                        </table>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px' }}>
                        {gttReportPkg && gttReportPkg.length > 0 && gttReportPkg.filter((value, index, self) =>
                            index === self.findIndex((t) => (
                                t.PackageName === value.PackageName
                            ))
                        ).map((item, index, arr) =>
                            <tr style={{ fontSize: "10pt", marginTop: "2.5rem" }} key={index}>
                                <td style={{ padding: '10pt', border: 'none', paddingLeft: '26px', fontSize: "10pt", fontWeight: 'bold', fontFamily: "Trebuchet MS", marginTop: '20px', whiteSpace: "nowrap" }} colSpan={4} className="d-flex">
                                    {item.PackageName} Chart
                                </td>
                            </tr>
                        )}
                    </td>
                </tr>
                <tr>
                    <td>
                        <div style={{ display: 'flex', alignItems: 'center', marginLeft: '300px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', marginRight: 20 }}>
                                <div style={{ display: 'flex', alignItems: 'center', marginRight: 5 }}>
                                    <svg width="50" height="10">
                                        <line x1="0" y1="5" x2="30" y2="5" stroke="blue" strokeWidth="1.5" />
                                        <rect x="12" y="2" width="6" height="6" fill="blue" />
                                    </svg>
                                </div>
                                <span style={{ fontFamily: 'Trebuchet MS', fontSize: 14, whiteSpace: 'nowrap' }}>Patient Value</span>
                            </div>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px' }}>
                        <div>
                            {gttReportForGraphPkgImage &&
                                Object.entries(gttReportForGraphPkgImage).map(([name, src], index) => (
                                    <div key={index} >
                                        <img src={`data:image/png;base64,${src}`} alt={name} style={{ width: '60%', height: 'auto' }} />
                                    </div>
                                ))
                            }
                        </div>
                    </td>
                </tr>

                {gttReportPkg && gttReportPkg.length > 0 && gttReportPkg.map((item, index, arr) =>
                (
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td style={{ padding: '2pt', border: 'none', fontSize: "10pt", paddingLeft: '26px' }} colSpan={4} className="d-flex">

                            <div style={{ zIndex: 12, left: '2.57325in', width: '7.3068in', padding: '2pt', border: 'none' }}>
                                {item.interpretation && item.interpretation !== "" && (
                                    <p style={{ textAlign: 'left', color: '#000000', fontStyle: 'normal', textDecoration: 'none', whiteSpace: 'nowrap' }} color="8">
                                        <span dangerouslySetInnerHTML={{ __html: item.interpretation }} />
                                    </p>
                                )}
                            </div>
                        </td>
                    </tr>
                )
                )}


            </Page>
        </>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId),
        ]);
        let reportTemplate = []
        let TEMPLATE_ID = templateId;
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [gttReportPkg, gttReportForGraphPkgImage, ...imageSourceResponses] = await Promise.all([
                getGroupLevelGttReportForGraphPKG(pVisitId, orgId, TEMPLATE_ID, accession()),
                getGroupLevelGttReportForGraphPkgImage(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = gttReportPkg.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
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
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, gttReportPkg, gttReportForGraphPkgImage, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}