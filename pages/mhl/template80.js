import { Page } from "@/components/mhl/page"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { getInvestigationValuesReport } from "@/services/template80-services"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"
import { BreastPanelPage } from "@/components/mhl/BreastPanelPage";
import TrPanel from "@/components/mhl/table-row-panel";
/**
 *
 * template No   : 80
 * template name : InvestigationValuesReportHisto
 *
 */
 
const TEMPLATE_ID = 80;
export default function Template80({ pVisitId, orgId, requiredData, patientDetails, barcode, randDReportValues, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary, investigationValuesReport }) {
    return (
     <>
 
         {investigationValuesReport && investigationValuesReport.length > 0 && investigationValuesReport.map((item, index) =>
            // eslint-disable-next-line react/jsx-key
            <BreastPanelPage templateId={TEMPLATE_ID} data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary}>
 
                        <React.Fragment>
                         <TrPanel colSpan={4} key={index}>
                            <div style={{textAlign:'center', padding: '4pt', fontSize:'12pt'  }} colSpan={4}>
                           <strong><p>SURGICAL PATHOLOGY</p></strong>
                            </div>
                            </TrPanel  >
                            {(item.HeaderName == null || item.HeaderName === "") ? null :
                            (<TrPanel colSpan={4}>
                            <div style={{textAlign:'center', padding: '4pt', fontSize:'10pt'  }}> <strong><span className="" dangerouslySetInnerHTML={{ __html: `${item?.HeaderName}<br/>` }} /></strong></div>
                             </TrPanel>)}
                             <tr style={{ height: '0.15in', fontSize: "10pt" }} key={index}></tr>
                       
                        {item.NAME && typeof item.NAME === 'string' && item.NAME.split("- (")[0].indexOf("<font") >= 0 ? true : (
                                item.InvestigationID === "8876" ? null : (
                                    <TrPanel style={{ height: '0.23489in', fontSize: "10pt" }} key={index}>
                                        <div style={{ padding: '4pt' }} colSpan={4}>
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: item.NAME && item.NAME.split("- (")[0].indexOf("<font") >= 0
                                                        ? item.NAME.split("- (")[0]
                                                        : `<B><FONT SIZE=2>${item.NAME?.split("- (")[0]}</FONT></B>`
                                                }}
                                            />
                                            {(!item.SampleName || !item.MethodName || item.MethodName === "" || item.SampleName === "") ? "" : "/"}
                                            {(item.MethodName && item.MethodName !== "") ? `${item.MethodName})` : ""}
                                            {item.IsRejected === "Y" && (
                                                <> * Result Invalidated {item.Description} </>
                                            )}
                                            {item.Iswithheld === "Y" && (
                                                <> * Result hold {item.Description} </>
                                            )}
                                        </div>
                                    </TrPanel>
                                )
                            )
                        }
 
                                   
                               
                                {/* {(typeof item.NAME === 'string' && item.NAME.includes("- (")) &&
                                    (item.NAME.split("- (")[0].indexOf("<font") >= 0
                                        ? true
                                        : item.InvestigationID !== "8876"
                                            ? null
                                            : null
                                    )
                                } */}
                                 {/* {item.NAME && item.NAME.split("- (")[0].includes("<font") ? true : item.InvestigationID !== "8876" ?
                                (<TrPanel style={{ height: '0.23489in', fontSize: "10pt" }}>
                                    <div style={{ padding: '2pt' }} colSpan={12}>
                                        {typeof item.NAME === 'string' && item.NAME.includes("- (") && (
                                            item.NAME.split("- (")[0].indexOf("<font") >= 0
                                                ? item.NAME.split("- (")[0]
                                                : <b><font size="2">{item.NAME.split("- (")[0]}</font></b>
                                        )}
                                        {item.IsRejected === "Y" && (
                                            <>* Result Invalidated {item.Description}</>
                                        )}
                                        {item.Iswithheld === "Y" && (
                                            <>* Result hold {item.Description}</>
                                        )}
                                    </div>
                                </TrPanel>) : null} */}
 
                                <tr style={{ height: '0.23489in', fontSize: "10pt" }} key={index}></tr>
                               
                                     {(item.Result == null || item.Result === "") ? null :
                                    <TrPanel style={{ height: '0.23489in', fontSize: "10pt" }}>
                                            <table>
                                         
                                            <span style={{ fontFamily: "Arial", fontSize: "10pt", fontWeight:'bold' }} dangerouslySetInnerHTML={{ __html: `No of Slides Enclosed :` }} />
                                         <span style={{ padding: '2pt'}} colSpan={3}>
                                        {["A", "L", "P"].includes(item.IsAbnormal)
                                        ? (
                                            item.RetestRecheck
                                            ? <b><u>No.Of Slides: {item.Result} {item.RetestRecheck}</u></b>
                                            : <b><u>No.Of Slides: {item.Result}</u></b>
                                        )
                                        : (
                                            item.RetestRecheck
                                            ? `${item.Result} ${item.RetestRecheck}`
                                            : item.Result
                                        )}
                                        </span>
                                         
                                           
                                            </table>
                                                                             
                                    </TrPanel>}
 
                                    <tr style={{ height: '0.23489in', fontSize: "10pt" }} key={index}></tr>
                                    <tr style={{ height: '0.23489in', fontSize: "10pt" }} key={index}></tr>
                                    {(item.MedicalRemarks == null || item.MedicalRemarks.trim() === "") ? null :
                                     <TrPanel style={{ height: '0.23489in', fontSize: "10pt" }}>
                                    <div colSpan={12} dangerouslySetInnerHTML={{__html: `Comments: ${item.MedicalRemarks}`}}/>
                                     </TrPanel>}
                                     
                                     {(item.Notes == null || item.Notes === "") ? null :
                                     <TrPanel style={{ height: '0.23489in', fontSize: "9pt" }}>
                                    <div colSpan={12} dangerouslySetInnerHTML={{__html: `<b><u><font size="2"></font></u></b>${item.Notes.trim()}`}}/>
                                     </TrPanel>}
 
                                     {(index < investigationValuesReport.length - 1 ||
                                        !item.InstrumentName?.trim() ||
                                        item.InstrumentName.trim() === "") ? null :
                                    <TrPanel style={{ height: '0.23489in', fontSize: "10pt" }}>
                                        <div style={{ padding: '2pt' }} colSpan={12}>
                                        {`* Test done on ${item.InstrumentName || "Unknown Instrument"}`}
                                        </div>
                                   </TrPanel>}          
                           </React.Fragment>
                 </BreastPanelPage>
            )}
        </>
    )
}
 
export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status ,bytes,templateId} = context.query;
        const [ patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId),
        ]);
        let reportTemplate =[]
        let TEMPLATE_ID = templateId;
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
       
        if (accession().length > 0) {
         
            const [investigationValuesReport, ...imageSourceResponses] = await Promise.all([
                getInvestigationValuesReport(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
           
            const interpretation = investigationValuesReport.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, TEMPLATE_ID),
                getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = []
            let image = handleImage(stationary, orgs)
 
            return {
                props: { reportTemplate, investigationValuesReport, pVisitId, orgId, patientDetails, barcode, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], investigationValuesReport: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], investigationValuesReport: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}
