




import { BreastPanelPage } from "@/components/mhl/BreastPanelPage"
import { Nabl } from "@/components/mhl/Nabl"
import TabularColumnByCodeNew from "@/components/mhl/sub-templates/tabular-column-by-code-new"
import Tr from "@/components/mhl/table-row"
import TrPanel from "@/components/mhl/table-row-panel"
import { getBreastPanelDatset1 } from "@/services/breast-pannel"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { getTabularInterpretationCode } from "@/services/tabular-interpretation-by-code"
import { convertInterpretation, handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"
// template No   : 76
// template name : BreastPanelCerB2

export default function Template76({ pVisitId, orgId, requiredData, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, I0086_2_1, I0086, stationary }) {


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
    const isNabl = data && data.length > 0 && data[0]["isNabl"] === 1 ? "true" : "false"

    return (
        <>
        <BreastPanelPage templateId={74} data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary}>
            <TrPanel colSpan={4}> <p className="text-center fw-bolder w-100 d-flex justify-content-center py-2" style={{ fontFamily: "Arial", fontSize: "13pt", lineHeight: "1" }}>IMMUNOHISTOCHEMISTRY PANEL <br />(PREDICTIVE & PROGNOSTIC MARKER ASSESSMENT) </p></TrPanel>

            <TrPanel colSpan={4}>
                <div className="border border-dark mx-2">
                    {data && data.length > 0 && data.filter(item => item.CodeName == "I0086_1").map((item, index) =>
                        <React.Fragment key={index}>
                            {(item?.CodeName == "I0086_1" && item?.NAME == "<B><I><U>CASE SUMMARY</U></I></B>") ?
                                <div className="text-center fw-bold fs-11pt py-2 text-decoration-underline" style={{ fontFamily: "Arial" }} dangerouslySetInnerHTML={{ __html: `Case Summary` }} />
                                :
                                <div className="d-flex fs-11pt  fw-bold py-1  justify-content-between">
                                    <div className="" style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                                    <div className={`col-4 ps-2`} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                    <div >:</div>
                                    <div className={`col ps-1`}>{formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                                </div>}
                        </React.Fragment>
                    )}
                </div>
            </TrPanel>

            <TrPanel colSpan={4}>
                <div className="py-1" style={{ fontFamily: "Arial" }}>
                    {data && data.length > 0 && data.filter(item => item.CodeName == "I0086")?.map((item, index) =>
                        <React.Fragment key={index}>
                            {item?.NAME?.includes("<B>") ?
                                <div dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                :
                                <div className="d-flex ps-2 fs-10pt justify-content-between">
                                    <div className=""  style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                                    <div className={`col-4 fw-bold ps-2`} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                    <div >:</div>
                                    <div className={`col ps-1`} dangerouslySetInnerHTML={{ __html:`${formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}`}} />
                                </div>
                            }
                        </React.Fragment>

                    )}
                </div>
            </TrPanel>

            <TrPanel colSpan={4}><p className="m-0 fw-bold text-decoration-underline pb-2 ">Result :</p></TrPanel>
            <TrPanel colSpan={4}>
                <div className="d-flex gap-5 justify-content-center pb-3">
                    <div className="w-50">
                        {data && data.length > 0 && data.filter(item => item.CodeName == "I0086_2_1")?.map((item, index) =>
                            <React.Fragment key={index}>
                                {item?.NAME?.includes("<B>") &&
                                    <>{item?.NAME !== "<B><I><U>RESULT</U></I></B>" && <div className="border border-dark fw-bold h-100 text-nowrap d-flex justify-content-center align-items-center fs-10pt" dangerouslySetInnerHTML={{ __html: `C-erbB-2/ Her 2 neu` }} />}</>

                                }
                            </React.Fragment>
                        )}
                    </div>
                    <div className="w-100">
                        {data && data.length > 0 && data.filter(item => item.CodeName == "I0086_2_1")?.map((item, index) =>
                            <React.Fragment key={index}>
                                {!item?.NAME?.includes("<B>") &&
                                    <div className="d-flex border-dark justify-content-between w-100 fs-10pt">
                                        <div className={`col-4 border border-dark `} dangerouslySetInnerHTML={{
                                            __html: item?.NAME?.split("- (")[0]?.indexOf("<font") >= 0
                                                ? item?.NAME?.split("- (")[0]
                                                : `<b><font size="2">${item?.NAME?.split("- (")[0]}</font></b>`
                                        }} />
                                        <div className={`col  border border-dark ps-2`}>{formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                                    </div>}
                            </React.Fragment>
                        )}
                    </div>
                </div>
            </TrPanel>
            {I0086_2_1 && 
                <TabularColumnByCodeNew object={I0086_2_1} colSpan={4} />
            }
            </BreastPanelPage>

            <BreastPanelPage templateId={74} data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary}>

            {I0086 &&  <TabularColumnByCodeNew object={I0086} colSpan={4} />}
        </BreastPanelPage>
        </>
    )
}


export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes ,templateId} = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ]);
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [data, ...imageSourceResponses] = await Promise.all([getBreastPanelDatset1(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            let accessionNumbers = accession();
            const [I0086_2_1_res, I0086res] = await Promise.all([getTabularInterpretationCode(pVisitId, orgId, "I0086_2_1", "GRP"), getTabularInterpretationCode(pVisitId, orgId, "I0086", "GRP")])
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat();
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), ...interpretation]);
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let image = handleImage(stationary, orgs)

            let I0086_2_1 = convertInterpretation(I0086_2_1_res)
            let I0086 = convertInterpretation(I0086res)

            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", I0086_2_1, I0086, stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', I0086_2_1: [], I0086: [], stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', I0086_2_1: [], I0086: [], stationary: false },
        };
    }
}
