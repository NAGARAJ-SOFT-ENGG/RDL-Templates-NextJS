import { BreastPanelPage } from "@/components/mhl/BreastPanelPage";
import { Nabl } from "@/components/mhl/Nabl";
import TabularColumnByCodeNew from "@/components/mhl/sub-templates/tabular-column-by-code-new";
import Tr from "@/components/mhl/table-row";
import TrPanel from "@/components/mhl/table-row-panel";
import { getBreastPanelDatset1 } from "@/services/breast-pannel";
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getTabularInterpretationCode } from "@/services/tabular-interpretation-by-code";
import { convertInterpretation, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";

// template No   : 66	
// template name : BreastPanel
export default function Template66({ pVisitId, orgId, requiredData, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, I0021_2_2, I0021_2_3, I0021, stationary }) {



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

    return (
        <>
        <BreastPanelPage templateId={66} data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary} >
            <TrPanel colSpan={4}> <p className="text-center fw-bolder w-100 d-flex justify-content-center py-2" style={{ fontFamily: "Arial", fontSize: "13pt", lineHeight: "1" }}>IMMUNOHISTOCHEMISTRY PANEL <br />(PREDICTIVE & PROGNOSTIC MARKER ASSESSMENT) </p></TrPanel>


            <TrPanel colSpan={4}>
                <div className="border border-dark p-1 d-flex flex-column gap-1" style={{ fontSize: "11pt" }}>
                    {data && data.length > 0 && data.filter(item => item.CodeName == "I0021_1").map((item, index) =>

                        <React.Fragment key={index}>
                            {((item.CodeName === "I0103_1" || item.CodeName === "I0021_1" || item.CodeName === "I0022_1") && item?.NAME == "<B><I><U>CASE SUMMARY</U></I></B>") ?
                                <>
                                    {item.IsNabl == 1 &&
                                        <div><Nabl item={item} /></div>}
                                    <div className="text-center fw-bold py-2 text-decoration-underline" style={{ fontFamily: "Arial" }} dangerouslySetInnerHTML={{ __html: `Case Summary` }} /></>
                                :
                                <div className="d-flex py-1  justify-content-between" style={{ fontSize: "11pt" }}>
                                    <div className="col-1" style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                                    <div className="col-4  " dangerouslySetInnerHTML={{
                                        __html: item.NAME.split("- (")[0].indexOf("<font") >= 0
                                            ? item.NAME.split("- (")[0]
                                            : `<B><FONT SIZE=2>${item.NAME.split("- (")[0]}</FONT></B>`
                                    }} />
                                    <div>:</div>
                                    <div className={`col ps-1  fw-bold `} > {formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                                </div>}
                        </React.Fragment>
                    )}
                </div>
            </TrPanel>

            <TrPanel colSpan={4}>
                {data && data.length > 0 && data.filter(item => item.CodeName === "I0103" || item.CodeName === "I0021" || item.CodeName === "I0022")?.map((item, index) =>
                    <React.Fragment key={index}>
                        {item?.NAME?.includes("<B>") ?
                            <div style={{ fontFamily: "Arial", fontSize: "11pt" }} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                            :
                            <div className="d-flex justify-content-between w-100 fs-10pt" style={{ fontFamily: "Arial", fontSize: "11pt" }}>
                                <div className="col-1" style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                                <div className="border-dark col-4" dangerouslySetInnerHTML={{
                                    __html: item.NAME.split("- (")[0].indexOf("<font") >= 0
                                        ? item.NAME.split("- (")[0]
                                        : `<B><FONT SIZE=2>${item.NAME.split("- (")[0]}</FONT></B>`
                                }} />
                                <div className={`col ps-2`}>{formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                            </div>
                        }
                    </React.Fragment>
                )}
            </TrPanel>

            {data && data.length > 0 && <TrPanel colSpan={4}><p className="tr m-0 fw-bold text-decoration-underline py-1" style={{ fontFamily: "Arial", fontSize: "10pt" }}>RESULTS :</p></TrPanel>}

            <TrPanel colSpan={4}>
                {data && data.length > 0 && data.filter(item => (item.CodeName == "I0022_2" && item.NAME != "<B><I><U>C-erbB-2/ Her 2 neu</U></I></B>"))?.map((item, index) =>
                    <React.Fragment key={index}>
                        <div className="d-flex border-dark justify-content-between">
                            <div className="col-1" style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                            <div className="col-4 fw-bold border border-dark ps-2" dangerouslySetInnerHTML={{
                                __html: item.NAME.split("- (")[0].indexOf("<font") >= 0
                                    ? item.NAME.split("- (")[0]
                                    : `<B><FONT SIZE=2>${item.NAME.split("- (")[0]}</FONT></B>`
                            }} />
                            <div className={`col  border border-dark ps-2`}>{formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                        </div>
                    </React.Fragment>
                )}
            </TrPanel>

            <TrPanel colSpan={4}>
                {data && data.length > 0 && data.map((item, index) =>
                    <React.Fragment key={index}>
                        {/* First Row - Visible if CodeName is "I0020_2_1" and Name is "Estrogen Receptor" */}
                        {item.NAME == "<B><I><U>Estrogen Receptor</U></I></B>" && (
                            <div className="d-flex" key={index}>
                                <div className="col-1" style={{ width: "0.24447in" }}>
                                    <Nabl item={item} />
                                </div>
                                <div class="col fw-bold">
                                    Estrogen Receptor (ER)
                                </div>
                            </div>

                        )}
                    </React.Fragment>
                )}
            </TrPanel>
            <TrPanel colSpan={4}>
                {data && data.length > 0 && data.filter(item => (
                    (item.CodeName == "I0103_2_1" ||
                        item.CodeName == "I0021_2_1" ||
                        item.CodeName == "I0022_2_1") &&
                    (item.NAME !== "<B><I><U>RESULT</U></I></B>" &&
                        item.NAME !== "<B><I><U>Estrogen Receptor</U></I></B>")))?.map((item, index) =>
                            <React.Fragment key={index}>


                                <>
                                    <div className="d-flex" key={index}>
                                        <div className="col-1" style={{ width: "0.24447in" }}>
                                        </div>


                                        <div className="col d-flex border-dark justify-content-between">
                                            {item.IsNabl == 1 && <div className="col-1" style={{ width: "0.24447in" }}><Nabl item={item} /></div>}
                                            <div className={`col-4 border fw-bold border-dark ps-2`} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                            <div className={`col border border-dark ps-2`}>{formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                                        </div>
                                    </div>
                                </>
                            </React.Fragment>
                        )}
            </TrPanel>

            <TrPanel colSpan={4}>
                {data && data.length > 0 && data.map((item, index) =>
                    <React.Fragment key={index}>
                        {/* First Row - Visible if CodeName is "I0020_2_1" and Name is "Estrogen Receptor" */}
                        {item.NAME == "<B><I><U>Progesterone Receptor</U></I></B>" && (
                            <div className="d-flex pt-2" key={index}>

                                <div className="col-1" style={{ width: "0.24447in" }}>

                                    <Nabl item={item} />
                                </div>
                                <div class="col fw-bold">
                                    Progesterone Receptor (ER)
                                </div>
                            </div>
                        )}
                    </React.Fragment>
                )}
            </TrPanel>
            <TrPanel colSpan={4}>
                {data && data.length > 0 && data.filter(item => (
                    (
                        item.CodeName == "I0021_2_2" ||
                        item.CodeName == "I0022_2_2") &&
                    (item.NAME !== "<B><I><U>RESULT</U></I></B>" &&
                        item.NAME !== "<B><I><U>Progesterone Receptor</U></I></B>")))?.map((item, index) =>
                            <React.Fragment key={index}>


                                <> <div className="d-flex" key={index}>
                                    <div className="col-1" style={{ width: "0.24447in" }}>
                                    </div>


                                    <div className="col d-flex border-dark justify-content-between">
                                        {item.IsNabl == 1 && <div className="col-1" style={{ width: "0.24447in" }}><Nabl item={item} /></div>}
                                        <div className={`col-4 border fw-bold border-dark ps-2`} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                        <div className={`col border border-dark ps-2`}>{formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                                    </div>
                                </div>
                                </>
                            </React.Fragment>
                        )}
            </TrPanel>

            {/* //item?.investigationID !== "8876" &&  */}
            <tr>
                <td>
                    <p style={{ paddingTop: '19px' }}></p>
                </td>
            </tr>
            {I0021_2_2 &&
                <TabularColumnByCodeNew object={I0021_2_2} colSpan={4} />}
            {data && data.length > 0 && <TrPanel colSpan={4}><div className=" tr d-flex flex-column gap-2 pt-2" style={{ fontSize: "12px" }}>
                <div className="d-flex gap-2">
                    <div className="border border-dark col-6 d-flex justify-content-center align-items-center">
                        <p className="m-0 fw-bold ">C-erbB-2/ Her 2 neu</p>
                    </div>
                    <div className="col">
                        {data && data.length > 0 && data.filter(item => item.CodeName === "I0021_2_3" || item.CodeName === "I0022_2_3")?.map((item, index) =>
                            <React.Fragment key={index}>
                                {!item?.NAME?.includes("<B>") &&
                                    <>
                                        <div className="d-flex border-dark justify-content-between">
                                            <div className={`col-6 fw-bold  border border-dark ps-2`} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                            <div className={`col-6  border border-dark ps-2`}>{formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                                        </div>
                                    </>}
                            </React.Fragment>
                        )}
                    </div>
                </div>
            </div>
            </TrPanel>}
            {I0021_2_3 &&
                <TabularColumnByCodeNew object={I0021_2_3} colSpan={4} />}
            </BreastPanelPage>

            {I0021 &&
                <BreastPanelPage templateId={66} data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary} >

                    <TabularColumnByCodeNew object={I0021} colSpan={4} />
                </BreastPanelPage>
            }

            </>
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
            const [data, ...imageSourceResponses] = await Promise.all([getBreastPanelDatset1(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);


            let accessionNumbers = accession();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), getPendingListPendingItems(pVisitId, orgId)]);
            let image = handleImage(stationary, orgs)
            const [I0021_2_2res, I0021_2_3res, I0021res] = await Promise.all([getTabularInterpretationCode(pVisitId, orgId, "I0021_2_2", "GRP"), getTabularInterpretationCode(pVisitId, orgId, "I0021_2_3", "GRP"), getTabularInterpretationCode(pVisitId, orgId, "I0021", "GRP")])
            let I0021_2_2 = convertInterpretation(I0021_2_2res)
            let I0021_2_3 = convertInterpretation(I0021_2_3res)
            let I0021 = convertInterpretation(I0021res)

            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", I0021_2_2, I0021_2_3, I0021, stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: '', I0021_2_2: [], I0021_2_3: [], I0021: [], stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: '', I0021_2_2: [], I0021_2_3: [], I0021: [], stationary: false },
        };
    }
}