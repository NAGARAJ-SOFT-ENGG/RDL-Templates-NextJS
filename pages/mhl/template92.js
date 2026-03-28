import MedicalRemarks from "@/components/generic-components/medical-remarks"
import Heading from "@/components/mhl/heading"
import { Page } from "@/components/mhl/page"
import { PageWithoutTable } from "@/components/mhl/pageWithoutTable"
import RowContent from "@/components/mhl/row-content"
import PendingList from "@/components/mhl/sub-templates/pending-list"
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column"
import TabluarInterpretationMultiColumnCommon from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-common"
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new"
import useMhlHook from "@/hooks/useMhlHook"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { convertInterpretation, convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"
/**
 *
 * template No   : 92
 * template name : InvestigationValuesCommonTabular
 *
 */
export default function Template92({ pVisitId, orgId, requiredData, patientDetails, barcode, departments, data, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) {

    return (
        <>
            {departments && departments.length > 0 && departments.sort().map((department, dep) =>
                <React.Fragment key={dep}>
                    {data && data.length > 0 && data.filter(f => f.DeptName === department).map(t => t.ApprovedType).filter((value, index, self) => {
                        return self.indexOf(value) === index;
                    }).map((approvedType, aIndex) =>
                        <PageWithoutTable key={aIndex} templateId={92} data={patientDetails[0]} imageData={orgs} orgs={orgs} nablData={nablData} barcode={barcode} image={""} pVisitId={pVisitId} inv={data.filter(i => i.DeptName === department && i.ApprovedType == approvedType)} draftStatus={draftStatus} bgImage={image} stationary={stationary} >
                            <table style={{ fontFamily: "Arial", fontSize: "10pt" }}>
                                <thead>
                                    <tr>
                                        <th style={{ width: '3%' }}> </th>
                                        <th style={{ width: '33%' }}></th>
                                        <th style={{ width: '20%' }}></th>
                                        <th style={{ width: '12%' }}></th>
                                        <th style={{ width: '30%' }}></th>
                                    </tr>
                                </thead>
                                <tbody style={{ fontFamily: "Arial", fontSize: "10pt" }}>
                                    {data && data.length > 0 && data.filter(f => f.DeptName === department && f.ApprovedType == approvedType ).map((item, index) =>
                                        <React.Fragment key={index}>

                                            {index == 0 && <tr className="heading" style={{ height: '0.03125in' }}>
                                                <td></td>
                                                <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline' }}>
                                                    Investigation
                                                </td>
                                                <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline', textAlign: 'left' }}>
                                                    Observed Value
                                                </td>
                                                <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline' }}>
                                                    Unit
                                                </td>
                                                <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline' }}>
                                                    Biological Reference Interval
                                                </td>

                                                {/* The following cells are conditionally rendered based on visibility */}
                                                {false && (
                                                    <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline' }} />
                                                )}
                                                {false && (
                                                    <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline' }} />
                                                )}
                                                {false && (
                                                    <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline' }} />
                                                )}
                                                {false && (
                                                    <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline' }} />
                                                )}
                                                {false && (
                                                    <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline' }} />
                                                )}
                                                {false && (
                                                    <td style={{ padding: '2pt', fontWeight: 'bold', textDecoration: 'underline' }} />
                                                )}
                                            </tr>}
                                            {item.InvestigationID && item.InvestigationID > 0 ? null :
                                                <tr style={{ height: '0.23397in' }}>
                                                    <td style={{ verticalAlign: "top", paddingTop: "2px" }}>{item.IsNabl == 1 && <img src={item.Paths} alt="" style={{ height: '0.23214in', width: '0.24447in', border: 'none', objectFit: 'contain' }} />}</td>
                                                    <td colSpan="4" style={{ border: 'none', padding: '1pt 2pt',verticalAlign: "top" }}>
                                                        <span style={{ fontWeight: "bold",verticalAlign: "top" }}
                                                            dangerouslySetInnerHTML={{
                                                                __html: `
                                                ${item.name} `
                                                            }} />
                                                        <span
                                                            style={{ fontSize: '8pt' }}
                                                            dangerouslySetInnerHTML={{
                                                                __html: `
                                                    ${(!item.SampleName || item.SampleName === "") ? (!item.MethodName || item.MethodName === "") ? '' : '<br>(' : '<br>(' + item.SampleName}
                                                   ${(!item.SampleName || !item.MethodName || item.SampleName === "" || item.MethodName === "") ? "" : ","}
                                                   ${(!item.MethodName || item.MethodName === "") ? (!item.SampleName || item.SampleName === "") ? "" : ")" : item.MethodName + ")"} 
                                                 ${(item.IsRejected === "Y") ? `<br/>* Result Invalidated <br/>${item.Description}` : ""}
                                                 ${(item.Iswithheld === "Y") ? `<br/>* Result hold <br/>${item.Description}` : ""} 
                                                  `
                                                            }}
                                                        />
                                                    </td>

                                                </tr>}
                                            {(item.InvestigationID == null || item.InvestigationID <= 0) ||
                                                ((item.ReferenceRange?.trim() == "" && item.Units?.trim() == "")) &&
                                                <tr>
                                                    <td style={{ verticalAlign: "top", paddingTop: "2px" }}>{item.IsNabl == 1 && <img src={item.Paths} alt="" style={{ height: '0.23214in', width: '0.24447in', border: 'none', objectFit: 'contain' }} />}</td>
                                                    <td style={{ padding: "1pt 2pt",verticalAlign: "top" }}>
                                                        <span style={{ fontWeight: "bold",verticalAlign: "top" }}
                                                            dangerouslySetInnerHTML={{
                                                                __html: `
                                                ${item.name} `
                                                            }} />
                                                        <span style={{ fontSize: "8pt" }}
                                                            dangerouslySetInnerHTML={{
                                                                __html: `
                                                ${(item.SampleName || item.MethodName) ? "<br>(" : ""}
                                                ${item.SampleName ? `${item.SampleName}` : ""}
                                                ${item.SampleName && item.MethodName ? "," : ""}
                                                ${item.MethodName ? item.MethodName + ")" : ""}
                                                ${(item.SampleName || item.MethodName) ? ")" : ""}
                                                ${item.IsRejected === "Y" ? `<br/>* Result Invalidated <br/>${item.Description}` : ""}
                                                ${item.Iswithheld === "Y" ? `<br/>* Result hold <br/>${item.Description}` : ""}
                                                        `,
                                                            }}
                                                        />
                                                    </td>
                                                    <td style={{ padding: "1pt 2pt", textAlign: "left" , verticalAlign: "top"}} colSpan="3">
                                                        <span
                                                            dangerouslySetInnerHTML={{
                                                                __html: item.isabnormal === "A" || item.isabnormal === "L" || item.isabnormal === "P"
                                                                    ? `<b><u>${item.patternid === 2 || item.patternid === 1 && item.Result.trim().includes(",")
                                                                        ? item.Result.trim().replace(",", " (") + ")"
                                                                        : item.Result}${item.RetestRecheck ? ` ${item.RetestRecheck}` : ""}</u></b>`
                                                                    : `${item.patternid === 2 || item.patternid === 1 && item.Result.trim().includes(",")
                                                                        ? item.Result.trim().replace(",", " (") + ")"
                                                                        : item.Result}${item.RetestRecheck ? ` ${item.RetestRecheck}` : ""}`,
                                                            }}
                                                        />
                                                    </td>
                                                    <td style={{ display: "none" }}>{item.LoginName}</td>
                                                    <td style={{ display: "none" }}>{item.ImageSource ? btoa(item.ImageSource) : ""}</td>
                                                    <td style={{ display: "none" }}>{item.Qualification}</td>
                                                    <td style={{ display: "none" }}>{item.AuthorizerName}</td>
                                                    <td style={{ display: "none" }}>{item.AuthorizerQualification}</td>
                                                    <td style={{ display: "none" }}>{item.AuthorizerSignature ? btoa(item.AuthorizerSignature) : ""}</td>
                                                </tr>
                                            }
                                            {(item.InvestigationID == null || item.InvestigationID <= 0) ||
                                                ((item.ReferenceRange?.trim() == "" && item.Units?.trim() == "")) ? null :
                                                <tr style={{ height: "0.23396in" }}>
                                                    <td style={{ verticalAlign: "top", paddingTop: "2px" }}>{item.IsNabl == 1 && <img src={item.Paths} alt="" style={{ height: '0.23214in', width: '0.24447in', border: 'none', objectFit: 'contain' }} />}</td>
                                                    <td style={{ padding: "1pt 2pt", border: "none",verticalAlign: "top" }}>
                                                        <span style={{ fontWeight: "bold",verticalAlign: "top" }}
                                                            dangerouslySetInnerHTML={{
                                                                __html: `
                                                ${item.name} `
                                                            }} />
                                                        <span style={{ fontSize: "8pt" }}
                                                            dangerouslySetInnerHTML={{
                                                                __html: `
                            
                                                ${item.SampleName ? `<br>(${item.SampleName}` : ""}
                                                ${item.SampleName && item.MethodName ? "," : ""}
                                                ${item.MethodName ? item.MethodName : ""}
                                                ${(item.SampleName || item.MethodName) ? ")" : ""}
                                                ${item.IsRejected === "Y" ? `<br/>* Result Invalidated <br/>${item.Description}` : ""}
                                                ${item.Iswithheld === "Y" ? `<br/>* Result hold <br/>${item.Description}` : ""}
                                              `,
                                                            }}
                                                        />
                                                    </td>
                                                    <td style={{ padding: "1pt 2pt", textAlign: "left", border: "none",verticalAlign: "top" }}>
                                                        <span
                                                            dangerouslySetInnerHTML={{
                                                                __html: item.isabnormal === "A" || item.isabnormal === "L" || item.isabnormal === "P"
                                                                    ? `<b><u>${item.patternid === 2 || (item.patternid === 1 && item.Result.trim().includes(",")) ? item.Result.trim().replace(",", " (") + ")" : item.Result}${item.RetestRecheck ? ` ${item.RetestRecheck}` : ""}</u></b>`
                                                                    : `${item.patternid === 2 || (item.patternid === 1 && item.Result.trim().includes(",")) ? item.Result.trim().replace(",", " (") + ")" : item.Result}${item.RetestRecheck ? ` ${item.RetestRecheck}` : ""}`,
                                                            }}
                                                        />
                                                    </td>
                                                    <td style={{ padding: "1pt 2pt", border: "none",verticalAlign: "top" }}>
                                                        <span
                                                            dangerouslySetInnerHTML={{
                                                                __html: item.Units && item.Units.trim() !== "" ? item.Units : (item?.InvestigationID != null && item?.InvestigationID != "" ? "" : "")
                                                            }}
                                                        />
                                                    </td>
                                                    <td style={{ padding: "1pt 2pt", border: "none",verticalAlign: "top" }}>
                                                        <span
                                                            dangerouslySetInnerHTML={{
                                                                __html: item.ReferenceRange && item.ReferenceRange.trim() !== "" ? item.ReferenceRange : (item.InvestigationID && item.InvestigationID !== "" ? "" : "")
                                                            }}
                                                        />
                                                    </td>
                                                </tr>}
                                            {item.MedicalRemarks?.trim() === "" ? null : <tr>
                                                {/* Medical Remarks Cell */}
                                                <td colSpan={5} style={{ paddingLeft: "30px", paddingRight: "2pt", fontSize: "9pt" }}>
                                                    Medical Remarks: {item.MedicalRemarks}
                                                </td>

                                                {/* Empty Cells */}
                                                <td style={{ display: "none" }}></td>
                                                <td style={{ display: "none" }}></td>
                                                <td style={{ display: "none" }}></td>
                                                <td style={{ display: "none" }}></td>
                                                <td style={{ display: "none" }}></td>
                                                <td style={{ display: "none" }}></td>
                                                <td style={{ display: "none" }}></td>
                                            </tr>}
                                            {(!item?.Notes || item?.Notes?.trim() == '') ? null :
                                                <TabluarInterpretationMultiColumnCommon td colSpan={5} object={convertInterpretationTo(interpretationList.filter(t => t?.invId == item.InvestigationID))} />
                                            }
                                            {(!item?.subgroupinterpretation || item?.subgroupinterpretation?.trim() === '') ? null :
                                                <TabluarInterpretationMultiColumnCommon td colSpan={5} object={convertInterpretationTo(interpretationList.filter(t => t?.grpId == item.grpid))} />
                                            }
                                        </React.Fragment>)}
                                </tbody>
                            </table>
                        </PageWithoutTable >)}
                </React.Fragment>)}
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
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            let [data, ...imageSourceResponses] = await Promise.all([getInvestigationValuesReportCommonNabl(pVisitId, orgId, templateId, accession()), , ...imageSourcePromises])
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.grpid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.grpid, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 92), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat()
            let departments = data && data.length > 0 ?
                data.map(item => item?.DeptName).filter((value, index, self) => value !== undefined && self.indexOf(value) === index)
                : [];
            let image = handleImage(stationary, orgs)

            return {

                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
            };
        }
    } catch (e) {
        return {
            props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
        };
    }
}