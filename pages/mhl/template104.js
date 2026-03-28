import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { handleAccession, handleImage, handleTemplateId, convertInterpretationTo } from "@/utils/utils"
import { getInvestigationValuesReportElectro, getMethodNameandSample, getGroupNameForFish, getImagesForImmulite } from "@/services/template104-service"
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new"
import React from "react"
// template No   : 104
// template name : InvestigationValuesIMMULITE

let TEMPLATE_ID = 104;
//66762671
export default function Template104({ pVisitId, orgId, requiredData, patientDetails, barcode, randDReportValues, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary, groupNameForFish, methodNameAndSample, investgationValuesElectro, imagesForImmulite }) {
    return (
        <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>

            <tr>
                <td colSpan={12}>
                    <table>
                        <tr>
                            {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                                <tr style={{ fontSize: "10pt" }} key={index}>
                                    <td colSpan={2} style={{ padding: '2pt', border: 'none', fontWeight: 'bold', fontSize: "10pt" }}  >
                                        <span><Nabl item={item} /></span>
                                    </td>
                                    <td style={{ padding: '2pt', border: 'none', fontWeight: 'bold', fontSize: "10pt", color: '#000000', fontStyle: 'normal', textAlign: 'center', width: '5.3068in', paddingLeft: '13rem' }} colSpan={12} >
                                        <p style={{ textAlign: 'center', whiteSpace: 'nowrap' }} dangerouslySetInnerHTML={{ __html: `  ${item.NAME}` }} />
                                    </td>
                                </tr>
                            )}
                        </tr>
                    </table>
                </td>
            </tr>
            <br />
            <tr>
                <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', paddingLeft: '26px' }} colSpan={1}>
                    Investigation
                </td>
                <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px' }} colSpan={2}>
                    Observed Value
                </td>
                <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px' }} colSpan={2}>
                    Unit
                </td>
                {/* <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px' }} colSpan={1}>
                    Biological Reference Interval
                </td> */}
            </tr>



            {investgationValuesElectro && investgationValuesElectro.length > 0 && investgationValuesElectro.map((item, index) => {
                const condition1 = item.InvestigationID != null && item.InvestigationID > 0;
                const condition2 =
                    (item.InvestigationID == null || item.InvestigationID <= 0)
                        ? true
                        : (
                            (!item.ReferenceRange || item.ReferenceRange.trim() === "") &&
                            (!item.Units || item.Units.trim() === "")
                        ) ? false : true;
                const condition3 =
                    (item.InvestigationID == null || item.InvestigationID <= 0 || item.OutputInvestigationCode === "Electro")
                        ? true
                        : (
                            (item.ReferenceRange == null || item.ReferenceRange.trim() === "") &&
                            (item.Units == null || item.Units.trim() === "")
                        )
                            ? true : false;
                const riskFactorCalBy = item.Name.includes("Risk factor calculated by");
                if ((condition1 || condition2 || condition3) && !riskFactorCalBy) {
                    return (
                        !(/<u>/i.test(item.Name)) ?
                            <tr key={index} style={{ height: '0.03489in', fontSize: '10pt' }}>
                                <td colSpan={1} style={{ padding: '10px', paddingLeft: '26px' }}>
                                    <div className={'d-flex'} style={{ width: '100%' }}>
                                        <span style={{ width: '10%' }}><Nabl item={item} /></span>
                                        <div style={{ width: '85%' }}>
                                            <strong>
                                                <span
                                                    dangerouslySetInnerHTML={{
                                                        __html: /<u>/i.test(item.Name) ? '' : `${item.Name || ''} </br>`
                                                    }}
                                                />
                                            </strong>
                                            <div style={{ fontSize: '9pt', }}>
                                                {
                                                    (item.sampleName || item.sampleName === "") && (item.methodName || item.methodName === "")
                                                        ? ""
                                                        : ""
                                                }
                                                {(item.MethodName == null || item.MethodName === "") ? "" : ""}
                                                {
                                                    (item.MethodName == null || item.MethodName === "")
                                                        ? (item.SampleName == null || item.SampleName === "")
                                                            ? ""
                                                            : ""
                                                        : `(${item.MethodName})`
                                                }
                                            </div>

                                            <span dangerouslySetInnerHTML={{
                                                __html: `${item.IsRejected === "Y" ? `* Result Invalidated <br /> ${item.Description || ''}` : ""}`
                                            }} />
                                            <span dangerouslySetInnerHTML={{
                                                __html: `${item.Iswithheld === "Y" ? `* Result hold <br /> ${item.Description || ''}` : ""}`
                                            }} />
                                        </div>
                                    </div>
                                </td>

                                <td style={{ padding: '10px', textAlign: 'left' }} colSpan={2}>
                                    {condition2 ? (
                                        <span dangerouslySetInnerHTML={{
                                            __html: ["A", "L", "P"].includes(item.IsAbnormal)
                                                ? `<b><u>${item.Result || ''} ${item.RetestRecheck || ''}</u></b>`
                                                : `${item.Result || ''} ${item.RetestRecheck || ''}`
                                        }} />
                                    ) : (
                                        <span>{item.Result || ""}</span>
                                    )}
                                </td>
                                <td style={{ padding: '10px' }} colSpan={2}>
                                    <span>{item.Units || ""}</span>
                                </td>

                                {/* <td style={{ padding: '10px' }} colSpan={2}>
                                <span dangerouslySetInnerHTML={{
                                    __html: item.ReferenceRange?.toString().trim() || ""
                                }} />
                            </td> */}
                            </tr>
                            : null
                    );
                } else if ((condition1 || condition2 || condition3) && riskFactorCalBy) {
                    return (
                        // (item.Name && riskFactorCalBy) ?
                        //     <tr key={index+'riskFactorCalBy'} style={{ height: '0.03489in', fontSize: '10pt' }}>
                        //         <td colSpan={5} style={{ textAlign: 'center', padding: '10px', fontStyle: 'italic' }}>
                        //             Additional information related to the risk factor can be displayed here.
                        //         </td>
                        //     </tr>
                        //     : null
                        !(/<u>/i.test(item.Name)) ?
                            <>
                                <tr key={index} style={{ height: '0.03489in', fontSize: '10pt' }}>
                                    <td colSpan={1} style={{ padding: '10px', paddingLeft: '26px' }}>
                                        <div className={'d-flex'} style={{ width: '100%' }}>
                                            <span style={{ width: '10%' }}><Nabl item={item} /></span>
                                            <div style={{ width: '85%' }}>
                                                <strong>
                                                    <span
                                                        dangerouslySetInnerHTML={{
                                                            __html: /<u>/i.test(item.Name) ? '' : `${item.Name || ''} </br>`
                                                        }}
                                                    />
                                                </strong>
                                                <div style={{ fontSize: '9pt', }}>
                                                    {
                                                        (item.sampleName || item.sampleName === "") && (item.methodName || item.methodName === "")
                                                            ? ""
                                                            : ""
                                                    }
                                                    {(item.MethodName == null || item.MethodName === "") ? "" : ""}
                                                    {
                                                        (item.MethodName == null || item.MethodName === "")
                                                            ? (item.SampleName == null || item.SampleName === "")
                                                                ? ""
                                                                : ""
                                                            : `(${item.MethodName})`
                                                    }
                                                </div>

                                                <span dangerouslySetInnerHTML={{
                                                    __html: `${item.IsRejected === "Y" ? `* Result Invalidated <br /> ${item.Description || ''}` : ""}`
                                                }} />
                                                <span dangerouslySetInnerHTML={{
                                                    __html: `${item.Iswithheld === "Y" ? `* Result hold <br /> ${item.Description || ''}` : ""}`
                                                }} />
                                            </div>
                                        </div>
                                    </td>

                                    <td style={{ padding: '10px', textAlign: 'left' }} colSpan={2}>
                                        {condition2 ? (
                                            <span dangerouslySetInnerHTML={{
                                                __html: ["A", "L", "P"].includes(item.IsAbnormal)
                                                    ? `<b><u>${item.Result || ''} ${item.RetestRecheck || ''}</u></b>`
                                                    : `${item.Result || ''} ${item.RetestRecheck || ''}`
                                            }} />
                                        ) : (
                                            <span>{item.Result || ""}</span>
                                        )}
                                    </td>
                                    <td style={{ padding: '10px' }} colSpan={2}>
                                        <span>{item.Units || ""}</span>
                                    </td>

                                    {/* <td style={{ padding: '10px' }} colSpan={2}>
                            <span dangerouslySetInnerHTML={{
                                __html: item.ReferenceRange?.toString().trim() || ""
                            }} />
                        </td> */}
                                </tr>
                                <tr>
                                    <td colSpan={5} style={{ paddingLeft: '26px' }}>
                                        <table>

                                            {investgationValuesElectro && investgationValuesElectro.length > 0 && investgationValuesElectro.map((item, index) => {
                                                return (
                                                    item.MedicalRemarks && item.MedicalRemarks.trim() !== "" ? (
                                                        <tr style={{ fontSize: "10pt" }} key={index}>
                                                            <td colSpan={4} style={{ width: '100%' }} className="d-flex">
                                                                <div>
                                                                    <span dangerouslySetInnerHTML={{ __html: `<b>Comments :</b> ${item.MedicalRemarks}` }} />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ) : null
                                                );
                                            })}
                                        </table>
                                    </td>
                                </tr>
                            </>
                            : null
                    );
                }
                return null;
            })}

            <tr>
                <td style={{ fontSize: '10pt' }}>
                    {investgationValuesElectro?.length > 0 && investgationValuesElectro.reduce((acc, current) => {
                        if (!acc.some(item => item.GrpID === current.GrpID)) {
                            acc.push(current);
                        }
                        return acc;
                    }, []).map((item, index) => (
                        <TabluarInterpretationMultiColumnNew
                            key={index}
                            object={convertInterpretationTo(interpretationList.filter(t => t.grpId === item.GrpID))}
                            colSpan={4}
                            style={{ paddingLeft: '26px' }}
                        />

                    ))}
                </td>
            </tr>
            <tr>
                <td colSpan={4}>
                    <table>
                        {imagesForImmulite && imagesForImmulite.length > 0 && imagesForImmulite.map((item, index) => (
                            <tr key={index}>
                                <td
                                    style={{
                                        padding: '2pt', width: '5.3068in', justifyContent: 'center', alignItems: 'center',
                                    }}>
                                    <img
                                        src={`data:image/png;base64,${item.ServerFilePath}`}
                                        alt=""
                                        style={{ width: '150%', height: '300', display: 'block' }}
                                    />
                                </td>
                            </tr>
                        ))}
                    </table>
                </td>
            </tr>
            {/* <tr>
                <td colSpan={12}>
                    <table>
                        {imagesForImmulite && imagesForImmulite.length > 0 && imagesForImmulite.map((item, index) => (
                            <tr key={index}>
                                <td
                                    style={{
                                        padding: '2pt', height: '50%', width: '100%', justifyContent: 'center', alignItems: 'center',
                                    }}>
                                    <img
                                        src={`data:image/png;base64,${item.ImageSource}`}
                                        alt=""
                                        style={{ width: '100%', height: '50%', display: 'block' }}
                                    />
                                </td>
                            </tr>
                        ))}
                    </table>
                </td>
            </tr> */}
            {imagesForImmulite && imagesForImmulite.length > 0 && (
                imagesForImmulite.map((item, index) => (
                    <tr key={`page-${index}`}>
                        <td colSpan={12}>
                            <table style={{ width: '70%', margin: 'auto' }} className="m-auto">
                                <tr>
                                    <td
                                        style={{
                                            padding: '2pt',
                                            height: '50%',
                                            width: '100%',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                        }}
                                    >
                                        {Array.isArray(item.ImageSource) ? (
                                            item.ImageSource.map((image, imgIndex) => (
                                                <div key={imgIndex} style={{ pageBreakAfter: 'always' }}>
                                                    <img
                                                        src={`data:image/png;base64,${image}`}
                                                        alt=""
                                                        style={{
                                                            width: '100%',
                                                            height: '50%',
                                                            display: 'block',
                                                        }}
                                                    />
                                                </div>
                                            ))
                                        ) : (
                                            <img
                                                src={`data:image/png;base64,${item.ImageSource}`}
                                                alt=""
                                                style={{
                                                    width: '100%',
                                                    height: '50%',
                                                    display: 'block',
                                                }}
                                            />
                                        )}
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                ))
            )}




        </Page >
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
        let accession = () => accessionNumber
        TEMPLATE_ID = templateId
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [groupNameForFish, investgationValuesElectro, methodNameAndSample, imagesForImmulite, ...imageSourceResponses] = await Promise.all([
                getGroupNameForFish(pVisitId, orgId, TEMPLATE_ID, accession()),
                getInvestigationValuesReportElectro(pVisitId, orgId, TEMPLATE_ID, accession()),
                getMethodNameandSample(pVisitId, orgId, TEMPLATE_ID, accession()),
                getImagesForImmulite(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = investgationValuesElectro.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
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
                props: { reportTemplate, investgationValuesElectro, imagesForImmulite, pVisitId, orgId, patientDetails, barcode, groupNameForFish, methodNameAndSample, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], investgationValuesElectro: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], investgationValuesElectro: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}