import { Page } from "@/components/mhl/page";
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getCtCoverPageInvestigationValuesReportForGenetics } from "@/services/ct-cover-page";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";


// template No   : 2	
// template name : CTCoverPage
export default function Template2({ reportTemplate, pVisitId, orgId, requiredData, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) {

    return (
        <Page noHeader templateId={2} data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary} >
            {data && data.length > 0 && data?.map((item, index) =>
                <React.Fragment key={index}>
                    {false &&
                        <tr style={{ height: "0.29167in" }}>
                            <td style={{ padding: "2pt", border: "none" }}>
                                <div style={{ textAlign: "left" }}>
                                    {/* First Paragraph */}
                                    <p style={{ fontSize: "9pt" }} dangerouslySetInnerHTML={{
                                        __html:
                                            ((item.MethodName == null || item.MethodName === "") ? "" : "<br>") +
                                            " " +
                                            ((item.MethodName == null || item.MethodName === "") ? "" : "/") +
                                            " " +
                                            ((item.MethodName == null || item.MethodName === "")
                                                ? (item.SampleName == null || item.SampleName === "" ? "" : "")
                                                : item.MethodName) +
                                            ((item.IsRejected === "Y")
                                                ? "<br/>* Result Invalidated <br/>" + item.Description
                                                : "")
                                    }} />
                                </div>
                            </td>
                            <td colSpan="3" style={{ padding: "2pt", border: "none" }}>
                                <div>
                                    {/* Second Paragraph */}
                                    <p style={{ fontSize: "9pt" }} dangerouslySetInnerHTML={{
                                        __html:
                                            ((item.IsAbnormal === "A" || item.IsAbnormal === "L" || item.IsAbnormal === "P")
                                                ? "<b>" + item.Result.trim() + "</b>"
                                                : item.Result.trim())
                                    }} />
                                </div>
                            </td>
                        </tr>}

                    {/*  */}
                    <tr style={{ height: "0.45487in" }}>
                        <td style={{ padding: "2pt", border: "none" }}>
                            <div>
                                {/* Name */}
                                <p
                                    style={{ fontSize: "9pt" }}
                                    dangerouslySetInnerHTML={{
                                        __html: item?.NAME?.split("- (")[0].includes("<font")
                                            ? item?.NAME?.split("- (")[0]
                                            : `<b><font size='2'>${item?.NAME?.split("- (")[0]}</font></b>`,
                                    }}
                                />
                                <p
                                    style={{ fontSize: "9pt" }}
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            item?.MethodName == null || item?.MethodName === ""
                                                ? ""
                                                : "<br>",
                                    }}
                                />
                                <p style={{ fontSize: "9pt" }}> </p>
                                <p
                                    style={{ fontSize: "9pt" }}
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            item?.MethodName == null || item?.MethodName === "" ? "" : "/",
                                    }}
                                />
                                <p style={{ fontSize: "9pt" }}> </p>
                                <p
                                    style={{ fontSize: "9pt" }}
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            item?.MethodName == null || item?.MethodName === ""
                                                ? item?.SampleName == null || item?.SampleName === ""
                                                    ? ""
                                                    : ""
                                                : item?.MethodName,
                                    }}
                                />
                                <p
                                    style={{ fontStyle: "italic", fontSize: "9pt" }}
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            item.IsRejected === "Y"
                                                ? `<br/>* Result Invalidated <br/>${item?.Description}`
                                                : "",
                                    }}
                                />
                            </div>
                        </td>

                        <td colSpan={item?.NAME?.includes("REMARK") ? 4 : 1} style={{ padding: "2pt", border: "none" }}>
                            <div>
                                {/* Result1 */}
                                <p
                                    style={{ fontSize: "9pt" }}
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            item.IsAbnormal === "A" ||
                                                item.IsAbnormal === "L" ||
                                                item.IsAbnormal === "P"
                                                ? `<b><u>${item?.Result}</u></b>`
                                                : item?.Result,
                                    }}
                                />
                            </div>
                        </td>

                        <td style={{ padding: "2pt", border: "none" }}>
                            <div>
                                {/* Textbox3 */}
                                <p
                                    style={{ fontSize: "9pt", fontFamily: "Trebuchet MS" }}
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            item?.ReferenceRange.trim() === "" &&
                                                item?.InvestigationID !== ""
                                                ? ""
                                                : item.ReferenceRange,
                                    }}
                                />
                            </div>
                        </td>

                        <td style={{ padding: "2pt", border: "none" }}>
                            <div>
                                {/* ReferenceRange */}
                                <p
                                    style={{ fontSize: "9pt", fontFamily: "Trebuchet MS" }}
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            item.Units.trim() === "" && item.InvestigationID !== ""
                                                ? ""
                                                : item.Units,
                                    }}
                                />
                                <p
                                    style={{
                                        fontStyle: "italic",
                                        fontSize: "9pt",
                                        fontFamily: "Trebuchet MS",
                                    }}
                                >
                                    {" "}
                                </p>
                            </div>
                        </td>
                    </tr>

                    {(!item.MedicalRemarks || item.MedicalRemarks.trim() == "") ? null :
                        <tr >
                            <td colSpan={4} style={{ padding: "2pt", border: "none" }}>
                                <div>
                                    {/* Textbox111 */}
                                    <p
                                        style={{ fontSize: "9pt" }}
                                        dangerouslySetInnerHTML={{
                                            __html: `Medical Remarks: ${item?.MedicalRemarks}`,
                                        }}
                                    />
                                </div>
                            </td>

                        </tr>}
                    {index < data.length && !(item.InstrumentName == null || item.InstrumentName.trim() === "") ?
                        <tr>
                            <td colSpan={4} style={{ padding: "2pt", border: "none", borderWidth: "0.5pt" }}>
                                <div>
                                    {/* Textbox64 */}
                                    <p style={{ fontSize: "9pt" }}>
                                        {/* Display the test information */}
                                        * Test done on {item?.InstrumentName}
                                    </p>
                                </div>
                            </td>

                        </tr> : null}

                    <tr >
                        <td colSpan={4} style={{ padding: "2pt", border: "none", borderWidth: "0.5pt" }}>
                            <div>
                                {/* Textbox17 */}
                                <p style={{ fontSize: "9pt", lineHeight: "2pt" }} dangerouslySetInnerHTML={{ __html: " " + item.Notes }} />
                            </div>
                        </td>

                    </tr>
                </React.Fragment>
            )}

            {/* hided in rdl */}


            {/* <tr>
                <td colSpan={4}>
                    {data && data.length > 0 &&
                        <tr style={{ height: "0.45139in" }}>
                            <td style={{ padding: "2pt", border: "none", fontFamily: "Tahoma" }}>
                                <div style={{ fontSize: "9pt" }} dangerouslySetInnerHTML={{ __html: data[0].AuthorizerQualification }} />
                            </td>
                            <td style={{ padding: "2pt", border: "none" }}>
                                <div style={{ fontSize: "9pt", fontFamily: "Tahoma" }} dangerouslySetInnerHTML={{ __html: data[0].AuthorizerName }} />
                            </td>
                            <td style={{ padding: "2pt", border: "none" }}>
                                <div style={{ fontSize: "9pt", fontFamily: "Tahoma" }} dangerouslySetInnerHTML={{ __html: data[0].AuthorizedBy }} />
                            </td>
                        </tr>}
                </td>
            </tr> */}
            {/* 
            <tr>
                <td colSpan={4}>
                    {data && data.length > 0 &&
                        <tr >
                            <td style={{ padding: "2pt", border: "none" }} colSpan={1}>
                                <div style={{ fontSize: "9pt" }} dangerouslySetInnerHTML={{ __html: data[data.length - 1]?.ApproverQualification || "" }} />
                            </td>
                            <td style={{ padding: "2pt", border: "none" }}>
                                <div style={{ fontFamily: "Tahoma" }} dangerouslySetInnerHTML={{ __html: data[data.length - 1]?.ApproverName || "" }} />
                            </td>
                            <td style={{ padding: "2pt", border: "none" }}>
                                <div style={{ fontFamily: "Tahoma" }} dangerouslySetInnerHTML={{ __html: data[0].ApprovedBy || "" }} />
                            </td>
                        </tr>}
                </td>
            </tr> */}

            {data && data.length > 0 && data.map((item, index) =>
                item.Notes.trim() == "" ? null :
                    <tr className="tr" key={index}>
                        <td colSpan={4}>
                            <div className="d-flex gap-2">
                                <div className="" style={{ width: "25px", height: "25px" }} />
                                <TabluarInterpretationMultiColumnNew colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.invId == item.InvestigationID))} />
                            </div>
                        </td>
                    </tr>)}

            {data && data.length > 0 && data.map((item, index) =>
                item.SubGroupInterpretation.trim() == "" ? null :
                    <tr className="tr" key={index}>
                        <td colSpan={4}>
                            <div className="d-flex gap-2">
                                <div className="" style={{ width: "25px", height: "25px" }} />
                                <TabluarInterpretationMultiColumnNew colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.grpId == item.GrpID))} />
                            </div>
                        </td>
                    </tr>)}

        </Page>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes,templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ]);
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            let [data, ...imageSourceResponses] = await Promise.all([getCtCoverPageInvestigationValuesReportForGenetics(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            let accessionNumbers = accession();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), ...interpretation]);
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let image = handleImage(stationary, orgs)
           
            let grouped = data.reduce((acc, item) => {
                const key = `${item.ParentPageNumber}-${item.ChildPageNumber}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            data = Object.values(grouped).flat().sort((a, b) => {
                if (a.ParentPageNumber === b.ParentPageNumber) {
                    return a.ChildPageNumber - b.ChildPageNumber;
                }
            })


            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', stationary: false },
        };
    }
}
