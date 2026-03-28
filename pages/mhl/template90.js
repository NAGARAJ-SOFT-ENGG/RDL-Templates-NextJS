import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate, getMethodNameandSample } from "@/services/common"
import { getBarcode, getPatientBiographyNew, PGetGroupNameForFish } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { handleAccession, handleImage, handleTemplateId, convertInterpretationTo } from "@/utils/utils"
import React from "react"
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new"
import { Page } from "@/components/mhl/page"
import { getInvestigationValuesReportMicroSpecialFormats } from '@/services/template90-services'
import { Nabl } from "@/components/mhl/Nabl"
/**
 *
 * template No   : 90
 * template name : MicroCulture2
 *
 */

const TEMPLATE_ID = 90;
export default function Template90({ pVisitId, patientDetails, barcode, imageSource, interpretationList, draftStatus, orgs, nablData, image, stationary, investigationValuesReportMicro }) {

    return (
        <>
            <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {investigationValuesReportMicro && investigationValuesReportMicro?.length > 0 && investigationValuesReportMicro.map((item, index) =>
                    <React.Fragment key={index}>
                        {(item.patientvisiid == null && item.outputgroupingcode !== "AFB") &&
                            <tr style={{ height: '0.23489in' }}>
                                <td colSpan={12} style={{ padding: '2pt', textAlign: 'center' }}>
                                    <strong style={{ display: 'flex', alignItems: 'center', }}>
                                        <span style={{ textAlign: 'center', flexGrow: 1, display: 'contents', fontSize: '12pt' }}>
                                            {item?.IsNabl == 1 ? <Nabl item={item} /> : <div style={{ width: '0.24447in' }}></div>}
                                            <div className="top-header ps-1" dangerouslySetInnerHTML={{ __html: `${item.NAME}` }} />
                                        </span>
                                    </strong>
                                </td>
                            </tr>
                        }
                        {item.patientvisiid !== null && item.patientvisiid > 0 && item.outputgroupingcode !== "AFB" &&
                            (item.outputgroupingcode === "" || item.outputgroupingcode == null) &&
                            <tr style={{ height: '0.23489in' }} className="">
                                <td style={{ padding: '2pt', paddingLeft: '30px' }}>
                                    <strong>
                                        <span dangerouslySetInnerHTML={{ __html: `  ${item.NAME}` }} />
                                    </strong>
                                </td>
                                <td style={{ padding: '2pt', paddingLeft: '50px' }} colSpan={5}>
                                    <div className="" dangerouslySetInnerHTML={{ __html: `: ${item.Result}<br/>` }} />
                                </td>
                                <td style={{ padding: '2pt', paddingLeft: '60px' }} colSpan={5}>
                                    <div className="">
                                        {(item.Result.split(',').length <= 1 ? '' : item.Result.split(',')[1])}
                                    </div>
                                </td>
                            </tr>
                        }
                        {(item.MedicalRemarks === "" || item.MedicalRemarks == null) ? null :
                            <tr style={{ height: '0.23489in' }} className="">
                                <td style={{ padding: '2pt', }} colSpan={2}>
                                    <strong>
                                        <div dangerouslySetInnerHTML={{ __html: "Comments" }} />
                                    </strong>
                                </td>
                                <td style={{ padding: '2pt' }} colSpan={3} >
                                    <div dangerouslySetInnerHTML={{ __html: ` : ${item.MedicalRemarks}` }} />
                                </td>
                            </tr>
                        }


                    </React.Fragment>
                )}
                {/* table -1  */}
                {investigationValuesReportMicro && investigationValuesReportMicro.length > 0 && investigationValuesReportMicro.map((item, index) =>
                    <React.Fragment key={index}>
                        {item.patientvisiid == null && item.outputgroupingcode === "AFB" &&
                            <tr style={{ height: '0.23489in' }}>
                                <td colSpan={12} style={{ padding: '2pt', textAlign: 'center' }}>
                                    <strong style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <span style={{ textAlign: 'center', flexGrow: 1, fontSize: '12pt' }}>
                                            <div dangerouslySetInnerHTML={{ __html: `${item.NAME}` }} />
                                        </span>
                                    </strong>
                                </td>
                            </tr>
                        }
                    </React.Fragment>)}
                <tr>
                    <td colSpan={5}>
                        <div style={{ paddingLeft: '60px' }}>
                            <table
                                style={{
                                    borderCollapse: 'collapse',
                                    width: '100%',
                                    fontFamily: 'Arial',
                                    fontSize: '10pt',
                                    marginLeft: '60px',
                                    tableLayout: 'fixed'
                                }}
                            >
                                {investigationValuesReportMicro &&
                                    investigationValuesReportMicro.length > 0 &&
                                    investigationValuesReportMicro.map((item, index) => {
                                        if (
                                            item.patientvisiid === null &&
                                            item.outputgroupingcode === 'AFB' &&
                                            item.codename !== 'C0197_C_G2_IQVIA' &&
                                            item.codename !== 'F0120_G2' &&
                                            item.codename !== 'N0061_G1'
                                        ) {
                                            return (
                                                <tr key={index} style={{ height: '0.23489in' }}>
                                                    <td colSpan={2} style={{ border: '1px solid black', textAlign: 'center' }}>
                                                        <strong>Antitubercular Drug</strong>
                                                    </td>
                                                    <td colSpan={2} style={{ border: '1px solid black', textAlign: 'center' }}>
                                                        <strong>{item.codename.trim().includes("A0063_G") || item.codename.trim().includes("A0064_G") ? "MIC (ug/ml)" : "Critical Concentration (ug/ml)"}</strong>
                                                    </td>
                                                    <td colSpan={3} style={{ border: '1px solid black', textAlign: 'center' }}>
                                                        <strong>Interpretation</strong>
                                                    </td>
                                                </tr>
                                            );
                                        }
                                        else if (
                                            item.patientvisiid === null &&
                                            item.outputgroupingcode === 'AFB' &&
                                            (item.codename === 'F0120_G2' || item.codename === 'N0061_G1')
                                        ) {
                                            return (
                                                <tr key={index} style={{ height: '0.23489in' }}>
                                                    <td colSpan={2} style={{ border: '1px solid black', textAlign: 'center' }}>
                                                        <strong>Antifungal Drug</strong>
                                                    </td>
                                                    <td colSpan={2} style={{ border: '1px solid black', textAlign: 'center' }}>
                                                        <strong>{item.codename.trim().includes("N0061_G1") || item.codename.trim().includes("F0120_G2") ? "MIC (ug/ml)" : "Critical Concentration (ug/ml)"}</strong>
                                                    </td>
                                                    <td colSpan={3} style={{ border: '1px solid black', textAlign: 'center' }}>
                                                        <strong>Interpretation</strong>
                                                    </td>
                                                </tr>
                                            );
                                        }
                                        else if (
                                            item.patientvisiid === null &&
                                            item.outputgroupingcode === 'AFB' &&
                                            item.codename === 'C0197_C_G2_IQVIA'
                                        ) {
                                            return (
                                                <tr key={index} style={{ height: '0.23489in' }}>
                                                    <td colSpan={2} style={{ border: '1px solid black', textAlign: 'center' }}>
                                                        <strong>Organism Name</strong>
                                                    </td>
                                                    <td colSpan={2} style={{ border: '1px solid black', textAlign: 'center' }}>
                                                        <strong>Result</strong>
                                                    </td>
                                                    <td colSpan={3} style={{ border: '1px solid black', textAlign: 'center' }}>
                                                        <strong>Biological Reference Range</strong>
                                                    </td>
                                                </tr>
                                            );
                                        }
                                        return null;
                                    }
                                    )}

                                {
                                    investigationValuesReportMicro &&
                                    investigationValuesReportMicro.length > 0 &&
                                    investigationValuesReportMicro
                                        .filter((item) =>
                                            !(
                                                (item.outputgroupingcode !== "AFB" &&
                                                    item.patientvisiid > 0 &&
                                                    item.outputinvestigationcode === "AFB-INV") ||
                                                item.NAME.includes("Specimen") ||
                                                item.NAME.includes("MOULD/FILAMENTOUS FUNGI ON AGAR PLATE OR SLANT") ||
                                                item.NAME.includes("Method") ||
                                                item.NAME.includes("Source") ||
                                                item.NAME.includes("Culture Identification") ||
                                                item.NAME.includes("Microscopy Result") ||
                                                item.outputgroupingcode !== "AFB" ||
                                                item.NAME.includes("Antibiogram") ||
                                                /^[^a-z]*$/.test(item.NAME.replace(/<[^>]*>/g, "")) ||
                                                /^<B>[^<]*<\/B>$/.test(item.NAME)
                                            )
                                        )
                                        .slice(0, 25)
                                        .map((item, index) => (
                                            <tr key={index}>
                                                <td colSpan={2} style={{ padding: "2pt", border: "1px solid black" }}>
                                                    <strong>
                                                        <span dangerouslySetInnerHTML={{ __html: `  ${item.NAME}` }} />
                                                    </strong>
                                                </td>
                                                <td colSpan={2} style={{ padding: "2pt", textAlign: "left", border: "1px solid black" }}>
                                                    {item.Result && item.Result.split(",").length > 1 ? item.Result.split(",")[1] : ""}
                                                </td>
                                                <td colSpan={3} style={{ padding: "2pt", textAlign: "left", border: "1px solid black" }}>
                                                    {item.Result.split(",")[0]}
                                                </td>
                                            </tr>
                                        ))
                                }
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={5}>
                        <div style={{ paddingLeft: '60px' }} >
                            <table style={{
                                borderCollapse: 'collapse',
                                width: '90%',
                                fontFamily: 'Arial',
                                fontSize: '10pt',
                                marginLeft: '60px',
                                tableLayout: 'fixed'
                            }}>

                                {
                                    investigationValuesReportMicro &&
                                    investigationValuesReportMicro.length > 0 &&
                                    investigationValuesReportMicro
                                        .filter((item) =>
                                            !(
                                                (item.outputgroupingcode !== "AFB" &&
                                                    item.patientvisiid > 0 &&
                                                    item.outputinvestigationcode === "AFB-INV") ||
                                                item.NAME.includes("Specimen") ||
                                                item.NAME.includes("MOULD/FILAMENTOUS FUNGI ON AGAR PLATE OR SLANT") ||
                                                item.NAME.includes("Method") ||
                                                item.NAME.includes("Source") ||
                                                item.NAME.includes("Culture Identification") ||
                                                item.NAME.includes("Microscopy Result") ||
                                                item.outputgroupingcode !== "AFB" ||
                                                item.NAME.includes("Antibiogram") ||
                                                /^[^a-z]*$/.test(item.NAME.replace(/<[^>]*>/g, "")) ||
                                                /^<B>[^<]*<\/B>$/.test(item.NAME)
                                            )
                                        )
                                        .slice(25)
                                        .map((item, index) => (
                                            <tr key={index}>
                                                <td colSpan={2} style={{ padding: "2pt", border: "1px solid black" }}>
                                                    <strong>
                                                        <span dangerouslySetInnerHTML={{ __html: `  ${item.NAME}` }} />
                                                    </strong>
                                                </td>
                                                <td colSpan={2} style={{ padding: "2pt", textAlign: "left", border: "1px solid black" }}>
                                                    {item.Result && item.Result.split(",").length > 1 ? item.Result.split(",")[1] : ""}
                                                </td>
                                                <td colSpan={3} style={{ padding: "2pt", textAlign: "left", border: "1px solid black" }}>
                                                    {item.Result.split(",")[0]}
                                                </td>
                                            </tr>
                                        ))
                                }

                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={6} style={{ fontSize: '10pt', paddingLeft: '50px' }}>
                        {investigationValuesReportMicro?.length > 0 &&
                            [...new Map(
                                investigationValuesReportMicro.map(item => [item.grpid, item])
                            ).values()]
                                .slice(0, 1)
                                .map((item, index) => (
                                    <TabluarInterpretationMultiColumnNew
                                        key={index}
                                        object={convertInterpretationTo(interpretationList.filter(t => t.grpId === item.rootgroupid))}
                                        colSpan={12}
                                        style={{ paddingLeft: '50px' }}
                                    />
                                ))
                        }
                    </td>
                </tr>
            </Page>
        </>
    );
};
export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId),
        ]);
        let reportTemplate = []
        let TEMPLATE_ID = templateId
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [investigationValuesReportMicro, ...imageSourceResponses] = await Promise.all([
                getInvestigationValuesReportMicroSpecialFormats(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = investigationValuesReportMicro.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.rootgroupid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.rootgroupid, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, 4),
                getPendingListPendingItems(pVisitId, orgId),
                ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = [];
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, investigationValuesReportMicro, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}