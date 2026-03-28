import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getMethodNameandSample, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getRandDReportvalues } from "@/services/template67-services";
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
// import { getInvestigationValuesReportElectro, getMethodNameandSample } from "@/services/template67-services";
import Image from "next/image";
import React from "react";
// template No   : 67
// template name : RandD1

const Template67 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) => {
   
    return (
        <>
                        {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>

            <Page key={index} templateId={67} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData ={nablData} noHeader stationary={stationary}>
                    <tr style={{  fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }}>
                            <div className="d-flex">
                                <div style={{ width: "0.24447in"}}><Nabl item={item} /></div>
                                <div>Test Name</div></div>
                        </td>

                        <td colSpan={3} style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                        }}>
                            : {item.NAME}
                        </td>
                    </tr>
                {/* {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item) => */}
                    <tr key={index} style={{ height: '0.25971in', fontSize: "10pt" }}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                        }}>
                            <div className="d-flex">
                                <div style={{ width: "0.24447in" }} />
                                <div>Specimen</div> </div>
                        </td>
                        <td style={{
                            padding: '2pt',
                            border: 'none',

                        }}>
                            : {methodNameAndSample[index].SampleDesc}
                        </td>
                    </tr>

                {/* Results */}
                {(data && data.length > 0)  && <tr
                    style={{
                        top: '0.52867in',
                        left: '0.66344in',
                        height: '0.08046in',
                        width: '2.12863in',
                        zIndex: 7,
                        paddingLeft: '2pt',
                        paddingRight: '2pt',
                        paddingTop: '2pt',
                        paddingBottom: '2pt',
                        border: 'none',
                        fontSize: "10pt"
                    }}
                >
                    <td style={{ padding: 0, paddingLeft: '20pt' }} >
                        <p style={{ margin: 0 }}>
                            <strong>Results</strong>
                        </p>
                    </td>
                </tr>}

                {data && data.length > 0 && <tr>
                    <td colSpan={4} style={{ paddingLeft: "26px" }}>

                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: "10pt" }}>
                            <thead>
                                <tr>
                                    <th style={{ width: '2.6777in' }}></th>
                                    <th style={{ width: '4.59207in' }}></th>
                                </tr>
                            </thead>
                            <tbody className="">
                                {data && data.length > 0 && data.filter(t => ((t.NAME  == item.NAME )|| (t.GroupName  == item.NAME))).map((item, index) =>
                                    <>
                                        {/* Row 1 */}
                                        <tr style={{ height: '0.03125in' }} key={index}>
                                            <td
                                                style={{
                                                    border: '1px solid black',
                                                    paddingLeft: '2pt',
                                                    paddingRight: '2pt',
                                                    paddingTop: '2pt',
                                                    paddingBottom: '2pt',
                                                    textAlign: 'left',
                                                }}
                                            >
                                                <p style={{ fontWeight: 'bold', margin: 0 }} className="mb-0"> {item.NAME}</p>
                                            </td>
                                            <td
                                                style={{
                                                    border: '1px solid black',
                                                    paddingLeft: '2pt',
                                                    paddingRight: '2pt',
                                                    paddingTop: '2pt',
                                                    paddingBottom: '2pt',
                                                    textAlign: 'center',
                                                }}
                                            >
                                                <p style={{ fontWeight: 'bold', margin: 0 }} className="mb-0">{/* Replace with dynamic value */} {item.Value}</p>
                                            </td>
                                        </tr>

                                        {/* Row 2 - MedicalRemarks */}
                                        {item.MedicalRemarks && item.MedicalRemarks !== '' && (
                                            <tr style={{ height: '0.03125in' }}>
                                                <td
                                                    colSpan={2}
                                                    style={{
                                                        // border: '1px solid black',
                                                        paddingLeft: '2pt',
                                                        paddingRight: '2pt',
                                                        paddingTop: '2pt',
                                                        paddingBottom: '2pt',
                                                        textAlign: 'left',
                                                        verticalAlign: 'bottom',
                                                    }}
                                                >
                                                    <p
                                                        style={{ fontWeight: 'bold', margin: 0 }}
                                                        dangerouslySetInnerHTML={{
                                                            __html: `<br/>Comments :${item.MedicalRemarks}`,
                                                        }}
                                                    />
                                                </td>
                                            </tr>
                                        )}
                                    </>
                                )}
                            </tbody>
                        </table>
                    </td>
                </tr>}
                {/* {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) => */}
                {methodNameAndSample[index].MethodName &&  methodNameAndSample[index]?.MethodName?.trim() != "" &&
                        <tr key={index} >
                            <td
                                colSpan={1}
                                style={{

                                    zIndex: 3,
                                    paddingLeft: '26px',
                                    paddingRight: '2pt',
                                    paddingTop: '2pt',
                                    marginTop: '2pt',
                                    paddingBottom: '2pt',

                                    border: 'none',
                                }}
                            >
                                <p style={{ margin: 0, fontWeight: 'bold' }} className="py-2">Method</p>
                            </td>

                            <td
                                style={{

                                    zIndex: 1,
                                    paddingLeft: '2pt',
                                    paddingRight: '2pt',
                                    paddingTop: '2pt',
                                    paddingBottom: '2pt',
                                    border: 'none',
                                    textAlign: 'left',
                                }}
                                colSpan={3}
                            >
                                <p style={{ margin: 0, fontWeight: 'normal', color: '#000000' }}  className="py-2">
                                    : {methodNameAndSample[index]?.MethodName} {/* Replace with actual dynamic content */}
                                </p>
                            </td>
                        </tr>}
                {/* Tabular Interpretation Multi column Row - INV */}
                {data && data.length > 0 && data.filter(t => ((t.NAME  == item.NAME )|| (t.GroupName  == item.NAME))).reduce((acc, current) => {
                    if (!acc.some(item => item.INVID === current.INVID)) {
                        acc.push(current);
                    }
                    return acc;
                }, []).map((item, index) =>
                (item?.Interpretation?.trim() == "" ? null : (
                    <TabluarInterpretationMultiColumnNew style={{paddingLeft:'26px'}} key={index} colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.invId === item.INVID))} />
                ))
                )}


                {data && data.length > 0 && data.filter(t => ((t.NAME  == item.NAME )|| (t.GroupName  == item.NAME))).reduce((acc, current) => {
                    if (!acc.some(item => item.Groupid == current.Groupid)) {
                        acc.push(current);
                    }
                    return acc;
                }, []).map((item, index) =>
                    <TabluarInterpretationMultiColumnNew style={{paddingLeft:'26px'}} key={index} colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.grpId === item.Groupid))} />
                )}


                {/* Tabular Interpretation Multi column Row -GRP */}



            </Page>
                        )}

        </>
    );
};

export default Template67;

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
            let [data, groupNameForFish, methodNameAndSample, ...imageSourceResponses] = await Promise.all([getRandDReportvalues(pVisitId, orgId, templateId, accession()), getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getMethodNameandSample(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);            
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const uniqueIds = new Set();
            const interpretation = data.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.Groupid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.Groupid, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 67), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let image = handleImage(stationary, orgs)
            let grouped = data.reduce((acc, item) => {
                const key = `${item.PageNumber}-${item.SequenceNo}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            data = Object.values(grouped).flat().sort((a, b) => {
                if (a.PageNumber === b.SequenceNo) {
                    return a.PageNumber - b.SequenceNo;
                }
            })
            return {
                props: { reportTemplate, pVisitId, methodNameAndSample, groupNameForFish, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };

        } else {
            return {
                props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
            }
        }
    } catch (e) {
        return {
            props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
        };
    }
}
