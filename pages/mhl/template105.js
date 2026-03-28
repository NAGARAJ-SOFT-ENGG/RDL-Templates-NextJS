import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { handleImage, convertInterpretationTo } from "@/utils/utils"
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import React from "react"
import { getInvestigationValuesReportCommonNabl } from "@/services/common"
import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
// template No   : 105
// template name : InvestigationValuesCommonTabularIF

let TEMPLATE_ID = 105;
export default function template105({ pVisitId, patientDetails, barcode, imageSource, interpretationList, draftStatus, orgs, nablData, image, stationary, reportCommonNabl, grpids }) {


    return (
        <>
            {grpids && grpids.length > 0 && grpids.map((c, gindex) =>
                <Page key={gindex} templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                    {reportCommonNabl && reportCommonNabl.length > 0 &&
                        <tr className="top-header">
                            <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', textAlign: 'left', width: '', paddingLeft: '27px' }}>
                                Investigation
                            </td>
                            <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', textAlign: 'left', width: ' 2.15838in' }} >
                                Observed Value
                            </td>
                            <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', textAlign: 'left', width: '0.0603in' }} >
                                Unit
                            </td>
                            <td colSpan={2} style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', textAlign: 'left', width: '1.88906in' }}>
                                Biological Reference Interval
                            </td>

                        </tr>
                    }
                    {reportCommonNabl && reportCommonNabl.length > 0 && reportCommonNabl.filter(g => g.DeptName == c).map((item, index) =>
                        <React.Fragment key={index}>
                            <>
                                {(item.InvestigationID == null || item.InvestigationID <= 0) &&

                                    <tr key={index} >

                                        <td colSpan={4} style={{ border: 'none', padding: '2pt' }}>
                                            <span style={{ border: 'none', width: '0.24447in', display: 'inline-block' }}>

                                                <Nabl item={item} />
                                            </span>

                                            <span>
                                                <span style={{ fontSize: '10pt' }} dangerouslySetInnerHTML={{ __html: `${item.name || ''} <br>` }} />
                                            </span>
                                            {(item.SampleName || item.MethodName) &&
                                                <span style={{ fontSize: '8pt', paddingLeft: '22px' }} dangerouslySetInnerHTML={{
                                                    __html: `${item.SampleName || item.MethodName ? `(${item.SampleName ?? ""} ${item.MethodName ?? ""})` : item.SampleName ?? item.MethodName ?? ""}`
                                                }} />}
                                            <span style={{ fontSize: '8pt' }} dangerouslySetInnerHTML={{
                                                __html: `${item.SampleName && item.MethodName ? "" : ""}`
                                            }} />
                                            <span style={{ fontSize: '9pt' }} dangerouslySetInnerHTML={{
                                                __html: `${item.IsRejected === "Y" ? `* Result Invalidated <br /> ${item.Description || ''}` : ""}`
                                            }} />
                                            <span style={{ fontSize: '9pt' }} dangerouslySetInnerHTML={{
                                                __html: `${item.Iswithheld === "Y" ? `* Result hold <br /> ${item.Description || ''}` : ""}`
                                            }} />
                                        </td>
                                    </tr>}
                            </>

                            <>
                                {
                                    (!item?.InvestigationID || item?.InvestigationID <= 0) ||
                                    ((!item?.ReferenceRange?.trim() && !item?.Units?.trim())) && (

                                        <tr style={{ fontFamily: 'Arial', fontSize: "10pt", lineHeight: "16px" }}>

                                            {/* TablixCell 2: Name and Sample/Method details */}
                                            <td style={{ verticalAlign: 'top' }}>
                                                <div style={{ border: 'none', }}>
                                                    <div className="d-flex">

                                                        <div className="" style={{ width: "0.24447in" }}><Nabl item={item} /></div>

                                                        <span style={{ fontSize: '10pt', fontWeight: 'bold', display: '' }} dangerouslySetInnerHTML={{ __html: `${item.name || ''} <br>` }} />

                                                        <span style={{ fontSize: '8pt', paddingLeft: '22px' }} dangerouslySetInnerHTML={{
                                                            __html: `${item.SampleName || item.MethodName ? `(${item.SampleName ?? ""} ${item.MethodName ?? ""})` : item.SampleName ?? item.MethodName ?? ""}`
                                                        }} />
                                                        <span style={{ fontSize: '8pt' }} dangerouslySetInnerHTML={{
                                                            __html: `${item.SampleName && item.MethodName ? "" : ""}`
                                                        }} />
                                                        <span style={{ fontSize: '9pt' }} dangerouslySetInnerHTML={{
                                                            __html: `${item.IsRejected === "Y" ? `* Result Invalidated <br /> ${item.Description || ''}` : ""}`
                                                        }} />
                                                        <span style={{ fontSize: '9pt' }} dangerouslySetInnerHTML={{
                                                            __html: `${item.Iswithheld === "Y" ? `* Result hold <br /> ${item.Description || ''}` : ""}`
                                                        }} />
                                                    </div></div>
                                            </td>


                                            <td colSpan={3} style={{ border: 'none', padding: '2pt', width: '1.94936in' }}>
                                                <span
                                                    dangerouslySetInnerHTML={{
                                                        __html: `${['A', 'L', 'P'].includes(item?.IsAbnormal)
                                                                ? `<b><u>${item?.Result}${item?.RetestRecheck
                                                                    ? ` ${item?.RetestRecheck}`
                                                                    : ''
                                                                }</u></b>`
                                                                : `${item?.Result}${item?.RetestRecheck ? ` ${item?.RetestRecheck}` : ''
                                                                }`
                                                            }`,
                                                    }}
                                                />
                                            </td>

                                            {/* TablixCell 4 & 5: Empty cells */}
                                            {/* <td></td>
                                                        <td></td> */}
                                        </tr>

                                    )
                                }

                            </>


                            <>
                                {
                                    (item?.InvestigationID == null || item?.InvestigationID <= 0) ||
                                        ((!item?.ReferenceRange?.trim() && !item?.Units?.trim())) ? null : (
                                        <tr>
                                            <td style={{ border: 'none', padding: '2pt' }}>
                                                <span style={{ border: 'none', width: '0.24447in', display: 'inline-block' }}>
                                                    {item?.IsNabl &&
                                                        <Nabl item={item} />}
                                                </span>

                                                <span>
                                                    <span style={{ fontSize: '10pt', fontWeight: 'bold' }} dangerouslySetInnerHTML={{ __html: `${item.name || ''} <br>` }} />
                                                </span>

                                                <span style={{ fontSize: '8pt', paddingLeft: '22px' }} dangerouslySetInnerHTML={{
                                                    __html: `${item.SampleName || item.MethodName ? `(${item.SampleName ?? ""} ${item.MethodName ?? ""})` : item.SampleName ?? item.MethodName ?? ""}`
                                                }} />
                                                <span style={{ fontSize: '8pt' }} dangerouslySetInnerHTML={{
                                                    __html: `${item.SampleName && item.MethodName ? "" : ""}`
                                                }} />
                                                <span style={{ fontSize: '9pt' }} dangerouslySetInnerHTML={{
                                                    __html: `${item.IsRejected === "Y" ? `* Result Invalidated <br /> ${item.Description || ''}` : ""}`
                                                }} />
                                                <span style={{ fontSize: '9pt' }} dangerouslySetInnerHTML={{
                                                    __html: `${item.Iswithheld === "Y" ? `* Result hold <br /> ${item.Description || ''}` : ""}`
                                                }} />
                                            </td>
                                            <td style={{ border: 'none', padding: '2pt', fontWeight: '10pt' }}>
                                                <span
                                                    dangerouslySetInnerHTML={{
                                                        __html: `${['A', 'L', 'P'].includes(item?.IsAbnormal)
                                                                ? `<b><u>${item?.Result}${item?.RetestRecheck
                                                                    ? ` ${item?.RetestRecheck}`
                                                                    : ''
                                                                }</u></b>`
                                                                : `${item?.Result}${item?.RetestRecheck ? ` ${item?.RetestRecheck}` : ''
                                                                }`
                                                            }`,
                                                    }}
                                                />
                                            </td>
                                            <td style={{ border: 'none', padding: '2pt', fontWeight: '10pt' }}>
                                                <span
                                                    dangerouslySetInnerHTML={{
                                                        __html: `${!item?.Units?.trim() && !item?.InvestigationID
                                                                ? ''
                                                                : item?.Units
                                                            }`,
                                                    }}
                                                />
                                            </td>
                                            <td style={{ border: 'none', padding: '2pt', fontWeight: '10pt' }}>
                                                <span
                                                    dangerouslySetInnerHTML={{
                                                        __html: `${!item?.ReferenceRange?.trim() && !item?.InvestigationID
                                                                ? ''
                                                                : item?.ReferenceRange
                                                            }`,
                                                    }}
                                                />
                                            </td>

                                        </tr>
                                    )
                                }

                            </>

                            <>
                                {(item?.MedicalRemarks == null || item?.MedicalRemarks == '') ? null :
                                    <tr>
                                        <td style={{ border: 'none', paddingLeft: '28px', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }} colSpan={5}>
                                            <span
                                                style={{ fontSize: '9pt' }}
                                                dangerouslySetInnerHTML={{
                                                    __html: `Medical Remarks: ${item?.MedicalRemarks}`
                                                }}
                                            ></span>
                                        </td>
                                    </tr>}

                            </>
                        </React.Fragment>
                    )}







                    {reportCommonNabl && reportCommonNabl.length > 0 && reportCommonNabl.filter(g => g.DeptName == c).map((item, index) =>
                        (item.Notes == null || item.Notes.trim() === "") ? null : (
                            <>
                                <TabluarInterpretationMultiColumnNew
                                    tableStyle={{ marginLeft: "24px" }}
                                    style={{ marginLeft: "24px" }}
                                    key={index}
                                    colSpan={4}
                                    object={convertInterpretationTo(
                                        interpretationList.filter(t => t.invId === item.InvestigationID)
                                    )}

                                />
                            </>
                        )
                    )}
                    {reportCommonNabl && reportCommonNabl.length > 0 && reportCommonNabl.filter(g => g.DeptName == c).map((item, index) =>
                        (item.subgroupinterpretation == null || item.subgroupinterpretation.trim() === "") ? null : (
                            <TabluarInterpretationMultiColumnNew
                                tableStyle={{ marginLeft: "24px" }}
                                style={{ marginLeft: "24px" }}

                                key={index}
                                colSpan={4}
                                object={convertInterpretationTo(
                                    interpretationList.filter(t => t?.grpId === item.grpid)
                                )}
                            />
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
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate = []
        let accession = () => accessionNumber
        TEMPLATE_ID = templateId
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {

            const [reportCommonNabl, ...imageSourceResponses] = await Promise.all([
                getInvestigationValuesReportCommonNabl(pVisitId, orgId, TEMPLATE_ID, accession()), , ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = reportCommonNabl.filter(i => !(!i?.Notes?.trim() || i?.Notes?.trim() == "") || !(!i?.subgroupinterpretation?.trim() || i?.subgroupinterpretation?.trim() == "")).map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.grpid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.grpid, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);

            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 4), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat()
            // .map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = []
            let image = handleImage(stationary, orgs)
            let grpids = reportCommonNabl && reportCommonNabl.length > 0 ?
                reportCommonNabl.map(item => item?.DeptName).filter((value, index, self) => value !== undefined && self.indexOf(value) === index)
                : [];
            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, reportCommonNabl, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false, grpids },
            };
        } else {
            return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false, grpids: [] } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false, grpids: [] } };
    }
}
