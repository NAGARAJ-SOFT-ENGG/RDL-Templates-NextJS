import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import Tr from "@/components/mhl/table-row";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiography, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getInvestigationValuesReportFlowCyto } from "@/services/template96-services";
import { convertInterpretation, convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 *
 * template No   : 96
 * template name : InvestigationValuesFlowCyto
 *
 */

const Template96 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, data, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary, codeNames }) => {



    return (
        <>
            {codeNames && codeNames.length > 0 && codeNames.map((c, cIndex) =>
                <Page key={cIndex} templateId={96} data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>

                    {/* Group Name Section */}
                    <tr style={{ fontSize: "10pt" }}>
                        <td colSpan={4}>
                            {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.filter(g => g.CodeName == c).map((item, index) =>
                                <div key={index} className="d-flex">
                                    <div className="" style={{ width: "0.24447in" }}>

                                        {item.IsNabl && <Nabl item={item} />}
                                    </div>
                                    <div key={index} className="d-flex  ps-1  col top-header" style={{ fontFamily: "Arial", fontSize: "10pt" }}>
                                        <div className={`fw-bold ps-2 text-decoration-underline`} style={{ fontFamily: "Arial", fontSize: '10pt' }} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                    </div></div>
                            )}
                        </td>
                    </tr>

                    <>
                        {/* Table header */}
                        {data && data.length > 0 && <tr className="top-header" >
                            <td

                                style={{
                                    padding: '2pt',
                                    border: 'none',
                                    fontWeight: 'bold',
                                }}
                            >
                                Test Description
                            </td>
                            <td
                                style={{
                                    padding: '2pt',
                                    border: 'none',
                                    textAlign: 'center',
                                    fontWeight: 'bold',
                                }}
                            >
                                Observed Value
                            </td>
                            <td
                                style={{
                                    padding: '2pt',
                                    border: 'none',
                                    textAlign: 'center',
                                    fontWeight: 'bold',
                                }}
                            >
                                Unit
                            </td>
                            <td
                                style={{
                                    padding: '2pt',
                                    border: 'none',
                                    textAlign: 'center',
                                    fontWeight: 'bold',
                                }}
                            >
                                Biological Reference Interval
                            </td>
                        </tr>}
                    </>

                    {data && data.length > 0 && data.filter(g => g.CodeName == c).map((item, index) =>
                    (
                        (item.Name === "Population gated" ||
                            item.Name === "Remark" ||
                            item.Name === "Suggestion" ||
                            item.Name === "Other" ||
                            item.Name === "Impression" ||
                            item.Name === "Comment" ||
                            item.Name === "Method" ||
                            !item.InvestigationID ||
                            item.InvestigationID <= 0
                        ) ? null : (
                            <>
                                <tr>
                                    <td colSpan={4}>
                                        <table name="Tablix1 mb-1" className="w-100" style={{ fontSize: '10pt' }}>
                                            <tbody className="w-100">
                                                <tr>
                                                    <td style={{ width: "0.24447in" }}></td>
                                                    <td style={{ width: "2.39998in" }}></td>
                                                    <td style={{ width: "1.68995in" }}></td>
                                                    <td style={{ width: "1.01641in" }}></td>
                                                    <td style={{ width: "1.97774in" }}></td>
                                                </tr>
                                                {/* <tr style={{ height: "0.03125in" }}>
  <td  style={{ padding: "2pt" }}>
    <strong>Test Description</strong>
  </td>
  <td></td>
  <td style={{ textAlign: "center", padding: "2pt" }}>
    <strong>Observed Value</strong>
  </td>
  <td style={{ textAlign: "center", padding: "2pt" }}>
    <strong>Unit</strong>
  </td>
  <td style={{ textAlign: "center", padding: "2pt" }}>
    <strong>Biological Reference Interval</strong>
  </td>
</tr> */}
                                                <tr style={{ height: "0.23715in" }}>
                                                    <td style={{ border: "none" }}>
                                                        <div style={{ width: "0.24447in" }}> <Nabl item={item} /></div>
                                                    </td>
                                                    <td style={{ border: "solid 1px", padding: "10pt 2pt" }} className="py-2">
                                                        <strong className="py-2" dangerouslySetInnerHTML={{ __html: item.Name }} />
                                                    </td>
                                                    <td style={{ border: "solid 1px", padding: "10pt 2pt", textAlign: "center", verticalAlign: "middle" }}>
                                                        <span dangerouslySetInnerHTML={{
                                                            __html: item.IsAbnormal === "A" || item.IsAbnormal === "L" || item.IsAbnormal === "P"
                                                                ? `<b><u>${item.Result}${item.RetestRecheck ? ` ${item.RetestRecheck}` : ''}</u></b>`
                                                                : `${item.Result}${item.RetestRecheck ? ` ${item.RetestRecheck}` : ''}`
                                                        }} />
                                                    </td>
                                                    <td style={{ border: "solid 1px", padding: "10pt 2pt", textAlign: "center", verticalAlign: "middle" }}>
                                                        <span dangerouslySetInnerHTML={{
                                                            __html: !item.Units?.trim() ? (item.InvestigationID ? "" : "") : item.Units
                                                        }} />
                                                    </td>
                                                    <td style={{ border: "solid 1px", padding: "10pt 2pt", textAlign: "center", verticalAlign: "middle" }}>
                                                        <span dangerouslySetInnerHTML={{
                                                            __html: !item.ReferenceRange?.trim() ? (item.InvestigationID ? "" : "") : item.ReferenceRange
                                                        }} />
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>

                            </>
                        )
                    )
                    )}


                    {/* Medical remarks - row 2 */}
                    {data && data.length > 0 && data.filter(g => g.CodeName == c).map((item, index) =>
                        (!item?.MedicalRemarks && item?.MedicalRemarks.trim() == "") ? null :
                            <>
                                <tr key={index}>
                                    <td colSpan={4} style={{ border: 'none', padding: '4pt', fontSize: '9pt' }}>
                                        <div
                                            style={{

                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '4pt',
                                                paddingBottom: '4pt',
                                                fontSize: '9pt',
                                            }}
                                        >
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: `Medical Remarks: ${item.MedicalRemarks}` || '',
                                                }}
                                            />
                                        </div>
                                    </td>

                                </tr></>

                    )}

                    {/* Name result row -3 */}
                    {data && data.length > 0 && data.filter(g => g.CodeName == c).map((item, index) => (
                        (item.Name === "Population gated" ||
                            item.Name === "Remark" ||
                            item.Name === "Impression" ||
                            item.Name === "Comment" ||
                            item.Name === "Suggestion" ||
                            item.Name === "Method") ? (
                            <tr key={index}>
                                <td colSpan={4} style={{ border: 'none', padding: '8pt 2pt 6pt 2pt' }}>
                                    <div
                                        style={{
                                            fontWeight: 'normal',
                                            padding: '8pt 2pt 6pt 2pt',
                                            whiteSpace: 'pre-wrap', // Handles any formatting from the HTML content
                                        }}
                                        dangerouslySetInnerHTML={{
                                            __html: item.Name ? `<b>${item?.Name}</b><b>: </b>${item?.Result || ''}` : '',
                                        }}
                                    />
                                </td>
                            </tr>
                        ) : null
                    ))}


                    {/* Notes section */}
                    {data && data.length > 0 && data.filter(g => g.CodeName == c).map((item, index) => {
                        !item?.Notes?.trim() ? null :
                            <tr key={index}>
                                <td colSpan={3} style={{ border: 'none', padding: '2pt' }}>
                                    <div
                                        style={{
                                            fontSize: "10pt",
                                            padding: '2pt',
                                            whiteSpace: 'pre-wrap', // Preserves whitespace and newlines from HTML content
                                        }}
                                        dangerouslySetInnerHTML={{ __html: item.Notes || '' }}
                                    />
                                </td>
                                <td />
                                <td />
                            </tr>
                    })}




                    {/* Tabular Interpretation Multi column Row -GRP */}

                    {data && data.length > 0 && data.filter(g => g.CodeName == c).filter((item, index, self) => index === self.findIndex(t => t.GrpID === item.GrpID)).map((item, index) =>
                        <TabluarInterpretationMultiColumnNew key={index} colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t?.grpId == item.GrpID))} />
                    )}
                </Page>
            )}


        </>
    );
};

export default Template96;

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query
        const [ patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            let [
                data,
                groupNameForFish,
                ...imageSourceResponses
            ] = await Promise.all([
                getInvestigationValuesReportFlowCyto(pVisitId, orgId, templateId, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()),
                ...imageSourcePromises
            ]);


            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(e => [{ id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 96), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat()
            let image = handleImage(stationary, orgs)
            let codeNames = data && data.length > 0 ?
                data.map(item => item?.CodeName).filter((value, index, self) => value !== undefined && self.indexOf(value) === index)
                : [];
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
                props: { reportTemplate, pVisitId, groupNameForFish, orgId, patientDetails, barcode, data, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false, codeNames },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false, codeNames: [] },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false, codeNames: [] },
        };
    }
}
