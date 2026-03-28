import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import ChromosomsSubReport from "@/components/mhl/sub-templates/chromosoms-sub-report";
import { chromosomsSubRreportC0246 } from "@/components/mhl/sub-templates/chromosomsSubRreportC0246"
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getImagesForChromosoms } from "@/services/template233-services";
import { getImagesForInterpretationGenetics } from "@/services/template233-services";
import { getTestedDeviceNameList } from "@/services/template233-services";
import { getInvestigationValuesReportGenetics } from "@/services/template233-services";
import { getRandDReportvalues } from "@/services/template233-services";
import { getInvValuesReportKaryotype } from "@/services/template233-services"
import { getMethodNameandSample } from "@/services/template83-services";
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import Image from "next/image";
import React from "react";


const Template233 = ({ invValuesReportKaryotype, pVisitId, testedDeviceName, imgsforInter, imgsForChromosoms, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) => {


    return (
        <> {data && data.length > 0 &&
            <Page templateId={233} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) => (
                    <tr key={index}>
                        <td colSpan={5}>
                            <div className="fw-bold d-flex justify-content-center align-items-center"
                                style={{ fontSize: "11pt", height: '100%' }}
                                dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                        </td>
                    </tr>
                ))}
                <tr>
                    <td colSpan={4}>
                        <table className="w-100">
                            <thead>
                                <tr>
                                    <td style={{ width: '2.75185in' }}></td>
                                    <td style={{ width: '4.42288in' }}></td>
                                    <td style={{ width: '0.0803in' }}></td>
                                    <td style={{ width: '0.12173in' }}></td>
                                </tr>
                            </thead>
                            <tbody>
                                {data && data.length > 0 && data.map((item, index) =>
                                    <>
                                        {(item.NAME.split("- (")[0].indexOf("<font") >= 0 || item.InvestigationID !== 8876 ? null : (
                                            <tr key={index}>
                                                <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none' }}>
                                                    <div style={{ fontSize: '9pt' }}>
                                                        <div dangerouslySetInnerHTML={{ __html: `${!item.MethodName ? "" : "<br>"}` }} />
                                                        {" "}
                                                        <div dangerouslySetInnerHTML={{ __html: `${!item.MethodName ? "" : "/"}` }} />
                                                        {" "}
                                                        <div dangerouslySetInnerHTML={{ __html: `${!item.MethodName && !item.SampleName ? "" : item.MethodName}` }} />
                                                        <div dangerouslySetInnerHTML={{ __html: `${item.IsRejected === "Y" ? "<br/>* Result Invalidated <br/>" + item.Description : ""}` }} />
                                                    </div>
                                                </td>
                                                <td colSpan={3} style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none' }}>
                                                    <div style={{ fontSize: '9pt' }}>
                                                        <div dangerouslySetInnerHTML={{ __html: `${(item.IsAbnormal === "A" || item.IsAbnormal === "L" || item.IsAbnormal === "P") ? "<b>" + item.Result.trim() + "</b>" : item.Result.trim()}` }} />
                                                    </div>


                                                </td>
                                                <td></td>
                                                <td></td>
                                            </tr>
                                        ))}
                                        <tr>
                                            <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none' }} className="py-1">
                                                <div style={{ fontSize: '9pt' }}>
                                                    <div dangerouslySetInnerHTML={{ __html: item.NAME.split("- (")[0].indexOf("<font") >= 0 ? item.NAME.split("- (")[0] : `<b><font size="2">${item.NAME.split("- (")[0]}</font></b>` }} />
                                                    <div dangerouslySetInnerHTML={{ __html: `${!item.MethodName ? "" : "<br>"}` }} />
                                                    <div dangerouslySetInnerHTML={{ __html: `${!item.MethodName ? "" : "/"}` }} />
                                                    <div dangerouslySetInnerHTML={{ __html: `${!item.MethodName && !item.SampleName ? "" : item.MethodName}` }} />
                                                    <div dangerouslySetInnerHTML={{ __html: `${item.IsRejected === "Y" ? "<br/>* Result Invalidated <br/>" + item.Description : ""}` }} />
                                                </div>
                                            </td>
                                            <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none' }}>
                                                <div style={{ fontSize: '9pt' }}>
                                                    <div dangerouslySetInnerHTML={{ __html: `${(item.IsAbnormal === "A" || item.IsAbnormal === "L" || item.IsAbnormal === "P") ? "<b><u>" + item.Result + "</u></b>" : item.Result}` }} />
                                                </div>
                                            </td>
                                            <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none' }}>
                                                <div style={{ fontSize: '9pt' }}>
                                                    <div dangerouslySetInnerHTML={{ __html: `${item.ReferenceRange && item.ReferenceRange.trim() ? item.ReferenceRange : item.InvestigationID ? "" : ""}` }} />
                                                </div>
                                            </td>
                                            <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none' }}>
                                                <div style={{ fontSize: '9pt' }}>
                                                    <div dangerouslySetInnerHTML={{ __html: `${item.Units && item.Units.trim() ? item.Units : item.InvestigationID ? "" : ""}` }} />
                                                    <span style={{ fontStyle: 'italic' }}> </span>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td colSpan={4} style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none' }}>
                                                <div style={{ fontSize: '9pt' }}>
                                                    <div dangerouslySetInnerHTML={{ __html: item.MedicalRemarks }} />
                                                </div>
                                            </td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                        </tr>
                                    </>)}
                            </tbody>
                        </table></td>
                </tr>

                {testedDeviceName && testedDeviceName.length > 0 && testedDeviceName.map((item, index) =>
                    <tr key={index}>
                        <td colSpan={4} style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none', borderWidth: '0.5pt' }}>
                            <div style={{ fontSize: '9pt' }}>
                                <span>
                                    {`* Test done on ${item.InstrumentName || ''}`}
                                </span>
                            </div>
                        </td>

                    </tr>)}

                {data && data.length > 0 && data.map((item, index) =>
                    <tr key={index}>
                        <td colSpan={4} style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                            <div style={{ fontSize: '9pt', }} dangerouslySetInnerHTML={{ __html: ` ${item.Notes || ''}` }} />
                        </td>

                    </tr>)}

                {imgsforInter && imgsforInter.length > 0 && imgsforInter.map((item, index) =>
                    item.Interpretation && item.Interpretation.trim() != "" &&
                    <tr key={index}>
                        <td colSpan={4} style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                            <div style={{ fontSize: '9pt', }} dangerouslySetInnerHTML={{ __html: ` ${item.Interpretation || ''}` }} />
                        </td>

                    </tr>
                )}

                {/* <tr style={{ height: '0.25in' }}>
                                <td colSpan={4} style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'center' }}>
                                    <div style={{ fontSize: '11pt', fontWeight: 'bold' }}>
                                    REPORT OF KARYOTYPE ANALYSIS
                                    </div>
                                </td>
                                </tr> */}

                {/* subrdl-1  */}

                {imgsForChromosoms && imgsForChromosoms.length > 0 && imgsForChromosoms.map((item, index) =>
                    <>
                        {(item.id % 2 === 1) ?
                            (<tr style={{ height: '4.125in' }} key={index}>
                                <td colSpan={4} style={{ border: 'none', paddingTop: '5pt' }}>
                                    <img
                                        src={`data:image/jpeg;base64,${item.ImageSource}`}
                                        alt="Image description"
                                        style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
                                    />
                                </td>

                            </tr>) : null}

                        {/* <tr style={{ height: '2.08911in' }}>
                                <td colSpan={2} style={{ border: 'none' }}>
                                {item.ResultType && item.ResultType.includes("^") 
                                    ? item.ResultType.replace("^", "").substring(0, item.ResultType.indexOf("^")) 
                                    : ""}
                                </td>
                                <td colSpan={2} style={{ border: 'none' }}>
                                {item.ResultValue && item.ResultValue.includes("^") 
                                    ? item.ResultValue.replace("^", "").substring(0, item.ResultValue.indexOf("^")) 
                                    : ""}
                                </td>
                                <td colSpan={2} style={{ border: 'none' }}>
                                {item.ResultType && item.ResultType.includes("^") 
                                    ? item.ResultType.slice(item.ResultType.indexOf("^") + 1).replace(/^\^/, "") 
                                    : ""}
                                </td>
                                <td colSpan={2} style={{ border: 'none' }}>
                                {item.ResultValue && item.ResultValue.includes("^")
                                    ? item.ResultValue.slice(item.ResultValue.indexOf("^") + 1).replace(/\^/g, "")
                                    : ""}
                                </td>
                                </tr> */}

                        <tr style={{ height: '2.08911in' }}>
                            <td colSpan={2} style={{ border: 'none' }}>
                                <div style={{ border: 'none', position: 'relative', height: '0.65625in', width: '4.04167in' }}>
                                    <div style={{ position: 'absolute', top: '0.02083in', left: '0', height: '0.25in', width: '1.61792in', padding: '2pt' }}>
                                        <span style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                            {item.ResultType1}
                                        </span>
                                    </div>
                                    <div style={{ position: 'absolute', top: '0.35417in', left: '0', height: '0.25in', width: '1.59292in', padding: '2pt' }}>
                                        <span style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                            {item.ResultType2}
                                        </span>
                                    </div>
                                    <div style={{ position: 'absolute', top: '0.02083in', left: '1.66458in', height: '0.25in', width: '2.37709in', padding: '2pt' }}>
                                        <span style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                            {": " + item.ResultValue1}
                                        </span>
                                    </div>
                                    <div style={{ position: 'absolute', top: '0.35417in', left: '1.63333in', height: '0.30208in', width: '2.40834in', padding: '2pt' }}>
                                        <span style={{ fontSize: '9pt', fontWeight: 'bold' }}>
                                            {": " + item.ResultValue2}
                                        </span>
                                    </div>
                                </div>
                            </td>
                            <td></td>
                            <td colSpan={2} style={{ border: 'solid', paddingTop: '5pt' }}>
                                <img
                                    src={`data:image/jpeg;base64,${item.ImageSource}`}
                                    alt="Image description"
                                    style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
                                />
                            </td>
                            <td></td>
                        </tr>
                    </>
                )}

                <br />
                {/* <tr style={{ height: '2.08911in' }}>
                                    <td colSpan={12} style={{ border: 'none' }}>
                                        <p>Note : Results are interpreted on the basis of all metaphases analyzed. This Karyotype is only a representation.</p>
                                    </td>
                                </tr> */}

                {/* <tr style={{ height: '0.25in' }}>
                                <td colSpan={4} style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'center' }}>
                                    <div style={{ fontSize: '14pt', fontWeight: 'bold' }}>
                                        Genome/Chromosome View
                                    </div>
                                </td>
                                </tr> */}

                {imgsForChromosoms && imgsForChromosoms.length > 0 && imgsForChromosoms.map((item, index) =>
                    <>
                        {(item.Description !== "Image_C0246_1") ?
                            (<tr style={{ height: '4.125in' }} key={index}>
                                <td colSpan={4} style={{ border: 'none', paddingTop: '5pt' }}>
                                    <img
                                        src={`data:image/jpeg;base64,${item.ImageSource}`}
                                        alt="Image description"
                                        style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
                                    />
                                </td>
                            </tr>) : null}

                        {(item.Description !== "Image_C0246_1") ?
                            (<tr style={{ height: '4.125in' }} key={index}>
                                <td colSpan={4} style={{ border: 'none', paddingTop: '5pt' }}>
                                    <div>{imgsForChromosoms.length > 0 ? imgsForChromosoms[0].FilePath : "No file path available"}</div>
                                </td>
                            </tr>) : null}

                        {(item.Description === "Image_C0246_1") ?
                            (<tr style={{ height: '4.125in' }} key={index}>
                                <td colSpan={4} style={{ border: 'none', paddingTop: '5pt' }}>

                                </td>
                            </tr>) : null}

                        {(item.Description === "Image_C0246_1") ?
                            (<tr style={{ height: '4.125in' }} key={index}>
                                <td colSpan={4} style={{ border: 'none', paddingTop: '5pt' }}>
                                    {imgsForChromosoms && imgsForChromosoms.length > 0 ? imgsForChromosoms[0].FilePath : ""}
                                </td>
                            </tr>) : null}
                    </>)}

                {invValuesReportKaryotype && invValuesReportKaryotype.length > 0 && invValuesReportKaryotype.map((item, index) =>
                    // eslint-disable-next-line react/jsx-key
                    <React.Fragment>
                        <tr style={{ fontSize: "10pt" }} key={index}>
                            <td colSpan={2} style={{ padding: '2pt' }} >
                                <span dangerouslySetInnerHTML={{ __html: `${item.NAME}` }}></span>
                            </td>
                        </tr>

                        <tr style={{ fontSize: "10pt" }} key={index}>
                            <td colSpan={3} style={{ padding: '2pt' }}>
                                <span dangerouslySetInnerHTML={{ __html: `${item.Result}` }}></span>
                            </td>
                        </tr>
                    </React.Fragment>
                )}
            </Page>
        }
        </>
    );
};
export default Template233;
export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate = []
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [data, imgsForChromosoms, testedDeviceName, imgsforInter, groupNameForFish, methodNameAndSample, invValuesReportKaryotype, ...imageSourceResponses]
                = await Promise.all([getInvestigationValuesReportGenetics(pVisitId, orgId, templateId, accession()),
                getImagesForChromosoms(pVisitId, orgId, templateId, accession()), getTestedDeviceNameList(pVisitId, orgId, templateId, accession()),
                getImagesForInterpretationGenetics(pVisitId, orgId, templateId, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()),
                getMethodNameandSample(pVisitId, orgId, templateId, accession()),
                getInvValuesReportKaryotype(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const uniqueIds = new Set();
            const interpretation = data.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.Groupid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.Groupid, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 233), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let image = handleImage(stationary, orgs)
            return {
                props: { invValuesReportKaryotype, reportTemplate, pVisitId, testedDeviceName, imgsForChromosoms, imgsforInter, methodNameAndSample, groupNameForFish, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };

        } else {
            return {
                props: { reportTemplate: [], pVisitId: [], testedDeviceName: [], imgsForChromosoms: [], imgsforInter: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
            }
        }
    } catch (e) {
        return {
            props: { reportTemplate: [], pVisitId: [], testedDeviceName: [], imgsForChromosoms: [], imgsforInter: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
        };
    }
}
