import { Page } from "@/components/mhl/page"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import { getinvestigationvaluesreportHLA } from "@/services/template2251-services";
import React from "react"
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new"


const TEMPLATE_ID = 2251;

export default function Template2251({ accessionData }) {
    return (
        <>

            {accessionData && accessionData.length > 0 && accessionData.map((accessionDataItem, accessionDataIndex) =>
                <Page key={accessionDataIndex} templateId={TEMPLATE_ID} data={accessionDataItem.patientDetails.length > 0 ? accessionDataItem.patientDetails[0] : []} barcode={accessionDataItem.barcode} image={""} orgs={accessionDataItem.orgs} pVisitId={accessionDataItem.pVisitId} inv={accessionDataItem.imageSource} bgImage={accessionDataItem.image} imageData={accessionDataItem.orgs} draftStatus={accessionDataItem.draftStatus} nablData={accessionDataItem.nablData} noHeader stationary={accessionDataItem.stationary}>

                    <>
                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            index == 0 &&
                            <tr key={index}>
                                <td colSpan={4}>
                                    <table>
                                        <thead>
                                            <th style={{ width: '0.26102in' }}></th>
                                            <th style={{ width: '2.73679in' }}></th>
                                            <th style={{ width: '0.0769in' }}></th>
                                            <th style={{ width: '4.10321in' }}></th>
                                            <th style={{ width: '0.03125in' }}></th>
                                        </thead>
                                        <tbody>
                                            <>
                                                <tr style={{ height: '0.26389in' }} >

                                                    <td colSpan={4} style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '6pt', paddingBottom: '2pt', border: 'none', textAlign: 'center', }} >
                                                        <span
                                                            style={{
                                                                fontFamily: 'Times New Roman',
                                                                fontSize: '12pt',
                                                                fontWeight: 'bold',

                                                            }}
                                                            dangerouslySetInnerHTML={{
                                                                __html:
                                                                    item?.OutputGroupingCode === 'HLAF13'
                                                                        ? 'TRANSPLANTATION IMMUNOLOGY'
                                                                        : 'TRANSPLANT IMMUNOLOGY & IMMUNOGENETICS DEPARTMENT',
                                                            }}

                                                        />
                                                    </td>
                                                </tr>
                                                <tr style={{ height: '0.03125in' }}>
                                                    {/* <td style={{ border: 'none' }}>
                                                        <img
                                                            src={item?.Paths}
                                                            alt=""
                                                            style={{ objectFit: 'scale-down', zIndex: 4 }}
                                                            hidden={true}
                                                        />
                                                    </td> */}

                                                    <td colSpan={4} style={{ border: 'none', paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', textAlign: 'center' }}>
                                                        <span
                                                            style={{
                                                                fontFamily: 'Times New Roman',
                                                                fontSize: '12pt',
                                                                fontWeight: 'bold',
                                                            }}
                                                            dangerouslySetInnerHTML={{
                                                                __html:
                                                                        item?.OutputGroupingCode === 'HLAF9'
                                                                            ? `<br/><br/>${item?.NAME}`
                                                                            : item?.NAME,
                                                            }}
                                                        />

                                                    </td>

                                                    {/* <td style={{ border: 'none', paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt' }}>
                                                    <span
                                                        style={{ fontFamily: 'Times New Roman', fontSize: '12pt', fontWeight: 'normal', textAlign: 'center' }}
                                                        dangerouslySetInnerHTML={{ __html: accessionDataItem.data[0]?.Paths }}
                                                    />
                                                </td> */}
                                                </tr>
                                                <tr style={{ height: '0.03125in' }}>
                                                    <td colSpan={4} style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '3pt', textAlign: 'center' }}>
                                                        <span style={{ fontFamily: 'Times New Roman', fontWeight: 'bold', color: '#000000' }}>
                                                            {(item?.OutputGroupingCode == "HLAF13") && (item?.MethodName != "")
                                                                ? `(${item?.MethodName})`
                                                                : (item?.OutputGroupingCode == "HLAF9")
                                                                    ? ""
                                                                    : (item?.MethodName == null) || (item?.MethodName == "")
                                                                        ? ""
                                                                        : `METHOD    : ${item?.MethodName?.toUpperCase()}`}
                                                            <br />
                                                        </span>
                                                    </td>
                                                </tr>
                                            </>
                                        </tbody>
                                    </table>
                                </td>
                            </tr>
                        )}
                        {/* table */}
                       

                        <tr style={{ height: '0.33125in' }}></tr>
                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            (item?.GroupName === ""  && (!item?.InvestigationID || item?.InvestigationID <= 0 || item?.Result =="") ? null : (item?.OutputInvestigationCode.trim() == 'HLA_UP')  && 
  



                            <tr key={index}>
                                <td colSpan={4}>
                                    <table>
                                        <thead>
                                            <th style={{ width: '0.31189in' }}></th>
                                            <th style={{ width: '1.59072in' }}></th>
                                            <th style={{ width: '0.12021in' }}></th>
                                            <th style={{ width: '2.40921in' }}></th>
                                        </thead>
                                        <tbody>
                                                <tr>
                                                    <td style={{ border: 'none' }}></td>
                                                    <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                                        <span
                                                            style={{ fontFamily: 'Courier New', fontSize: '10pt' }}
                                                            dangerouslySetInnerHTML={{ __html: item?.NAME }}
                                                        />
                                                    </td>
                                                    <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'left' }}>
                                                        <span
                                                            style={{ fontFamily: 'Courier New', fontSize: '10pt' }}
                                                            dangerouslySetInnerHTML={{
                                                                __html: (item?.NAME == null || item?.NAME == '' ? '' : ':'),
                                                            }}
                                                        />
                                                    </td>
                                                    <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'left' }}>
                                                        <span
                                                            style={{ fontFamily: 'Courier New', fontSize: '10pt' }}
                                                            dangerouslySetInnerHTML={{
                                                                __html: (
                                                                    item?.IsAbnormal == 'A' || item?.IsAbnormal == 'L' || item?.IsAbnormal == 'P'
                                                                        ? (item?.RetestRecheck == null || item?.RetestRecheck == '')
                                                                            ? (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                                ? `<b><u>${item?.Result?.trim()?.replace(',', ' (')})</u></b>`
                                                                                : `<b><u>${item?.Result}</u></b>`
                                                                            : (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                                ? `<b><u>${item?.Result?.trim()?.replace(',', ' (')}) ${item?.RetestRecheck}</u></b>`
                                                                                : `<b><u>${item?.Result} ${item?.RetestRecheck}</u></b>`
                                                                        : (item?.RetestRecheck == null || item?.RetestRecheck == '')
                                                                            ? (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                                ? item?.Result?.trim()?.replace(',', ' (') + ')'
                                                                                : item?.Result
                                                                            : (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                                ? `${item?.Result?.trim()?.replace(',', ' (')}) ${item?.RetestRecheck}`
                                                                                : `${item?.Result} ${item?.RetestRecheck}`
                                                                ),
                                                            }}
                                                        />
                                                    </td>
                                                </tr>
                                        </tbody>
                                    </table>
                                </td>
                            </tr>
                            ))}


                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            item.ImageSource != null && 
                            (!item?.InvestigationID || item?.InvestigationID <= 0 || item?.Result =="") ? null : (item?.OutputInvestigationCode.trim() == 'HLA_RESULT') &&
                            <tr key={index}>
                                <td colSpan={4}>
                                    <table>
                                        <thead>
                                            <th style={{ width: '0.31189in' }}></th>
                                            <th style={{ width: '1.59072in' }}></th>
                                            <th style={{ width: '0.12021in' }}></th>
                                            <th style={{ width: '2.40921in' }}></th>
                                        </thead>
                                        <tbody>
                                            <tr style={{ height: '0.03125in' }}>
                                                <td style={{ border: 'none' }}>

                                                </td>
                                                <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                                    <span
                                                        style={{ fontFamily: 'Courier New', fontSize: '12pt', fontWeight: 'bold', whiteSpace: 'nowrap' }}
                                                        dangerouslySetInnerHTML={{ __html: item?.NAME }}
                                                    />
                                                </td>
                                                <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'left' }}>
                                                    <span
                                                        style={{ fontFamily: 'Courier New', fontSize: '12pt' }}
                                                        dangerouslySetInnerHTML={{
                                                            __html: (item?.NAME == null || item?.NAME == '' ? '' : ':'),
                                                        }}
                                                    />
                                                </td>
                                                <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'left' }}>
                                                    <span
                                                        style={{ fontFamily: 'Courier New', fontSize: '12pt', fontWeight: 'bold' }}
                                                        dangerouslySetInnerHTML={{
                                                            __html: (
                                                                item?.IsAbnormal == 'A' || item?.IsAbnormal == 'L' || item?.IsAbnormal == 'P'
                                                                    ? (item?.RetestRecheck == null || item?.RetestRecheck == '')
                                                                        ? (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                            ? `<b><u>${item?.Result?.trim()?.replace(',', ' (')})</u></b>`
                                                                            : `<b><u>${item?.Result}</u></b>`
                                                                        : (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                            ? `<b><u>${item?.Result?.trim()?.replace(',', ' (')}) ${item?.RetestRecheck}</u></b>`
                                                                            : `<b><u>${item?.Result} ${item?.RetestRecheck}</u></b>`
                                                                    : (item?.RetestRecheck == null || item?.RetestRecheck == '')
                                                                        ? (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                            ? item?.Result?.trim()?.replace(',', ' (') + ')'
                                                                            : item?.Result
                                                                        : (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                            ? `${item?.Result?.trim()?.replace(',', ' (')}) ${item?.RetestRecheck}`
                                                                            : `${item?.Result} ${item?.RetestRecheck}`
                                                            ),
                                                        }}
                                                    />
                                                </td>
                                            </tr>

                                        </tbody>
                                    </table>
                                </td>
                            </tr>
                        )}

                        <tr style={{ height: '0.73125in' }}></tr>

                        {/* image */}
                        {/* {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            <React.Fragment key={index}>
                                {(item.ImageSource == null || item.ImageSource == undefined) ? null :
                                    <tr>
                                        <td colSpan={4}>
                                            <table className="w-100">
                                                <thead>
                                                    <tr>
                                                        <th style={{ width: '100%' }}></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr >
                                                        <td style={{ padding: '0', border: 'none' }}>
                                                            {item?.ImageSource &&
                                                                <img
                                                                    src={`data:image/jpeg;base64,${item.ImageSource}`}
                                                                    alt="Image10"
                                                                    style={{ width: 'auto', height: 'auto', objectFit: 'cover' }}
                                                                />}
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </td>
                                    </tr>
                                }


                            </React.Fragment>
                        )} */}
                        {
                            accessionDataItem.data && accessionDataItem.data.length > 0 &&
                            accessionDataItem.data.map((item, index) =>
                                item.OutputInvestigationCode == "HLA_DONOR" &&
                                <React.Fragment key={index}>
                                    {(item.ImageSource == null || item.ImageSource == undefined) ? null :
                                        <tr>
                                            <td colSpan={4} style={{ paddingLeft: '2rem' }}>
                                                <table className="w-100">
                                                    <thead>
                                                        <tr>
                                                            <th style={{ width: '100%' }}></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>
                                                            <td style={{ padding: '0', border: 'none' }}>
                                                                {item?.ImageSource &&
                                                                    <img
                                                                        src={`data:image/jpeg;base64,${item.ImageSource}`}
                                                                        alt="Image10"
                                                                        onLoad={(e) => {
                                                                            const { naturalWidth } = e.target;
                                                                            if (naturalWidth > 700) {
                                                                                e.target.style.width = '700px';
                                                                                e.target.style.height = 'auto';
                                                                            } else {
                                                                                e.target.style.width = 'auto';
                                                                                e.target.style.height = 'auto';
                                                                            }
                                                                            e.target.style.objectFit = 'cover';
                                                                        }}
                                                                        style={{ maxWidth: '100%', height: 'auto' }}
                                                                    />}
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </td>
                                        </tr>
                                    }
                                </React.Fragment>
                            )
                        }
                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            <React.Fragment key={index}>
                                <tr>
                                    <td colSpan={4}>
                                        <table>
                                            {(!item?.InvestigationID || item?.InvestigationID <= 0) ? null : ((item?.OutputInvestigationCode.trim() == 'HLA_REMARK') &&

                                                <tr>
                                                    <td colSpan={4} style={{ paddingLeft: '26px' }}>
                                                        <table style={{ width: "100%" }}>
                                                            <thead>
                                                                <th style={{ width: '0.33593in' }}></th>
                                                                <th style={{ width: '0.88276in' }}></th>
                                                                <th style={{ width: '0.12021in' }}></th>
                                                                <th style={{ width: '4.62776in' }}></th>
                                                            </thead>
                                                            <tbody>
                                                                <>

                                                                    {(!item?.InvestigationID || item?.InvestigationID <= 0) ? null : ((item?.OutputInvestigationCode.trim() == 'HLA_REMARK') &&
                                                                        <tr style={{ height: '0.25625in' }}>
                                                                            <td style={{ marginLeft: '25px' }}>
                                                                                <span style={{ border: 'none', zIndex: 4, width: '50px', height: '50px' }}>{item?.IsNabl == 1 && <img src={item?.Paths} alt="Image28" style={{ border: 'none', zIndex: 4, width: '30px' }} />}</span>
                                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '10pt', padding: '2pt', textAlign: 'center' }} dangerouslySetInnerHTML={{ __html: item?.NAME }} />
                                                                            </td>
                                                                            <td style={{}}>
                                                                                <span
                                                                                    style={{ fontFamily: 'Courier New', fontSize: '10pt', padding: '2pt', textAlign: 'end' }}
                                                                                    dangerouslySetInnerHTML={{
                                                                                        __html: item?.NAME ? ":" : "",
                                                                                    }}
                                                                                />
                                                                            </td>
                                                                            <td >
                                                                                <span
                                                                                    style={{ fontFamily: 'Times New Roman', fontSize: '10pt', padding: '2pt', whiteSpace: 'nowrap' }}
                                                                                    dangerouslySetInnerHTML={{
                                                                                        __html: item?.IsAbnormal == "A" || item?.IsAbnormal == "L" || item?.IsAbnormal == "P"
                                                                                            ? (item?.RetestRecheck == null || item?.RetestRecheck == "")
                                                                                                ? `<b><u>${(item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes(",") ? item?.Result?.trim().replace(",", " (") + ")" : item?.Result}</u></b>`
                                                                                                : `<b><u>${(item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes(",") ? item?.Result?.trim().replace(",", " (") + ")" : item?.Result} ${item?.RetestRecheck}</u></b>`
                                                                                            : (item?.RetestRecheck == null || item?.RetestRecheck == "")
                                                                                                ? (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes(",")
                                                                                                    ? item?.Result?.trim().replace(",", " (") + ")"
                                                                                                    : item?.Result
                                                                                                : (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes(",")
                                                                                                    ? item?.Result?.trim().replace(",", " (") + ") " + item?.RetestRecheck
                                                                                                    : item?.Result + " " + item?.RetestRecheck,
                                                                                    }}
                                                                                />
                                                                            </td>
                                                                        </tr>
                                                                    )}
                                                                </>
                                                            </tbody>
                                                        </table>
                                                    </td>
                                                </tr>

                                            )}
                                        </table>
                                    </td>
                                </tr>

                                <tr>
                                    <td colSpan={4}  >
                                        <table >
                                            {(!item?.InvestigationID || item?.InvestigationID <= 0) ? null : ((item?.OutputInvestigationCode == 'HLA_REMARK')) &&
                                                <tr >
                                                    <td colSpan={4}>
                                                        <div style={{ marginTop: '20px' }}>
                                                            <TabluarInterpretationMultiColumnNew object={convertInterpretationTo(accessionDataItem.interpretationList.filter(t => t?.invId == item.InvestigationID))}
                                                                colSpan={4}
                                                                style={{ paddingLeft: '26px', paddingTop: '20px' }}
                                                            />
                                                        </div>
                                                    </td>
                                                </tr>}
                                        </table>
                                    </td>
                                </tr>
                            </React.Fragment>
                        )}
                    </>
                </Page>
            )}
        </>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        let stationaryValue = stationary !== undefined && stationary != null ? stationary : false
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate = []
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        let accessionData = []
        if (accession().length > 0) {
            const accessionValues = accession().split(",");
            for (let i = 0; i < accessionValues.length; i++) {
                const [data, ...imageSourceResponses] = await Promise.all([getinvestigationvaluesreportHLA(pVisitId, orgId, templateId, accessionValues[i]), ...imageSourcePromises])
                let accessionNumbers = accession()
                const interpretation = data.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
                const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
                let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
                const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accessionValues[i]), getCommonTemplateForORGS(pVisitId, orgId, 4), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
                let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
                let departments = data && data.length > 0 && data.map(item => item.DeptID).filter((value, index, self) => {
                    return self.indexOf(value) == index;
                })
                let image = stationaryValue == "true" && orgs && orgs.length > 0 ? orgs[0]?.WithStationary : orgs[0]?.WithOutStationary
                image = stationaryValue == "false" ? "" : image
                accessionData.push({ reportTemplate, pVisitId, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary:stationaryValue })

            }
            return {
                props: { accessionData },
            };
        } else {
            return {
                props: { accessionData: [] },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { accessionData: [] },
        };
    }
}
