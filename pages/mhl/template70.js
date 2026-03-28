import { Page } from "@/components/mhl/page";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getInvestigationDetailsReport2 } from "@/services/template70-services";
import { handleAccession, handleTemplateId } from "@/utils/utils";
import React from "react";

export default function Template70({ data, pVisitId, orgId, requiredData, patientDetails, barcode, fishResultsReport, probeResultsHer, commonGroupNameForFish, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, dataset1, dataset3, stain, culture, sensitivity, microscopy, stationary }) {

    return (

        <Page noHeader stationary={stationary} templateId={70} data={patientDetails[0]} imageData={orgs} orgs={orgs} nablData={nablData} barcode={barcode} image={""} pVisitId={pVisitId} inv={imageSource} draftStatus={draftStatus} bgImage={image}>
            <tr>
                <td colSpan={4}>
                    <thead>
                        <th style={{ width: '0.24447in' }}></th>
                        <th style={{ width: '2.65196in' }}></th>
                        <th style={{ width: '2.14204in' }}></th>
                        <th style={{ width: '0.03125in' }}></th>
                        <th style={{ width: '2.20916in' }}></th>
                    </thead>
                    <tbody>
                        {data && data.length > 0 && data.map((item, index) =>

                            <React.Fragment key={index}>
                                <tr style={{ height: '0.03125in' }}>
                                    <td colSpan="2" style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                        <span style={{ fontWeight: 'bold', textDecoration: 'underline' }}>Investigation</span>
                                    </td>
                                    <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                        <span style={{ fontWeight: 'bold', textDecoration: 'underline', textAlign: 'center' }}>Observed Value</span>
                                    </td>
                                    <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                        <span style={{ fontWeight: 'bold', textDecoration: 'underline' }}>Unit</span>
                                    </td>
                                    <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                        <span style={{ fontWeight: 'bold', textDecoration: 'underline' }}>Biological Reference Interval</span>
                                    </td>
                                </tr>

                                {((item?.Name?.split("- (")[0]?.indexOf("<font") >= 0) && (item?.InvestigationID == "8876")) &&

                                    <tr style={{ height: '0.23715in' }}>
                                        <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                            <img
                                                src={item?.Paths}
                                                alt="Image"
                                                style={{
                                                    width: '0.24447in',
                                                    height: '0.23489in',
                                                    top: '0.00226in',
                                                    objectFit: 'contain',
                                                    border: 'none',
                                                }}
                                            />
                                        </td>
                                        <td colSpan="4" style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                            <span
                                                style={{ fontSize: '9pt' }}
                                                dangerouslySetInnerHTML={{
                                                    __html: `${item?.Name?.split("- (")[0].includes("<font") ? item?.Name?.split("- (")[0] : `<b><font size="2">${item?.Name?.split("- (")[0]}</font></b>`} 
        ${!item?.SampleName || !item?.MethodName ? "" : "/"} 
        ${item?.MethodName || item?.SampleName ? item?.MethodName + ")" : ""} 
        ${item?.IsRejected == "Y" ? `<br/>* Result Invalidated <br/>${item?.Description}` : ""} 
        ${item?.Iswithheld == "Y" ? `<br/>* Result hold <br/>${item?.Description}` : ""}`,
                                                }}
                                            />
                                        </td>

                                    </tr>}

                                {((item?.Name?.split("- (")[0]?.indexOf("<font")) && (item?.InvestigationID != "8876")) &&

                                    <tr style={{ height: '0.23715in' }}>
                                        <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                            <img
                                                src={item?.Paths}
                                                alt="Image"
                                                style={{
                                                    width: '0.24447in',
                                                    height: '0.23489in',
                                                    top: '0.00226in',
                                                    objectFit: 'contain',
                                                    border: 'none',
                                                }}
                                            />
                                        </td>
                                        <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                            <span
                                                style={{ fontSize: '9pt' }}
                                                dangerouslySetInnerHTML={{
                                                    __html: `${item?.Name?.split("- (")[0].includes("<font") ? item?.Name?.split("- (")[0] : `<b><font size="2">${item?.Name?.split("- (")[0]}</font></b>`}
        ${item?.IsRejected == "Y" ? `<br/>* Result Invalidated <br/>${item?.Description}` : ""}
        ${item?.Iswithheld == "Y" ? `<br/>* Result hold <br/>${item?.Description}` : ""}`,
                                                }}
                                            />
                                        </td>
                                        <td style={{ textAlign: 'center', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                            <span
                                                style={{ fontSize: '9pt' }}
                                                dangerouslySetInnerHTML={{
                                                    __html: `${(item?.IsAbnormal == "A" || item?.IsAbnormal == "L" || item?.IsAbnormal == "P") ?
                                                        `<b><u>${item?.Result}${item?.RetestRecheck ? " " + item?.RetestRecheck : ""}</u></b>` :
                                                        `${item?.Result}${item?.RetestRecheck ? " " + item?.RetestRecheck : ""}`
                                                        }`,
                                                }}
                                            />
                                        </td>
                                        <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                            <span
                                                style={{ fontSize: '9pt' }}
                                                dangerouslySetInnerHTML={{
                                                    __html: `${item?.Units?.trim() || (item?.InvestigationID?.trim() ? "" : "")}`,
                                                }}
                                            />
                                        </td>
                                        <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                            <span
                                                style={{ fontSize: '9pt', fontStyle: 'italic' }}
                                                dangerouslySetInnerHTML={{
                                                    __html: `${item?.ReferenceRange?.trim() || (item?.InvestigationID?.trim() ? "" : "")}`,
                                                }}
                                            />
                                        </td>
                                    </tr>}

                                {(!item?.MedicalRemarks || item?.MedicalRemarks.trim() == "") ? null :
                                    <tr style={{ height: '0.03125in' }}>
                                        <td colSpan="5" style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                            <span
                                                style={{ fontSize: '9pt' }}
                                                dangerouslySetInnerHTML={{
                                                    __html: `Medical Remarks: ${item?.MedicalRemarks}`,
                                                }}
                                            />
                                        </td>
                                    </tr>}

                                {/* TabluarInterpretationMultiColumn inv */}
                                {(!item?.Notes || item?.Notes == "") ? null :
                                    <TabluarInterpretationMultiColumnNew colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.invId == item.InvestigationID))} />}

                                {false &&
                                    <tr style={{ height: '0.03125in' }}>
                                        <td colSpan="5" style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                            <span
                                                style={{ fontSize: '9pt' }}
                                                dangerouslySetInnerHTML={{
                                                    __html: `* Test done on ${item?.InstrumentName}`,
                                                }}
                                            />
                                        </td>
                                    </tr>}

                                <tr style={{ height: '0.03125in' }}>
                                    <td colSpan="5" style={{ textAlign: 'center', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                        <span style={{ fontSize: '9pt', fontWeight: 'bold' }} dangerouslySetInnerHTML={{ __html: '' }} />
                                    </td>
                                </tr>


                            </React.Fragment>)}
                    </tbody>
                </td>
            </tr>

            {data && data.length > 0 && data.reduce((acc, current) => {
                if (!acc.some(item => item.RootGroupID == current.RootGroupID)) {
                    acc.push(current);
                }
                return acc;
            }, []).map((item, index) =>
                <TabluarInterpretationMultiColumnNew key={index} colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.grpId == item.RootGroupID))} />
            )}
        </Page>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        let stationaryValue = stationary !== undefined && stationary != null ? stationary : false
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate = []
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [data, ...imageSourceResponses] = await Promise.all([getInvestigationDetailsReport2(pVisitId, orgId, templateId, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }, { id: e.RootGroupID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.RootGroupID, "GRP") }]).flat()
                .filter((item, index, self) => index == self.findIndex(t => t.id == item.id)).map(item => item.val);
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 4), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = data && data.length > 0 && data.map(item => item.DeptID).filter((value, index, self) => {
                return self.indexOf(value) == index;
            })
            let image = stationaryValue == "true" && orgs && orgs.length > 0 ? orgs[0]?.WithStationary : orgs[0]?.WithOutStationary
            image = stationaryValue == "false" ? "" : image
            return {
                props: { pVisitId, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", },
            };
        } else {
            return { props: { pVisitId: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { pVisitId: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", } };
    }
}