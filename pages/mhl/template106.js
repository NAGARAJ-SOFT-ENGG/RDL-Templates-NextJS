import React from "react";
import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import {
    getCommonImageSource,
    getCommonInvStatusForDraft,
    getCommonNablDetails,
    getCommonTemplateForORGS,
    getReportTemplate,
    getCommonGroupNameForFish,
    getMethodNameandSample
} from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getRandDReportvalues } from "@/services/template31-services";
import { handleAccession, handleImage, convertInterpretationTo } from "@/utils/utils";
import { getInvestigationValuesReportElectro, getSampleSForall } from "@/services/template106-service";
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";

const TEMPLATE_ID = 106;

export default function Template106({ pVisitId, orgId, requiredData, patientDetails, barcode, randDReportValues, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary, groupNameForFish, methodNameAndSample, investgationValuesElectro }) {

    return (
        <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
            <tr>
                <td colSpan={5} style={{}}>
                    <table style={{ margin: '0 auto', textAlign: 'center', width: '100%' }}>
                        {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) => (
                            <tr style={{ fontSize: "10pt" }} key={index}>
                                <td style={{
                                    padding: '2pt',
                                    border: 'none',
                                    fontWeight: 'bold',
                                    fontSize: "10pt",
                                    color: '#000000',
                                    textAlign: 'center'
                                }}>
                                    <span dangerouslySetInnerHTML={{ __html: item.NAME }} />
                                </td>
                            </tr>
                        ))}
                    </table>
                </td>
            </tr>
            <tr>
                <td colSpan={5}>
                    <table style={{ margin: '0 auto', textAlign: 'center', width: '100%' }}>
                        {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) => (
                            <tr style={{ fontSize: "8pt" }} key={index}>
                                <td style={{
                                    padding: '2pt',
                                    border: 'none',
                                    fontWeight: 'bold',
                                    fontSize: "8pt",
                                    color: '#000000',
                                    textAlign: 'center',
                                }}>
                                    <span
                                        style={{
                                            display: 'block',
                                            marginTop: '7px',
                                            textAlign: 'center', // Ensures the text within the span is centered
                                        }}
                                        dangerouslySetInnerHTML={{ __html: `(${item.Sample})` }}
                                    />
                                </td>
                            </tr>
                        ))}
                    </table>
                </td>
            </tr>


            <tr>
                <td>
                    <table style={{ width: '150%' }}>
                        {investgationValuesElectro && investgationValuesElectro.length > 0 &&


                            <tr>
                                <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px' }} colSpan={1}>
                                    Investigation
                                </td>
                                <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', minWidth: '7.5rem' }} colSpan={2}>
                                    Observed Value
                                </td>
                                <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', minWidth: '7.5rem' }} colSpan={3}>
                                    Unit
                                </td>
                                <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', minWidth: '7.5rem' }} colSpan={4}>
                                    Biological Reference Interval
                                </td>
                            </tr>
                        }
                        {investgationValuesElectro && investgationValuesElectro.length > 0 && investgationValuesElectro.map((item, index) => {
                            let content = null;

                            if (
                                (item.InvestigationID == null || item.InvestigationID <= 0) &&
                                (item.OutputGroupingCode === "NeedinHeader" || !item.Name.includes("<B><I><U>"))
                            ) {
                                content = (
                                    <tr style={{ fontSize: "10pt" }} key={index}>
                                        <td
                                            style={{
                                                padding: "2pt",
                                                border: "none",
                                                fontWeight: "bold",
                                                fontSize: "10pt",
                                            }}
                                            colSpan={1}
                                        >
                                            <span>
                                                <Nabl item={item} />
                                            </span>
                                        </td>
                                        <td colSpan={1}>
                                            <span dangerouslySetInnerHTML={{ __html: item.Name }} />
                                        </td>
                                    </tr>
                                );
                            }


                            else if (item.InvestigationID == null || item.InvestigationID <= 0
                                ? true
                                : (!item.ReferenceRange?.trim() && !item.Units?.trim())
                            ) {
                                content = (
                                    <tr style={{ fontSize: "10pt" }} key={index}>
                                        <td style={{ padding: '2pt', border: 'none', fontWeight: 'bold', fontSize: "10pt" }} colSpan={1}>
                                            <span><Nabl item={item} /></span>
                                            <span dangerouslySetInnerHTML={{ __html: item.Name }} />
                                            <span dangerouslySetInnerHTML={{ __html: `${item.SampleName == null || item.SampleName === "" ? item.MethodName ? "<br />" : "" : "<br />"}` }} />
                                            <span>{item.MethodName ? `(${item.MethodName})` : ""}</span>
                                        </td>
                                        <td style={{ padding: '2pt', border: 'none', fontWeight: 'bold', fontSize: "10pt" }} colSpan={1}>
                                            <span dangerouslySetInnerHTML={{ __html: ["A", "L", "P"].includes(item.IsAbnormal) ? `<b><u>${item.Result} ${item.RetestRecheck || ""}</u></b>` : `${item.Result} ${item.RetestRecheck || ""}` }} />
                                        </td>
                                    </tr>
                                );
                            }

                            if ((item.InvestigationID == null ||
                                item.OutputInvestigationCode === "Electro" ||
                                item.InvestigationID <= 0
                                ? true
                                : (!item.ReferenceRange?.trim() && !item.Units?.trim())
                            )) {
                                content = (
                                    <tr style={{ fontSize: "10pt" }} key={index}>
                                        <td style={{ padding: '2pt', border: 'none', fontWeight: 'normal', fontSize: "10pt" }} colSpan={1}>
                                            <span><Nabl item={item} /></span>
                                            <span dangerouslySetInnerHTML={{ __html: item.Name }} />
                                            <span dangerouslySetInnerHTML={{ __html: `${item.SampleName == null || item.SampleName === "" ? (item.MethodName == null || item.MethodName === "" ? "" : "<br />") : "<br />"}` }} />
                                            <span>{item.MethodName ? `(${item.MethodName})` : ""}</span>

                                        </td>
                                        <td style={{ padding: '2pt', border: 'none', fontSize: "10pt" }} colSpan={2}>
                                            <span dangerouslySetInnerHTML={{ __html: ["A", "L", "P"].includes(item.IsAbnormal) ? `<b><u>${item.Result} ${item.RetestRecheck || ""}</u></b>` : `${item.Result} ${item.RetestRecheck || ""}` }} />
                                        </td>
                                        <td style={{ padding: '2pt', border: 'none', fontSize: "10pt" }} colSpan={3}>
                                            <span dangerouslySetInnerHTML={{ __html: item.Units || "" }} />
                                        </td>
                                        <td style={{ padding: '2pt', border: 'none', fontSize: "10pt" }} colSpan={4}>
                                            <span dangerouslySetInnerHTML={{ __html: item.ReferenceRange || "" }} />
                                        </td>
                                    </tr>
                                );
                            }
                            return content;
                        })}
                    </table>
                </td>
            </tr>

            <tr>
                <td>
                    <table>
                        {investgationValuesElectro && investgationValuesElectro.length > 0 && investgationValuesElectro.map((item, index) => (
                            item.MedicalRemarks ? ( // Check if MedicalRemarks is not empty
                                <tr key={index}>
                                    <td colSpan={4} className="d-flex">
                                        <div>
                                            <span dangerouslySetInnerHTML={{ __html: `<b>Comments :</b> ${item.MedicalRemarks}` }} />
                                        </div>
                                    </td>
                                </tr>
                            ) : null
                        ))}
                    </table>
                </td>
            </tr>
            {investgationValuesElectro && investgationValuesElectro.length > 0 && investgationValuesElectro.reduce((acc, current) => {
                if (!acc.some(item => item.InvestigationID == current.InvestigationID)) {
                    acc.push(current);
                }
                return acc;
            }, []).map((item, index) =>
                <tr style={{ fontSize: "10pt" }} key={index}>
                    <TabluarInterpretationMultiColumnNew colSpan={12} style={{ paddingLeft: '30px' }} key={index} object={convertInterpretationTo(interpretationList.filter(t => t.invId === item.InvestigationID))} />
                </tr>
            )}

            {investgationValuesElectro && investgationValuesElectro.length > 0 && investgationValuesElectro.reduce((acc, current) => {
                if (!acc.some(item => item.GrpID == current.GrpID)) {
                    acc.push(current);
                }
                return acc;
            }, []).map((item, index) =>
                <tr style={{ fontSize: "10pt" }} key={index}>
                    <TabluarInterpretationMultiColumnNew colSpan={12} style={{ paddingLeft: '30px' }} key={index} object={convertInterpretationTo(interpretationList.filter(t => t.grpId === item.GrpID))} />
                </tr>
            )}

        </Page>
    );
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
            const [randDReportValues, groupNameForFish, investgationValuesElectro, methodNameAndSample, ...imageSourceResponses] = await Promise.all([
                getRandDReportvalues(pVisitId, orgId, TEMPLATE_ID, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, TEMPLATE_ID, accession()),
                getInvestigationValuesReportElectro(pVisitId, orgId, TEMPLATE_ID, accession()),
                getSampleSForall(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = investgationValuesElectro.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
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
                props: { reportTemplate, investgationValuesElectro, pVisitId, orgId, patientDetails, barcode, groupNameForFish, methodNameAndSample, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], investgationValuesElectro: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], investgationValuesElectro: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}