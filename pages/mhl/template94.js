import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import Tr from "@/components/mhl/table-row";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getFlowCytoInvestigationReport } from "@/services/flow-cyto";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 *
 * template No   : 94
 * template name : FlowCyto
 *
 */

export default function Template94({ pVisitId, orgId, groupNameForFish, requiredData, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) {

    return (
        <>
            {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>

                <Page key={index} templateId={94} noHeader data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary} >
                    <tr style={{ fontSize: "10pt" }} className="">
                        <td colSpan={4}>
                            <div key={index} className="d-flex">
                                <div className="">
                                {item?.IsNabl == 1 ?<Nabl item={item} /> : <div style={{width:'0.24447in'}}></div>}
                                </div>
                                <div key={index} className="d-flex top-header ps-1  col" style={{ fontFamily: "Arial", fontSize: "10pt", }}>
                                    <div className={`fw-bold ps-2`} style={{ fontFamily: "Arial", fontSize: '10pt' }} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                </div></div>

                        </td>
                    </tr>

                    <tr>
                        <td colSpan={4} className="py-1">
                            <table>
                                <colgroup>
                                    <col style={{ width: '0.24447in' }} />
                                    <col style={{ width: '2.04548in' }} />
                                    <col style={{ width: '5.08819in' }} />
                                </colgroup>
                                <tbody>
                                    {/* First Row */}
                                    <tr >
                                        {/* First Cell - CD Marker */}
                                        <td colSpan="2" style={{ border: 'solid 1px', padding: '4pt 2pt' }} className="py-1">
                                            <strong>CD Marker</strong>
                                        </td>

                                        {/* Second Cell - Result */}
                                        <td style={{ border: 'solid 1px', textAlign: 'center', padding: '4pt 2pt' }}  className="py-1">
                                            <strong>Result</strong>
                                        </td>
                                    </tr>

                                    {/* Second Row */}
                                    {data && data.length > 0 && data.filter(t => t.codename == item.CodeName).map((item, index) =>
                                        <>
                                            {!item?.NAME?.includes("<B>") &&
                                                (item?.patientvisiid !== 0 && item?.patientvisiid != null && item?.outputinvestigationcode !== "CD") &&
                                                <tr key={index}>
                                                    {/* Empty Cell */}

                                                    {/* Name Cell */}
                                                    <td colSpan={2} style={{ border: 'solid 1px', padding: '5pt 2pt', verticalAlign: 'middle', textAlign: 'left' }} className="py-1">
                                                        {item.NAME}
                                                    </td>

                                                    {/* Result Cell */}
                                                    <td style={{ border: 'solid 1px', padding: '5pt 2pt', textAlign: 'center', verticalAlign: 'middle' }} className="py-1">
                                                        {item.Result}
                                                    </td>
                                                </tr>}
                                           
                                        </>

                                    )}

                                </tbody>
                            </table>
                        </td>
                    </tr>

                    

                  
                    {data && data.length > 0 && data.filter(t => t.codename == item.CodeName).map((item, index) =>
                        item?.outputinvestigationcode == "CD" &&
                        <tr key={index}>
                            <td colSpan={1} className="d-flex">

                                <div style={{ width: "30px" }} className="">
                                    <Nabl item={item} />
                                </div>

                                <div className={``} >{item?.NAME}</div></td>
                            <td colSpan={3}>
                                <div className={``} >{item?.Result}</div></td>

                        </tr>)}

                    <Tr colSpan={4}>
                        <div className="pt-2">
                            {data && data.length > 0 && data.filter(t => t.codename == item.CodeName).map((item, index) =>
                                item?.NAME?.includes("<B>") &&
                                <React.Fragment key={index}>
                                    {(item.subgroupinterpretation != null ||
                                        item.subgroupinterpretation != undefined ||
                                        item.subgroupinterpretation.trim() !== "") &&
                                        <TabluarInterpretationMultiColumnNew colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.grpId == item.grpid))} />
                                    }

                                </React.Fragment>

                            )}
                        </div>
                    </Tr>



                    <Tr colSpan={4}>
                    {data && data.length > 0 && data.filter(t => t.codename == item.CodeName).map((item, index) =>
                            item?.NAME?.includes("<B>") &&
                            <React.Fragment key={index}>
                                <TabluarInterpretationMultiColumnNew colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.grpId == item.rootgroupid))} />

                                {/* <TabluarInterpretationMultiColumn pVisitId={pVisitId} orgId={orgId} id={item.rootgroupid} type={"GRP"} data={interpretationList.filter(t => t.grpId == item.rootgroupid)} /> */}
                            </React.Fragment>)}
                    </Tr>
                </Page>
            )}
        </>
    )
}


export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes , templateId} = context.query;
        const [ patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ]);
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            let [data, groupNameForFish, ...imageSourceResponses] = await Promise.all([getFlowCytoInvestigationReport(pVisitId, orgId, templateId, accession()), getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            let accessionNumbers = accession();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.grpid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.grpid, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), ...interpretation]);
            let interpretationList = interpretationRes.flat();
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
                props: { reportTemplate, pVisitId, groupNameForFish, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, groupNameForFish: [], orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, groupNameForFish: [], orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', stationary: false },
        };
    }
}
