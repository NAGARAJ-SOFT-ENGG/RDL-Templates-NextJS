





import { BreastPanelPage } from "@/components/mhl/BreastPanelPage";
import { Nabl } from "@/components/mhl/Nabl";
import TabularColumnByCodeNew from "@/components/mhl/sub-templates/tabular-column-by-code-new";
import Tr from "@/components/mhl/table-row";
import TrPanel from "@/components/mhl/table-row-panel";
import { getBreastPanelDatset1 } from "@/services/breast-pannel";
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getTabularInterpretationCode } from "@/services/tabular-interpretation-by-code";
import { convertInterpretation, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";

// template No   : 73
// template name : BreastPanelER
export default function Template73({ pVisitId, orgId, requiredData, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, I0103_2_1, I0103, stationary }) {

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
        <BreastPanelPage templateId={73} data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary}>
            <TrPanel colSpan={4}> <p className="text-center fw-bolder w-100 d-flex justify-content-center py-2" style={{ fontFamily: "Arial", fontSize: "13pt", lineHeight: "1" }}>IMMUNOHISTOCHEMISTRY PANEL <br />(PREDICTIVE & PROGNOSTIC MARKER ASSESSMENT) </p></TrPanel>
            <TrPanel colSpan={4}>
                <div className="border border-dark">
                    {data && data.length > 0 && data.filter(item => item.CodeName === "I0103_1").map((item, index) =>
                        <React.Fragment key={index}>
                            {(item?.CodeName == "I0103_1" && item?.NAME == "<B><I><U>CASE SUMMARY</U></I></B>") ?
                                <div className="text-center fw-bold py-2 text-decoration-underline" style={{ fontFamily: "Arial", fontSize: "11pt" }} dangerouslySetInnerHTML={{ __html: `Case Summary` }} />
                                :
                                <div className="d-flex fw-bold py-1  justify-content-between" style={{ fontSize: "11pt" }}>
                                    <div className="" style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                                    <div className={`col-4 ps-2`} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                    <div className={`col ps-2`}>: {formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                                </div>}
                        </React.Fragment>
                    )}
                </div>
            </TrPanel>
            <TrPanel colSpan={4}>
                {data && data.length > 0 && data.filter(item => item.CodeName === "I0103")?.map((item, index) =>
                    <React.Fragment key={index}>
                        {item?.NAME?.includes("<B>") ?
                            <div dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                            :
                            <div className="d-flex justify-content-between">
                                <div className="" style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                                <div className={`col-4 fw-bold ps-2`} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                <div className={`col ps-2`} dangerouslySetInnerHTML={{ __html: formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result) }} />
                            </div>
                        }
                    </React.Fragment>

                )}
            </TrPanel>
            {/* <div className="d-flex gap-5 justify-content-center">
                  <div className="w-50">
                      {data && data.length > 0 && data.filter(item => item.CodeName === "I0103_2_1")?.map((item, index) =>
                          <Tr key={index}>
                              {item?.NAME?.includes("<B>") &&
                              <>{item?.NAME !== "<B><I><U>RESULT</U></I></B>" && <div className="border border-dark h-100 text-nowrap d-flex justify-content-center align-items-center" dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />}</>

                              }
                          </Tr>
                      )}
                  </div>
                  <div className="w-100">
                      {data && data.length > 0 && data.filter(item => item.CodeName === "I0103_2_1")?.map((item, index) =>
                          <Tr key={index}>
                              {!item?.NAME?.includes("<B>") &&
                                  <div className="d-flex border-dark justify-content-between w-100">
                                      <div className={`col-4 fw-bold border border-dark ps-2`} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                      <div className={`col  border border-dark ps-2`}>{formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                                  </div>}
                          </Tr>
                      )}
                  </div>
              
              </div> */}
            <TrPanel colSpan={4}>
                {data && data.length > 0 && <div
                    style={{
                        display: "flex",
                        paddingLeft: "2pt",
                        paddingRight: "2pt",
                        paddingTop: "2pt",
                        paddingBottom: "2pt",
                        borderStyle: "none"
                    }}
                >
                    <div className="" style={{ width: "0.24447in" }}></div>
                    <p style={{ fontWeight: "bold", margin: 0 }} className="ps-2 text-decoration-underline">
                        RESULT:
                    </p>


                </div>}
            </TrPanel>


            <TrPanel colSpan={4}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <tbody>
                        {data && data.length > 0 && data.filter(item => item.CodeName === "I0103_2_1")?.map((item, index) => (
                            <>
                                {/* First Row - Visible if CodeName is "I0020_2_1" and Name is "Estrogen Receptor" */}
                                {item.CodeName == "I0103_2_1" && item.NAME == "<B><I><U>Estrogen Receptor</U></I></B>" && (
                                    <tr key={`row1-${index}`}>
                                        {/* <td style={{ padding: '0', border: 'none' ,width: "0.24447in"}}>
                                            {item.IsNabl == 1 &&
                                                <Nabl item={item} />
                                            }
                                        </td> */}
                                        <td colSpan="2" style={{ padding: '2pt', fontWeight: 'bold', border: 'none' }}>
                                            <div className="d-flex ps-2">
                                                <div style={{ width: "0.24447in" }}>  <Nabl item={item} /></div>
                                                <p>Estrogen Receptor (ER)</p> </div>
                                        </td>
                                    </tr>
                                )}

                                {/* Second Row - Visible if CodeName is "I0020_2_1" and Name is NOT "RESULT" or "Estrogen Receptor" */}
                                {item.CodeName == "I0103_2_1" &&
                                    item.NAME !== "<B><I><U>RESULT</U></I></B>" &&
                                    item.NAME !== "<B><I><U>Estrogen Receptor</U></I></B>" && (
                                        <tr>
                                            <td colSpan={4}>
                                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                                    <thead>
                                                        <tr>
                                                            <td style={{ width: "0.24447in", }}></td>
                                                            <td style={{ width: "2.65516in" }}></td>
                                                            <td style={{ width: "2.51432in", }}></td>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr key={`row2-${index}`}>
                                                            <td style={{ padding: '0' }} className="border-0 border-none">
                                                                <div style={{ width: "30px" }} >
                                                                    <div style={{ width: "0.24447in" }}>  <Nabl item={item} /></div>

                                                                </div>
                                                            </td>
                                                            <td style={{ width: '1.43in', borderRight: 'none', padding: '2pt', border: '1px solid black', borderCollapse: 'collapse', borderBottom: index == data.filter(item => item.CodeName === "I0103_2_1").length - 1 ? '1px solid black' : 'none' }}>
                                                                <div
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: item.NAME.indexOf('&lt;font') >= 0
                                                                            ? item.NAME.split('- (')[0]
                                                                            : `<b><FONT SIZE=2>${item.NAME.split('- (')[0]}</FONT></b>`,
                                                                    }}
                                                                />
                                                            </td>
                                                            <td style={{ width: '0.95in', padding: '2pt', border: '1px solid black', borderCollapse: 'collapse', borderBottom: index == data.filter(item => item.CodeName === "I0103_2_1").length - 1 ? '' : 'none' }}>
                                                                <div
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: (item.IsAbnormal === 'A' || item.IsAbnormal === 'L' || item.IsAbnormal === 'P')
                                                                            ? `<b><u>${item.Result} ${item.RetestRecheck || ''}</u></b>`
                                                                            : `${item.Result} ${item.RetestRecheck || ''}`,
                                                                    }}
                                                                />
                                                            </td>
                                                        </tr>
                                                    </tbody>

                                                </table>
                                            </td>
                                        </tr>
                                    )}

                            </>
                        ))}
                    </tbody>
                </table>

            </TrPanel>
            {I0103_2_1 && <TabularColumnByCodeNew colSpan={4} object={I0103_2_1} />}
            {I0103 && <TabularColumnByCodeNew colSpan={4} object={I0103} />}


        </BreastPanelPage>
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
            const [I0103_2_1res, I0103res] = await Promise.all([getTabularInterpretationCode(pVisitId, orgId, "I0103_2_1", "GRP"), getTabularInterpretationCode(pVisitId, orgId, "I0103", "GRP")])
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat();
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), ...interpretation]);
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let image = handleImage(stationary, orgs)


            let I0103_2_1 = convertInterpretation(I0103_2_1res)
            let I0103 = convertInterpretation(I0103res)

            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", I0103_2_1, I0103, stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', I0103_2_1: [], I0103: [], stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', I0103_2_1: [], I0103: [], stationary: false },
        };
    }
}
