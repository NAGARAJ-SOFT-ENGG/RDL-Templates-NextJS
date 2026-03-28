



// template No   : 2	

import { BreastPanelPage } from "@/components/mhl/BreastPanelPage";
import TabularColumnByCodeNew from "@/components/mhl/sub-templates/tabular-column-by-code-new";
import TabularColumnByCode from "@/components/mhl/sub-templates/tabular-column-by-code-new";
import Tr from "@/components/mhl/table-row";
import TrPanel from "@/components/mhl/table-row-panel";
import { getBreastPanelDatset1 } from "@/services/breast-pannel";
import { getCbcReportElectro } from "@/services/cbc-service";
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getTabularInterpretationCode } from "@/services/tabular-interpretation-by-code";
import { convertInterpretation, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
// template No   : 75
// template name : BreastPanelERNPR

export default function Template75({ pVisitId, orgId, requiredData, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, I0020_2_2, I0020,stationary }) {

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
        <BreastPanelPage templateId={75} data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary} >
            <TrPanel colSpan={4}> <p className="text-center fw-bolder w-100 d-flex justify-content-center py-2" style={{ fontFamily: "Arial", fontSize: "13pt", lineHeight: "1" }}>IMMUNOHISTOCHEMISTRY PANEL <br />(PREDICTIVE & PROGNOSTIC MARKER ASSESSMENT) </p></TrPanel>
            <TrPanel colSpan={4}>
                <div className="border border-dark">
                    <table style={{ width: '5.43192in', borderCollapse: 'collapse' }}>
                        <tbody>
                            {data && data.length > 0 && data.filter(item => item.CodeName === "I0020_1").map((item, index) =>
                                <React.Fragment key={index}>
                                    {item?.NAME?.includes("<B>") ?
                                        <tr style={{ height: '0.23577in' }}>
                                            <td style={{ width: '0.24447in' }}>
                                                {item.IsNabl == 1 && <img
                                                    src={item.Paths}
                                                    alt="Icon"
                                                    style={{ width: '0.24447in', height: '0.23214in', objectFit: 'contain' }}
                                                />}
                                            </td>
                                            <td colSpan="3" style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '11pt' }}>
                                                Case Summary
                                            </td>
                                        </tr>
                                        :
                                        <tr style={{ height: '0.23577in' }}>
                                            <td style={{ width: '0.24447in' }}>
                                                {item.IsNabl == 1 && <img
                                                    src={item.Paths}
                                                    alt="Icon"
                                                    style={{ width: '0.24447in', height: '0.23214in', objectFit: 'contain' }}
                                                />}
                                            </td>
                                            <td style={{ width: '1.62792in', fontWeight: 'bold', fontSize: '10pt' }}>
                                                {item.NAME.includes('<font')
                                                    ? item.NAME.split('- (')[0]
                                                    : <div dangerouslySetInnerHTML={{ __html: `${item.NAME.split('- (')[0]}` }} />}
                                            </td>
                                            {item.Result && (
                                                <>
                                                    <td style={{ width: '0.03125in', textAlign: 'center', fontSize: '11pt' }}>:</td>
                                                    <td style={{ width: '3.72828in', fontWeight: 'bold', fontSize: '11pt' }}>
                                                        {item.IsAbnormal === 'A' || item.IsAbnormal === 'L' || item.IsAbnormal === 'P'
                                                            ? item.RetestRecheck
                                                                ? <div dangerouslySetInnerHTML={{ __html: `<b><u>${item.Result} ${item.RetestRecheck}</u></b>` }} />
                                                                : <div dangerouslySetInnerHTML={{ __html: `<b><u>${item.Result}</u></b>` }} />
                                                            : item.RetestRecheck
                                                                ? `${item.Result} ${item.RetestRecheck}`
                                                                : item.Result}
                                                    </td>
                                                </>
                                            )}
                                        </tr>}
                                </React.Fragment>
                            )}
                        </tbody>
                    </table>
                </div>
            </TrPanel>
            <TrPanel colSpan={4}>
                <table style={{ width: '5.42205in', borderCollapse: 'collapse' }}>
                    <tbody>
                        {data && data.length > 0 && data.filter(item => item.CodeName === "I0020")?.map((item, index) =>
                            <React.Fragment key={index}>
                                {
                                    item.CodeName === 'I0020' &&
                                    (!item.NAME.includes('<font') || item.InvestigationID !== '8876') && (
                                        <tr style={{ height: '0.23941in' }}>
                                            {/* Image Cell */}
                                            <td style={{ width: '0.24447in' }}>
                                                {item.IsNabl == 1 && <img
                                                    src={item.Paths}
                                                    alt="Icon"
                                                    style={{ width: '0.24447in', height: '0.23214in', objectFit: 'contain' }}
                                                />}
                                            </td>

                                            {/* Name Cell */}
                                            <td style={{ width: '1.5101in', padding: '2pt', fontSize: '11pt' }}>
                                                {item.NAME.includes('<font')
                                                    ? item.NAME.split('- (')[0]
                                                    : <b>{item?.NAME?.split('- (')[0]}</b>}
                                            </td>

                                            {/* Colon Cell */}
                                            <td style={{ width: '0.04785in', textAlign: 'center', fontSize: '11pt' }}>:</td>

                                            {/* Result Cell */}
                                            <td style={{ width: '3.71963in', padding: '2pt', fontSize: '11pt' }}>
                                                {item.IsAbnormal == 'A' || item.IsAbnormal == 'L' || item.IsAbnormal == 'P'
                                                    ? item.RetestRecheck
                                                        ? <b><u>${item.Result} ${item.RetestRecheck}</u></b>
                                                        : <b><u>${item.Result}</u></b>
                                                    : item.RetestRecheck
                                                        ? `${item.Result} ${item.RetestRecheck}`
                                                        : item.Result}
                                            </td>
                                        </tr>
                                    )
                                }
                            </React.Fragment>
                        )}
                    </tbody>
                </table>
                {/* {data && data.length > 0 && data.filter(item => item.CodeName === "I0020")?.map((item, index) =>
                    <React.Fragment key={index}>
                        {item?.NAME?.includes("<B>") ?
                            <div dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                            :
                            <div className="d-flex ps-2  justify-content-between">
                                <div className={`col-4 fw-bold ps-2`} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                <div className={`col ps-2`}>{formatResult(item?.IsAbnormal, item?.RetestRecheck, item?.Result)}</div>
                            </div>
                        }
                    </React.Fragment>

                )} */}
            </TrPanel>
            <TrPanel colSpan={4} >
                {data && data.length > 0 && data.filter(item => item.CodeName === "I0020_2_1" || item.CodeName === "I0020_2_2")?.map((item, index) =>
                    <React.Fragment key={index}>
                        {item?.NAME?.includes("<B>") &&
                            <>{item?.NAME == "<B><I><U>RESULT</U></I></B>" && <div
                                style={{

                                    paddingLeft: "2pt",
                                    paddingRight: "2pt",
                                    paddingTop: "2pt",
                                    paddingBottom: "2pt",
                                    borderStyle: "none"
                                }}
                            >
                                <p style={{ fontWeight: "bold", margin: 0 }} className="ps-4">
                                    RESULT:
                                </p>


                            </div>
                            }</>

                        }
                    </React.Fragment>
                )}
            </TrPanel>
            <TrPanel colSpan={4}>
                <div className="d-flex gap-1 mb-3">
                    <table style={{ width: '2.62659in', borderCollapse: 'collapse' }}>
                        <tbody>
                            {data.map((item, index) => (
                                <>
                                    {/* First Row - Visible if CodeName is "I0020_2_1" and Name is "Estrogen Receptor" */}
                                    {item.CodeName === "I0020_2_1" && item.NAME === "<B><I><U>Estrogen Receptor</U></I></B>" && (
                                        <tr key={`row1-${index}`}>
                                            <td style={{ width: '0.24447in', padding: '0', border: 'none' }}>
                                                {item.IsNabl == 1 && <img
                                                    src={item.Paths}
                                                    alt=""
                                                    style={{ height: '0.23214in', width: '0.24447in', objectFit: 'scale-down' }}
                                                />}
                                            </td>
                                            <td colSpan="2" style={{ padding: '2pt', fontWeight: 'bold', border: 'none' }}>
                                                Estrogen Receptor (ER)
                                            </td>
                                        </tr>
                                    )}

                                    {/* Second Row - Visible if CodeName is "I0020_2_1" and Name is NOT "RESULT" or "Estrogen Receptor" */}
                                    {item.CodeName === "I0020_2_1" &&
                                        item.NAME !== "<B><I><U>RESULT</U></I></B>" &&
                                        item.NAME !== "<B><I><U>Estrogen Receptor</U></I></B>" && (
                                            <tr key={`row2-${index}`}>
                                                <td style={{ width: '0.24447in', padding: '0', border: 'none' }}>
                                                    {item.IsNabl == 1 && <img
                                                        src={item.Paths}
                                                        alt=""
                                                        style={{ height: '0.23214in', width: '0.24447in', objectFit: 'scale-down' }}
                                                    />}
                                                </td>

                                                {/* Conditional rendering based on item.Name */}
                                                <td style={{ width: '1.43017in', border: '1pt solid black', padding: '2pt' }}>
                                                    <div
                                                        dangerouslySetInnerHTML={{
                                                            __html:
                                                                item.NAME.indexOf('&lt;font') >= 0
                                                                    ? item.NAME.split('- (')[0]
                                                                    : `<b><FONT SIZE=2>${item.NAME.split('- (')[0]}</FONT></b>`,
                                                        }}
                                                    />
                                                </td>

                                                {/* Conditional rendering based on item.IsAbnormal */}
                                                <td style={{ width: '0.95195in', border: '1pt solid black', padding: '2pt' }}>
                                                    <div
                                                        dangerouslySetInnerHTML={{
                                                            __html:
                                                                (item.IsAbnormal === 'A' || item.IsAbnormal === 'L' || item.IsAbnormal === 'P')
                                                                    ? `<b><u>${item.Result} ${item.RetestRecheck || ''}</u></b>`
                                                                    : `${item.Result} ${item.RetestRecheck || ''}`,
                                                        }}
                                                    />
                                                </td>
                                            </tr>
                                        )}
                                </>
                            ))}
                        </tbody>
                    </table>
                    <table style={{ width: '2.62659in', borderCollapse: 'collapse' }}>
                        <tbody>
                            {data && data.length > 0 && data.filter(item => item.CodeName === "I0020_2_2")?.map((item, index) => (
                                <>
                                    {/* First Row - Visible if CodeName is "I0020_2_2" and Name matches Progesterone Receptor */}
                                    {item.CodeName === "I0020_2_2" &&
                                        (item.NAME === "<B><I><U>Progesterone Receptor</U></I></B>" ||
                                            item.NAME === "<B><I><U>Progestron Receptor</U></I></B>") && (
                                            <tr key={`row1-${index}`}>
                                                <td style={{ width: '0.24447in', padding: '0', border: 'none' }}>
                                                    {item.IsNabl == 1 && <img
                                                        src={item.Paths}
                                                        alt="External"
                                                        style={{ height: '0.23214in', width: '0.24447in', objectFit: 'scale-down' }}
                                                    />}
                                                </td>
                                                <td colSpan="2" style={{ padding: '2pt', fontWeight: 'bold', border: 'none' }}>
                                                    Progesterone Receptor (PgR)
                                                </td>
                                            </tr>
                                        )}

                                    {/* Second Row - Visible if CodeName is "I0020_2_2" and Name doesn't match Progesterone Receptor */}
                                    {item.CodeName === "I0020_2_2" &&
                                        item.NAME !== "<B><I><U>Progesterone Receptor</U></I></B>" &&
                                        item.NAME !== "<B><I><U>Progestron Receptor</U></I></B>" && (
                                            <tr key={`row2-${index}`}>
                                                <td style={{ width: '0.24447in', padding: '0', border: 'none' }}>
                                                    {item.IsNabl == 1 && <img
                                                        src={item.Paths}
                                                        alt="External"
                                                        style={{ height: '0.23214in', width: '0.24447in', objectFit: 'scale-down' }}
                                                    />}
                                                </td>

                                                {/* Render Name with conditional HTML formatting */}
                                                <td style={{ width: '1.43017in', border: '1pt solid black', padding: '2pt' }}>
                                                    <div
                                                        dangerouslySetInnerHTML={{
                                                            __html:
                                                                item.NAME.indexOf('&lt;font') >= 0
                                                                    ? item.NAME.split('- (')[0]
                                                                    : `<b><FONT SIZE=2>${item.NAME.split('- (')[0]}</FONT></b>`,
                                                        }}
                                                    />
                                                </td>

                                                {/* Render Result with conditional bold and underline based on IsAbnormal */}
                                                <td style={{ width: '0.95195in', border: '1pt solid black', padding: '2pt' }}>
                                                    <div
                                                        dangerouslySetInnerHTML={{
                                                            __html:
                                                                (item.IsAbnormal === 'A' || item.IsAbnormal === 'L' || item.IsAbnormal === 'P')
                                                                    ? `<b><u>${item.Result} ${item.RetestRecheck || ''}</u></b>`
                                                                    : `${item.Result} ${item.RetestRecheck || ''}`,
                                                        }}
                                                    />
                                                </td>
                                            </tr>
                                        )}
                                </>
                            ))}
                        </tbody>
                    </table>
                </div>
            </TrPanel>

            {I0020_2_2 && <TabularColumnByCodeNew colSpan={4} object={I0020_2_2} />}
            {I0020 &&  <TabularColumnByCodeNew colSpan={4} object={I0020} />}


        </BreastPanelPage >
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
            const [I0020_2_2Res, I0020Res] = await Promise.all([getTabularInterpretationCode(pVisitId, orgId, "I0020_2_2", "GRP"), getTabularInterpretationCode(pVisitId, orgId, "I0020", "GRP")])
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs,] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId)]);
            let image = handleImage(stationary, orgs)
            let I0020_2_2 = convertInterpretation(I0020_2_2Res)
            let I0020 = convertInterpretation(I0020Res)





            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", I0020_2_2, I0020, stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], draftStatus: [], orgs: [], nablData: [], image: '', I0020_2_2: [], I0020: [], stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], draftStatus: [], orgs: [], nablData: [], image: '', I0020_2_2: [], I0020: [], stationary: false },
        };
    }
}
