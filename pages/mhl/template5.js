import { Page } from "@/components/mhl/page"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate, getCommonGroupNameForFish, getMethodNameandSample } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getGroupLevelGttReportForGraph, getGroupNameForFish, getGroupLevelGttReportForGraphImage, gettestedDeviceNameList } from "@/services/template5-service"
import { handleAccession, handleImage } from "@/utils/utils"
import React from "react"

/**
 * 
 * template No   : 5
 * template name : GTTReport
 * 
 */

const TEMPLATE_ID = 5;

export default function Template5({ accessionData }) {
    return (
        <>
            {accessionData && accessionData?.length > 0 && accessionData.map((accessionDataItem, aIndex) =>

                <Page key={aIndex} noHeader templateId={TEMPLATE_ID} data={accessionDataItem?.patientDetails[0]} barcode={accessionDataItem?.barcode} image={""} orgs={accessionDataItem?.orgs} pVisitId={accessionDataItem?.pVisitId} inv={accessionDataItem?.imageSource} bgImage={accessionDataItem?.image} imageData={accessionDataItem?.orgs} draftStatus={accessionDataItem?.draftStatus} nablData={accessionDataItem?.nablData} stationary={accessionDataItem?.stationary} >
                    {accessionDataItem?.groupNameForFish && accessionDataItem?.groupNameForFish.length > 0 &&
                        (
                            <tr style={{ fontSize: "10pt" }} key={aIndex}>
                                <td
                                    style={{ padding: '2pt', textAlign: 'center', border: 'none', fontWeight: 'bold', fontSize: "10pt", verticalAlign: 'middle', }} colSpan={12}  >
                                    <div style={{ zIndex: 12, width: '100%', padding: '2pt', display: 'flex', justifyContent: 'center', alignItems: 'center', }}  >
                                        <p style={{ margin: 0, textAlign: 'center', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none', }}>
                                            {accessionDataItem?.NAME ? accessionDataItem.NAME : "No Name Available"}
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    <tr>
                        <td colSpan={12} style={{ paddingLeft: '26px' }}>
                            <table style={{
                                borderCollapse: "collapse", border: "1px solid", paddingLeft: "4pt", paddingRight: "4pt", paddingTop: "4pt", paddingBottom: "4pt", width: '100%',
                            }}>
                                <tr>
                                    <td colSpan={1} style={{
                                        textAlign: "left", fontFamily: "Trebuchet MS", fontWeight: "bold", padding: "4pt", border: "1px solid",
                                    }}>
                                        Investigation
                                    </td>
                                    <td colSpan={1} style={{
                                        textAlign: "center", fontFamily: "Trebuchet MS", fontWeight: "bold", padding: "4pt", border: "1px solid",
                                    }}>
                                        Observed Value
                                    </td>
                                    <td colSpan={1} style={{
                                        textAlign: "center", fontFamily: "Trebuchet MS", fontWeight: "bold", padding: "4pt", border: "1px solid",
                                    }}>
                                        Unit
                                    </td>
                                    <td colSpan={1} style={{
                                        textAlign: "center", fontFamily: "Trebuchet MS", fontWeight: "bold", padding: "4pt", border: "1px solid",
                                    }}>
                                        Biological Reference Interval
                                    </td>
                                </tr>
                                {accessionDataItem?.gttReportForGraph && accessionDataItem?.gttReportForGraph.length > 0 &&
                                    accessionDataItem?.gttReportForGraph.map((item, index) => (
                                        <tr style={{ fontSize: "10pt" }} key={index}>
                                            <td style={{
                                                textAlign: "left", fontFamily: "Trebuchet MS", fontWeight: "Normal", padding: "4pt", border: "1px solid",
                                            }} colSpan={1}>
                                                <span dangerouslySetInnerHTML={{ __html: item.InvestigationName }} />
                                            </td>
                                            <td style={{
                                                textAlign: "center", fontFamily: "Trebuchet MS", fontWeight: "Normal", padding: "4pt", border: "1px solid",
                                            }} colSpan={1}>
                                                <span dangerouslySetInnerHTML={{
                                                    __html: (item.BloodAbnormal === "A" || item.BloodAbnormal === "P")
                                                        ? `<b><u>${item.Blood}</u></b>`
                                                        : item.Blood
                                                }} />
                                            </td>
                                            <td style={{
                                                textAlign: "center", fontFamily: "Trebuchet MS", fontWeight: "Normal", padding: "4pt", border: "1px solid",
                                            }} colSpan={1}>
                                                <span dangerouslySetInnerHTML={{ __html: item.UOM }} />
                                            </td>
                                            <td style={{
                                                textAlign: "center", fontFamily: "Trebuchet MS", fontWeight: "Normal", padding: "4pt", border: "1px solid", width:'30%'
                                            }} colSpan={1}>
                                                <span dangerouslySetInnerHTML={{ __html: item.ReferenceRange }} />
                                            </td>

                                            {item.MedicalRemarks ?
                                                <>
                                                    <tr style={{ fontSize: "10pt" }} key={index}>
                                                        <td style={{ padding: '2pt', border: 'none', fontSize: "10pt" }} colSpan={12} className="d-flex">
                                                            <div style={{ zIndex: 12, left: '2.57325in', padding: '2pt', border: 'none' }}>
                                                                <p style={{ textAlign: 'left', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                                                    <span dangerouslySetInnerHTML={{ __html: `<strong>Medical Remarks:</strong> ${item.MedicalRemarks}` }} />
                                                                </p>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                </> : null}

                                        </tr>

                                    ))}

                            </table>
                        </td>
                    </tr>
                    {accessionDataItem?.gttReportForGraph && accessionDataItem?.gttReportForGraph.length > 0 && (
                        <>
                            {accessionDataItem?.gttReportForGraph.filter((value, index, self) =>
                                index === self.findIndex((t) => t.GroupName === value.GroupName)
                            ).map((item, index) => (
                                <tr style={{ fontSize: "10pt", marginTop: "2.5rem" }} key={index}>
                                    <td style={{
                                        padding: '10pt', border: 'none', fontSize: "10pt", fontWeight: 'bold', fontFamily: "Trebuchet MS", marginTop: '20px', paddingLeft: '26px', whiteSpace: 'nowrap'
                                    }} colSpan={4} className="d-flex">
                                        {item.GroupName} Chart
                                    </td>
                                </tr>
                            ))}
                        </>
                    )}

                    <tr>
                        <td>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', marginRight: 20 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', marginRight: 5 }}>
                                        <svg width="50" height="10">
                                            <line x1="0" y1="5" x2="30" y2="5" stroke="blue" strokeWidth="1.5" />
                                            <rect x="12" y="2" width="6" height="6" fill="blue" />
                                        </svg>
                                    </div>
                                    <span style={{ fontFamily: 'Trebuchet MS', fontSize: 14 }}>Patient Value</span>
                                </div>
                            </div>
                        </td>
                    </tr>

                    {accessionDataItem?.gttReportForGraphImage &&
                        Object.entries(accessionDataItem.gttReportForGraphImage).length > 0 && (
                            <tr>
                                <td style={{ paddingLeft: '26px' }} colSpan={3}>
                                    <div>
                                        {Object.entries(accessionDataItem.gttReportForGraphImage).map(([name, src], index) => (
                                            <div key={index}>
                                                <img src={`data:image/png;base64,${src}`} alt={name} style={{ width: '70%', height: 'auto' }} />
                                            </div>
                                        ))}
                                    </div>
                                </td>
                            </tr>
                        )}


                    {accessionDataItem?.gttReportForGraph && accessionDataItem?.gttReportForGraph.length > 0 &&
                        accessionDataItem?.gttReportForGraph.map((item, index) => (
                            <tr style={{ fontSize: "10pt" }} key={index}>
                                <td style={{ padding: '2pt', border: 'none', fontSize: "10pt", paddingLeft: '26px' }} colSpan={4} className="d-flex">
                                    <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                        {item.interpretation && item.interpretation !== "" && (
                                            <p style={{ textAlign: 'left', color: '#000000', fontStyle: 'normal', textDecoration: 'none', }}>
                                                <span dangerouslySetInnerHTML={{ __html: item.interpretation }} />
                                            </p>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))
                    }

                    {accessionDataItem?.gttReportForGraph && accessionDataItem?.gttReportForGraph.length > 0 &&
                        accessionDataItem?.gttReportForGraph.map((item, index) => (
                            <tr style={{ fontSize: "10pt" }} key={index}>
                                <td style={{ padding: '2pt', border: 'none', fontSize: "10pt" }} colSpan={4} className="d-flex">

                                    <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                        <p style={{ textAlign: 'left', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                            <span dangerouslySetInnerHTML={{ __html: item.Comments }} />
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        )
                        )}

                    {/* {accessionDataItem?.gttReportForGraph &&
                        accessionDataItem?.gttReportForGraph.length > 0 &&
                        accessionDataItem?.gttReportForGraph
                            .filter((item, index, self) =>
                                index === self.findIndex(t => t.MedicalRemarks === item.MedicalRemarks)
                            )
                            .map((item, index) => (
                                <tr style={{ fontSize: "10pt" }} key={index}>
                                    <td style={{ padding: '2pt', border: 'none', fontSize: "10pt" }} colSpan={4} className="d-flex">
                                        <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                            <p style={{ textAlign: 'left', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                                <span dangerouslySetInnerHTML={{ __html:`Medical:${ item.MedicalRemarks}` }} />
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            ))} */}

                    {/* {accessionDataItem?.gttReportForGraph &&
                        accessionDataItem?.gttReportForGraph.length > 0 &&
                        accessionDataItem?.gttReportForGraph
                            .filter((item, index, self) =>
                                item.MedicalRemarks && // Exclude items with null or empty MedicalRemarks
                                index === self.findIndex(t => t.MedicalRemarks === item.MedicalRemarks) // Remove duplicates
                            )
                            .map((item, index) => (
                                <tr style={{ fontSize: "10pt" }} key={index}>
                                    <td style={{ padding: '2pt', border: 'none', fontSize: "10pt" }} colSpan={4} className="d-flex">
                                        <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                            <p style={{ textAlign: 'left', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                                <span dangerouslySetInnerHTML={{ __html: `Medical: ${item.MedicalRemarks}` }} />
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            ))} */}


                    {accessionDataItem?.testedDeviceNameList && accessionDataItem?.testedDeviceNameList.length > 0 &&
                        accessionDataItem?.testedDeviceNameList.map((item, index) => (

                            <tr style={{ fontSize: "10pt" }} key={index}>
                                <td style={{ padding: '2pt', border: 'none', fontSize: "10pt" }} colSpan={4} className="d-flex">

                                    <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                        <p style={{ textAlign: 'left', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                            <span dangerouslySetInnerHTML={{ __html: item.InstrumentName }} />
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        )
                        )}
                </Page>
            )}
        </>
    )
}
export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),//dataset2
            getBarcode(pVisitId, orgId)//pGetReportBarcodeDetails
        ]);
        let reportTemplate = []
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        let accessionData = []
        if (accession().length > 0) {

            const accessionValues = accession().split(",");

            for (let i = 0; i < accessionValues.length; i++) {
                let [gttReportForGraph, groupNameForFish, gttReportForGraphImage, testedDeviceNameList, ...imageSourceResponses] = await Promise.all([
                    getGroupLevelGttReportForGraph(pVisitId, orgId, templateId, accessionValues[i]),
                    getGroupNameForFish(pVisitId, orgId, templateId, accessionValues[i]),
                    getGroupLevelGttReportForGraphImage(pVisitId, orgId, templateId, accessionValues[i]),
                    gettestedDeviceNameList(pVisitId, orgId, templateId, accessionValues[i]),
                    ...imageSourcePromises]);
                let accessionNumbers = accession();
                const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
                let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
                const [draftStatus, orgs, pendingList, ] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accessionValues[i]), getCommonTemplateForORGS(pVisitId, orgId, 62), getPendingListPendingItems(pVisitId, orgId),]);
                let image = handleImage(stationary, orgs)
                let grouped = gttReportForGraph.reduce((acc, item) => {
                    const key = `${item.Groupid}`;
                    if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                    return acc;
                }, {});
                gttReportForGraph = Object.values(grouped).flat().sort((a) => {
                    if (a.Groupid) {
                        return a.Groupid;
                    }
                })
                accessionData.push({ reportTemplate, pVisitId, orgId, patientDetails, barcode, gttReportForGraph, groupNameForFish, gttReportForGraphImage, testedDeviceNameList, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false, NAME: groupNameForFish[0]?.NAME || "No Name Available", })
            }

            return {
                props: { accessionData },
            };
        } else {
            return {
                props: { accessionData: [] },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { accessionData: [] },
        };
    }
}
