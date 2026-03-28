import MedicalRemarks from "@/components/generic-components/medical-remarks"
import Notes from "@/components/generic-components/notes"
import Heading from "@/components/mhl/heading"
import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import RowContent from "@/components/mhl/row-content"
import PendingList from "@/components/mhl/sub-templates/pending-list"
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column"
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new"
import Tr from "@/components/mhl/table-row"
import useMhlHook from "@/hooks/useMhlHook"
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getInvestigationValuesReportConvensionalNabl, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"

export default function Template126({ pVisitId, orgId, requiredData, groupNameForFish, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) {

    return (
        <>
            <Page templateId={126} data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary} noHeader>
                <Tr colSpan={4}>
                    {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                        <div key={index} className="d-flex">
                            <div className="">
                                <Nabl item={item} />
                            </div>
                            <div key={index} className="d-flex justify-content-center ps-2 py-1 col top-header" style={{ fontFamily: "Arial", fontSize: "10pt" }}>
                                <div className={`fw-bold ps-2`} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                            </div></div>
                    )}

                </Tr>
                {data && data.length > 0 && <tr className="heading" style={{ height: '0.03125in' }}>
                    <td colSpan="1" style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline', border: 'none' }}>
                        Investigation
                    </td>
                    <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline', border: 'none' }}>
                        Observed Value
                    </td>
                    <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline', border: 'none' }}>
                        Unit
                    </td>
                    <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline', border: 'none' }}>
                        Biological Reference Interval
                    </td>
                </tr>}
                {data && data.length > 0 && data.map((item, index) =>
                    <React.Fragment key={index}>

                        { ((item.InvestigationID == null || item.InvestigationID <= 0) && (item.NAME && item.NAME.includes("<B><U>"))) &&
                            <tr >
                                <td colSpan="4" style={{ padding: '3pt 2pt', border: 'none' }}>
                                    <div className="d-flex">
                                        {(item.IsNabl  == 1  && item.paths != null ) ? <img src={item.paths} alt="" style={{ height: '0.23214in', width: '0.24447in', objectFit: 'scale-down', border: 'none' }} /> : <div style={{  width: '0.24447in', border:"none" }} />}
                                        <span dangerouslySetInnerHTML={{ __html: item.NAME }} />
                                    </div>
                                </td>
                            </tr>}

                        {(!item.InvestigationID || item.InvestigationID <= 0) ||
                            (!item.ReferenceRange && !item.Units) &&
                            <tr >
                                <td style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                    <div className="d-flex">
                                        {item.IsNabl == 1 ? <img
                                            src={item.paths}
                                            alt="Image"
                                            style={{ width: '0.24447in', height: '0.23214in', objectFit: 'contain', marginTop: '0.00364in', border: 'none' }}
                                        /> : <div style={{ width: '0.24447in', height: '0.23214in' }} />}

                                        <div>
                                            <span style={{ fontWeight: 'bold' }}>{item.Name}</span>
                                            {(!item.SampleName || item.SampleName === '') && <br />}
                                            {item.MethodName && (
                                                <>
                                                    <br />
                                                    <span
                                                        style={{ fontSize: '8pt' }}
                                                        dangerouslySetInnerHTML={{
                                                            __html: item?.MethodName ? `(${item.MethodName})` : ""
                                                        }}
                                                    ></span>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                </td>
                                                                
                                <td style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                    <span
                                        style={{ fontSize: 'inherit' }}
                                        dangerouslySetInnerHTML={{
                                            __html: ['A', 'L', 'P'].includes(item?.IsAbnormal)
                                                ? `<strong><u>${item?.Result}${item?.RetestRecheck ? ` ${item.RetestRecheck}` : ''}</u></strong>`
                                                : `${item?.Result}${item?.RetestRecheck ? ` ${item.RetestRecheck}` : ''}`
                                        }}
                                    ></span>

                                </td>
                                <td style={{ border: 'none', padding: '3.5pt 2pt' }} colSpan="3" />
                                <td style={{ border: 'none', padding: '3.5pt 2pt' }} />
                            </tr>}

                        {(!(item?.InvestigationID == null || item.InvestigationID <= 0) ?
                            !(item.ReferenceRange?.trim() === "" && item.Units?.trim() === "") :
                            false) &&
                            <tr >
                                <td style={{ border: 'none', padding: '3.5pt 2pt' }}>
                                    <div className="d-flex">
                                        {item.IsNabl == 1 ? <img
                                            src={item.paths}
                                            alt="Image"
                                            style={{ width: '0.24447in', height: '0.23214in', objectFit: 'contain', marginTop: '0.00364in', border: 'none' }}
                                        /> : <div style={{ width: '0.24447in', height: '0.23214in' }} />}
                                        <div>
                                            <span style={{ fontWeight: 'bold' }} dangerouslySetInnerHTML={{ __html: item.NAME }} />
                                            {(!item.SampleName || item.SampleName === '') && (
                                                <br />
                                            )}
                                            {item.MethodName && (
                                                <>
                                                    <br />
                                                    <span
                                                        style={{ fontSize: '8pt' }}
                                                        dangerouslySetInnerHTML={{
                                                            __html: item?.MethodName ? `(${item.MethodName})` : ""
                                                        }}
                                                    ></span>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                </td>
                                <td style={{ border: 'none', padding: '3.5pt 2pt', verticalAlign: 'top' }}>
                                    <span
                                        style={{ fontSize: 'inherit' }}
                                        dangerouslySetInnerHTML={{
                                            __html: ['A', 'L', 'P'].includes(item?.IsAbnormal)
                                                ? `<strong><u>${item?.Result}${item?.retestrecheck ? ` ${item.retestrecheck}` : ''}</u></strong>`
                                                : `${item?.Result}${item?.RetestRecheck ? ` ${item.RetestRecheck}` : ''}`
                                        }}
                                    ></span>

                                </td>
                                <td style={{ border: 'none', padding: '3.5pt 2pt', verticalAlign: 'top' }}>
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: item?.Units?.trim() || (item?.InvestigationID ? "" : "")
                                        }}
                                    ></span>
                                </td>
                                <td style={{ border: 'none', padding: '3.5pt 2pt', verticalAlign: 'top' }}>
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: item?.ReferenceRange?.trim() || (item?.InvestigationID ? "" : "")
                                        }}
                                    ></span>

                                </td>
                            </tr>}

                        {!(item?.ConvUOMCode == null || item.ConvUOMCode === "") &&
                            <tr >
                                <td colSpan="2" style={{ padding: '3.5pt 2pt', border: 'none' }}>
                                    <span style={{ fontWeight: 'bold', fontStyle: 'normal' }}>{/* Empty text content */}</span>
                                </td>
                                <td style={{ padding: '3.5pt 2pt', border: 'none' }}>
                                    <span dangerouslySetInnerHTML={{ __html: item.IsAbnormal === 'A' || item.IsAbnormal === 'L' || item.IsAbnormal === 'P' ? `<b><u>${item.ConvValue}</u></b>` : item.ConvValue }} />
                                </td>
                                <td style={{ padding: '3.5pt 2pt', border: 'none' }}>
                                    <span>{`${item.ConvUOMCode} (Calculated)`}</span>
                                </td>
                                <td style={{ padding: '3.5pt 2pt', border: 'none' }}>
                                    <span>{item.ConvReferenceRange}</span>
                                </td>
                            </tr>}

                        {!(item?.MedicalRemarks?.trim() === "") &&
                            <tr >
                                <td colSpan="5" style={{ padding: '3pt 2pt', border: 'none' }}>
                                    <span style={{ fontSize: '9pt' }} dangerouslySetInnerHTML={{ __html: `<b>Comments:</b> <b>${item.MedicalRemarks}</b>` }} />
                                </td>
                                <td style={{ border: 'none' }} />
                                <td style={{ border: 'none' }} />
                                <td style={{ border: 'none' }} />
                                <td style={{ border: 'none' }} />
                            </tr>}

                        {(!item?.Notes?.trim() || item?.Notes?.trim() == "") ? null :
                            <TabluarInterpretationMultiColumnNew colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.invId == item.InvestigationID))} />
                        }
                        {(!item?.SubGroupInterpretation?.trim() || item?.SubGroupInterpretation?.trim() == "") ? null :
                            <TabluarInterpretationMultiColumnNew colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.grpId == item.GrpID))} />
                        }

                    </React.Fragment>
                )}
            </Page>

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
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            let [data, groupNameForFish, ...imageSourceResponses] = await Promise.all([getInvestigationValuesReportConvensionalNabl(pVisitId, orgId, templateId, accession()), getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.filter(i => !(!i?.Notes?.trim() || i?.Notes?.trim() == "") || !(!i?.SubGroupInterpretation?.trim() || i?.SubGroupInterpretation?.trim() == "")).map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 126), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat()
            let image = handleImage(stationary, orgs)
            let grouped = data.reduce((acc, item) => {
                const key = `${item.DeptPageNumber}-${item.ParentPageNumber}-${item.ChildPageNumber}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            data = Object.values(grouped).flat().sort((a, b, c) => {
                if ((a?.DeptPageNumber == b?.ParentPageNumber)||(a?.DeptPageNumber == c?.ChildPageNumber) || (b?.ParentPageNumber == c?.ChildPageNumber)) {
                    return a?.DeptPageNumber - b?.ParentPageNumber - c?.ChildPageNumber;
                }
            })
            return {
                props: { reportTemplate, pVisitId, groupNameForFish, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false }
            };

        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false }
        };
    }
}
