import { BreastPanelPage } from "@/components/mhl/BreastPanelPage";
import { Nabl } from "@/components/mhl/Nabl";
import TabularColumnByCodeNew from "@/components/mhl/sub-templates/tabular-column-by-code-new";
import TabularColumnByCode from "@/components/mhl/sub-templates/tabular-column-by-code-new";
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import TabluarInterpretationMultiColumnNewPanel from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new-panel";
import Tr from "@/components/mhl/table-row";
import TrPanel from "@/components/mhl/table-row-panel";
import TabluarInterpretationMultiColumnNewPanel64 from "@/components/mhl/tabular-interpretation-multicolumn-new-panel-64";
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getCytologyImagesForHistoPathology, getCytologyInvestigationValuesReport } from "@/services/cytology";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getTabularInterpretationCode } from "@/services/tabular-interpretation-by-code";
import { convertInterpretation, convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import Image from "next/image";
import React from "react";

// template No   : 64
// template name : Cytology
export default function Template64({ pVisitId, orgId, requiredData, imagesForHistoPathology, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, P0012_2, P0011_3, P0118_3, stationary }) {
    const formatResult = (isAbnormal, retestRecheck, result) => {
        const isAbnormalValues = ["A", "L", "P"];
        const isRetestRecheckEmpty = retestRecheck === null || retestRecheck === undefined || retestRecheck === "";

        if (isAbnormalValues.includes(isAbnormal)) {
            if (isRetestRecheckEmpty) {
                return `<b><u>${result}</u></b>`;
            } else {
                return `<b><u>${result} ${retestRecheck}</u></b>`;
            }
        } else {
            if (isRetestRecheckEmpty) {
                return result;
            } else {
                return `${result} ${retestRecheck}`;
            }
        }
    }
    function checkConditions(item) {
        const invalidCodeNames = ["P0011_1", "V5025_3_1", "V5024_3_1", "P0012_3", "P0118_1"];
        const isCodeNameInvalid = !invalidCodeNames.includes(item.CodeName);
        const isGrpIDNotNull = item.GrpID !== null && item.GrpID !== undefined;
        const isNameNotCaseSummary = item.Name !== "<B><I><U>CASE SUMMARY</U></I></B>";
        const isNameNotCaseScreenedBy = item.Name !== "Case Screened by";

        return !(isCodeNameInvalid && isGrpIDNotNull && isNameNotCaseSummary && isNameNotCaseScreenedBy);
    }

    
    return (
        <BreastPanelPage templateId={64} data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary} >
            {data && data.length > 0 && <TrPanel colSpan={4}>
                <div style={{
                    textAlign: 'center',
                }}>
                    <p style={{ fontSize: '13pt', fontWeight: 'bold', margin: 0 }}>
                        PAP SMEAR EXAMINATION
                    </p>
                </div>

            </TrPanel>}

            {/* <TrPanel colSpan={4}>
                {data && data.length > 0 && data.map((item, index) =>
                    item?.NAME?.includes("<B>") && item.CodeName === null &&
                    <div key={index} className="text-center w-100">
                        <div className={`fw-bold ps-2`} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                    </div>
                )}
            </TrPanel> */}
            <TrPanel colSpan={4}>
                <div className="border border-dark" >
                    {data && data.length > 0 && data.filter(item => item.CodeName === "P0011_1" || item.CodeName === "P0012_3" || item.CodeName === "V5025_3_1" || item.CodeName === "V5024_3_1" || item.CodeName === "P0118_1")?.map((item, index) =>
                        <React.Fragment key={index}>
                            {item?.NAME?.includes("<B><I><U>CASE SUMMARY</U></I></B>") ?
                                <>
                                    <div className="col-1" style={{ width: "0.24447in" }}>{item.IsNabl == 1 && <Nabl item={item} />}</div>
                                    <div className="text-center fw-bold py-2 text-decoration-underline" style={{ fontFamily: "Arial", fontSize: "11pt" }} dangerouslySetInnerHTML={{ __html: `Case Summary` }} /></>
                                :
                                <div className="d-flex py-1  justify-content-between" style={{ fontSize: "10pt" }}>
                                    <div className="col-1" style={{ width: "0.24447in" }}>{item.IsNabl == 1 && <Nabl item={item} />}</div>
                                    <div className={`col-4 ps-1`} dangerouslySetInnerHTML={{
                                        __html: item.NAME.split("- (")[0].indexOf("<font") >= 0
                                            ? item.NAME.split("- (")[0]
                                            : `<b><font size="2">${item.NAME.split("- (")[0]}</font></b>`
                                    }} />
                                    <div className={`col ps-1`}>: {formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                                </div>}
                        </React.Fragment>
                    )}
                </div>
            </TrPanel>


            {data && data.length > 0 && data?.filter(item => !checkConditions(item))?.map((item, index) =>
                <TrPanel colSpan={4} key={index}>
                    {<div className="d-flex justify-content-between" style={{ fontSize: "10pt" }}>
                        <div className="" style={{ width: "0.24447in" }}>{item.IsNabl == 1 && <Nabl item={item} />}</div>
                        <div className={`col-4  ps-1`} dangerouslySetInnerHTML={{
                            __html: item.NAME.split("- (")[0].indexOf("<font") >= 0
                                ? item.NAME.split("- (")[0]
                                : item.NAME.includes('<U>')?
                                `<font size="2" style="text-wrap:nowrap">${item.NAME.split("- (")[0]}</font>`:
                                `<b><font size="2">${item.NAME.split("- (")[0]}</font></b>`
                        }} />
                        <div className={`col ps-2`}>{formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                    </div>}
                </TrPanel>

            )}
            <TrPanel colSpan={4}>

                {imagesForHistoPathology && imagesForHistoPathology.length > 0 && imagesForHistoPathology.map((item, index) =>
                    <tr style={{ height: '2.14583in' }} key={index} >
                        <td colSpan={1} style={{ width: '1.51187in', fontSize: "10pt" }}>
                            <div style={{ paddingTop: '15pt', paddingBottom: '5pt', border: 'none' }}>
                                <strong>{item.Description + "  "}</strong>
                            </div>
                        </td>
                        <td colSpan={1}>
                            <div style={{ paddingTop: '15pt', border: 'none' }}>
                                <strong></strong> {/* EvaluationMode Constant implies empty value */}
                            </div>
                        </td>
                        <td style={{ width: '3.98163in' }} colSpan={1}>
                            <img
                                src={`data:image/jpeg;base64,${item.ImageSource}`}
                                alt=""
                                style={{ width: '3.98163in', paddingLeft: '5pt', paddingRight: '5pt', paddingTop: '15pt', paddingBottom: '5pt', border: 'none', height: 'auto' }}
                            />
                        </td>
                    </tr>)}

            </TrPanel>

            {data && data.length > 0 && data.filter(item => item.CodeName == "P0012_2").reduce((acc, current) => {
                if (!acc.some(item => item.CodeName === current.CodeName)) {
                    acc.push(current);
                }
                return acc;
            }, []).map((item, index) => <>{
                item?.RootGroupID == '1719' &&
                <TabularColumnByCodeNew key={index} colSpan={4} object={P0012_2} />

            }</>
            )}
            {data && data.length > 0 && data.filter(item => item.CodeName == "P0011_3").reduce((acc, current) => {
                if (!acc.some(item => item.CodeName === current.CodeName)) {
                    acc.push(current);
                }
                return acc;
            }, []).map((item, index) =>
                <>
                    {item?.RootGroupID == '1718' &&
                        <TabularColumnByCodeNew key={index} colSpan={4} object={P0011_3} />
                    }
                </>
            )}
            {data && data.length > 0 && data.filter(item => item.CodeName == "P0118_3").reduce((acc, current) => {
                if (!acc.some(item => item.CodeName === current.CodeName)) {
                    acc.push(current);
                }
                return acc;
            }, []).map((item, index) =>
                <>  {item?.RootGroupID == '1720' &&

                    <TabularColumnByCodeNew key={index} colSpan={4} object={P0118_3} />
                }
                </>
            )}
            {data && data.length > 0 && data.reduce((acc, current) => {
                if (!acc.some(item => item.RootGroupID == current.RootGroupID)) {
                    acc.push(current);
                }
                return acc;
            }, []).map((item, index) =>
                <TabluarInterpretationMultiColumnNewPanel64 key={index} colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.grpId == item.RootGroupID))} />
            )}
            <TrPanel colSpan={4}>
                <div className="tr" style={{ fontSize: "10pt" }}>
                    {data && data.length > 0 && data.map((item, index) =>
                        <React.Fragment key={index}>
                            {(!item.CodeName == "P0011" && item?.NAME?.includes("Case Screened by")) &&
                                <div className="d-flex  justify-content-between">
                                    <div className="" style={{ width: "0.24447in" }}>{item.IsNabl == 1 && <Nabl item={item} />}</div>
                                    <div className={`col-4 ps-1`} dangerouslySetInnerHTML={{
                                        __html: item.NAME.split("- (")[0].indexOf("<font") >= 0
                                            ? item.NAME.split("- (")[0]
                                            : `<b><font size="2">${item.NAME.split("- (")[0]}</font></b>`
                                    }} />
                                    <div className={`col ps-2`}>{formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                                </div>}
                        </React.Fragment>
                    )}
                </div>
            </TrPanel>
            <TrPanel colSpan={4}>
                <div className="tr" style={{ fontSize: "10pt" }}>
                    {data && data.length > 0 && data.map((item, index) =>
                        <React.Fragment key={index}>
                            {(!item.CodeName === "P0118" && item?.NAME?.includes("Case Screened by")) &&
                                <div className="d-flex justify-content-between">
                                    <div className="" style={{ width: "0.24447in" }}>{item.IsNabl == 1 && <Nabl item={item} />}</div>
                                    <div className={`col-4 ps-1`} dangerouslySetInnerHTML={{
                                        __html: item.NAME.split("- (")[0].indexOf("<font") >= 0
                                            ? item.NAME.split("- (")[0]
                                            : `<b><font size="2">${item.NAME.split("- (")[0]}</font></b>`
                                    }} />
                                    <div className={`col ps-2`}>{formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                                </div>}
                        </React.Fragment>
                    )}
                </div>
            </TrPanel>
            <TrPanel colSpan={4}>
                <div className="tr" style={{ fontSize: "10pt" }}>
                    {data && data.length > 0 && data.map((item, index) =>
                        <React.Fragment key={index}>
                            {(!item.CodeName === "P0012" && item?.NAME?.includes("Case Screened by")) &&
                                <div className="d-flex justify-content-between">
                                    <div className="" style={{ width: "0.24447in" }}>{item.IsNabl == 1 && <Nabl item={item} />}</div>
                                    <div className={`col-4 ps-1`} dangerouslySetInnerHTML={{
                                        __html: item.NAME.split("- (")[0].indexOf("<font") >= 0
                                            ? item.NAME.split("- (")[0]
                                            : `<b><font size="2">${item.NAME.split("- (")[0]}</font></b>`
                                    }} />
                                    <div className={`col ps-2`}>{formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                                </div>}
                        </React.Fragment>
                    )}
                </div>
            </TrPanel>

        </BreastPanelPage>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ]);
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            let [data, imagesForHistoPathology, ...imageSourceResponses] = await Promise.all([getCytologyInvestigationValuesReport(pVisitId, orgId, templateId, accession()), getCytologyImagesForHistoPathology(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            let accessionNumbers = accession();
            const [P0012_2Res, P0011_3Res, P0118_3Res] = await Promise.all([getTabularInterpretationCode(pVisitId, orgId, "P0012_2", "GRP"), getTabularInterpretationCode(pVisitId, orgId, "P0011_3", "GRP"), getTabularInterpretationCode(pVisitId, orgId, "P0118_3", "GRP")])
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.RootGroupID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.RootGroupID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), getPendingListPendingItems(pVisitId, orgId), ...interpretation]);
            let interpretationList = interpretationRes.flat()
            let image = handleImage(stationary, orgs)
            let P0012_2 = convertInterpretation(P0012_2Res)
            let P0011_3 = convertInterpretation(P0011_3Res)
            let P0118_3 = convertInterpretation(P0118_3Res)
            let grouped = data.reduce((acc, item) => {
                const key = `${item.ParentPageNumber}-${item.ChildPageNumber}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            data = Object.values(grouped).flat().sort((a, b) => {
                if (a.ParentPageNumber === b.ChildPageNumber) {
                    return a.ParentPageNumber - b.ChildPageNumber;
                }
            })
            return {
                props: { reportTemplate, pVisitId, orgId, imagesForHistoPathology, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", P0012_2, P0011_3, P0118_3, stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, orgId: null, imagesForHistoPathology: [], patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: '', P0012_2: [], P0011_3: [], P0118_3: [], stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, orgId: null, imagesForHistoPathology: [], patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: '', P0012_2: [], P0011_3: [], P0118_3: [], stationary: false },
        };
    }
}
