import IsNabl from "@/components/generic-components/is-nabl";
import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { PageWithoutTable } from "@/components/mhl/pageWithoutTable";
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getCtCoverPageInvestigationValuesReportForGenetics } from "@/services/ct-cover-page";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getInvestigationValuesReport, getTestedDeviceNameList } from "@/services/template1-services";
import ConvertXmlToHtml from "@/utils/convert-xml-to-html";
import DataSeperator from "@/utils/dataSeperator";
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId, xmlToHtml } from "@/utils/utils";
import React from "react";
import xml2js from 'xml2js';
 
 
// template No   : 1    
// template name : InvestigationValuesReport
export default function Template1({accessionData}){
    return (
        <>
            {accessionData && accessionData?.length > 0 && accessionData.map((accessionDataItem, aIndex) =>
                <PageWithoutTable key={aIndex} noHeader templateId={1} data={accessionDataItem?.patientDetails[0]} barcode={accessionDataItem?.barcode} image={""} orgs={accessionDataItem?.orgs} pVisitId={accessionDataItem?.pVisitId} inv={accessionDataItem?.imageSource} bgImage={accessionDataItem?.image} imageData={accessionDataItem?.orgs} draftStatus={accessionDataItem?.draftStatus} nablData={accessionDataItem?.nablData} stationary={accessionDataItem?.stationary} >
                    <table key={aIndex} name="Tablix1" style={{ fontSize: "10pt" }}>
                        <thead>
                            <tr>
                                <th style={{ width: "0.24447in" }}></th>
                                <th style={{ width: "4in" }}>
                                </th>
                                <th style={{ width: "1.61613in", textAlign: "center" }}>
                                </th>
                                <th style={{ width: "1.12327in" }}>
                                </th>
                                <th style={{ width: "3in" }}>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {accessionDataItem?.patientDetails && accessionDataItem?.patientDetails[0]?.DetailHistory &&
                                <tr style={{ fontSize: "9pt" }}>
                                    <td colSpan={5}>
                                        <div className="d-flex gap-1">
                                            <div className="fw-bold">Subject history: </div>
                                            <div>{accessionDataItem?.patientDetails[0]?.DetailHistory}</div>
                                        </div>
                                    </td>
                                </tr>}
                            <tr className="top-header">
                                <td style={{ width: "0.24447in" }} className="py-1"></td>
                                <td style={{ width: "2.72671in" }}  className="py-1" >Investigation</td>
                                <td style={{ width: "1.61613in", textAlign: "center" }}  className="py-1">Observed Value</td>
                                <td style={{ width: "1.12327in" }}  className="py-1">Unit</td>
                                <td style={{ width: "1.89771in" }}  className="py-1">Biological Reference Interval</td>
                            </tr>
                            {accessionDataItem?.data && accessionDataItem?.data.length > 0 && accessionDataItem?.data.map((item, index) =>
                            <>
                                {(item.NAME.split("- (")[0].indexOf("<font") >= 0 || item.InvestigationID == 8876) &&
 
                                    <tr style={{ height: "0.23715in" }} key={index}>
                                        <td style={{ padding: "2pt", width: "0.24447in" }}>
                                            <div style={{ height: "0.23489in", width: "0.24447in" }}>
                                                <Nabl item={item} />
                                            </div>
                                        </td>
                                        <td colSpan={4} style={{ padding: "2pt" }}>
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: `
          ${item.NAME.includes("&lt;font") ? item.NAME.split("- (")[0] :
                                                            "<b><font size='2'>" + item.NAME.split("- (")[0] + "</font></b>"}
          ${item.SampleName && item.MethodName ? "/" : ""}
          ${item.MethodName || ""}
          ${item.IsRejected === "Y" ? "<br/>* Result Invalidated <br/>" + item.Description : ""}
          ${item.Iswithheld === "Y" ? "<br/>* Result hold <br/>" + item.Description : ""}
        `
                                                }}
                                                style={{ fontSize: "9pt", paddingLeft: "2pt", paddingRight: "2pt", paddingTop: "2pt", paddingBottom: "2pt" }}
                                            />
                                        </td>
                                        <td style={{ padding: "2pt" }}></td>
                                        <td style={{ padding: "2pt" }}></td>
                                        <td style={{ padding: "2pt" }}></td>
                                    </tr>}
 
                                {(item.NAME && item.NAME.split("- (")[0].indexOf("<font") >= 0 || item.InvestigationID != 8876) &&
                                    <tr >
                                        <td style={{ padding: "2pt" }}>
                                            <div >
                                                <Nabl item={item} />
                                            </div>
                                        </td>
                                        <td style={{ padding: "2pt" }}>
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: `
        ${item.NAME ? `<b><font size="2">${item.NAME.split('- (')[0]}</font></b>` : ''}
        ${item.IsRejected === "Y" ? `<br/>* Result Invalidated <br/>${item.Description}` : ''}
        ${item.Iswithheld === "Y" ? `<br/>* Result hold <br/>${item.Description}` : ''}`
                                                }}
                                                style={{
                                                    fontSize: "9pt",
                                                    paddingLeft: "2pt",
                                                    paddingRight: "2pt",
                                                    paddingTop: "2pt",
                                                    paddingBottom: "2pt"
                                                }}
                                            />
                                        </td>
                                        <td style={{ padding: "2pt", textAlign: "center" }}>
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: `
        ${item.IsAbnormal === "A" || item.IsAbnormal === "L" || item.IsAbnormal === "P"
                                                            ? `<b><u>${item.Result} ${item.RetestRecheck || ""}</u></b>`
                                                            : `${item.Result} ${item.RetestRecheck || ""}`
                                                        }`
                                                }}
                                                style={{
                                                    fontSize: "9pt",
                                                    paddingLeft: "2pt",
                                                    paddingRight: "2pt",
                                                    paddingTop: "2pt",
                                                    paddingBottom: "2pt"
                                                }}
                                            />
                                        </td>
                                        <td style={{ padding: "2pt" }}>
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: `${item.Units || item.InvestigationID ? item.Units : ''}`
                                                }}
                                                style={{
                                                    fontSize: "9pt",
                                                    paddingLeft: "2pt",
                                                    paddingRight: "2pt",
                                                    paddingTop: "2pt",
                                                    paddingBottom: "2pt"
                                                }}
                                            />
                                        </td>
                                        <td style={{ padding: "2pt" }}>
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: `${item.ReferenceRange || item.InvestigationID ? item.ReferenceRange : ''}`
                                                }}
                                                style={{
                                                    fontSize: "9pt",
                                                    paddingLeft: "2pt",
                                                    paddingRight: "2pt",
                                                    paddingTop: "2pt",
                                                    paddingBottom: "2pt",
                                                    fontStyle: "italic"
                                                }}
                                            />
                                        </td>
                                    </tr>}
 
                                {item.MedicalRemarks && item.MedicalRemarks.trim() != "" &&
                                    <tr style={{ height: "0.03125in" }}>
                                        <td colSpan={5} style={{ padding: "2pt" }}>
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: `Medical Remarks: ${item.MedicalRemarks}`
                                                }}
                                                style={{
                                                    fontSize: "9pt",
                                                    paddingLeft: "2pt",
                                                    paddingRight: "2pt",
                                                    paddingTop: "2pt",
                                                    paddingBottom: "2pt",
                                                    border: "none"
                                                }}
                                            />
                                        </td>
                                       
                                    </tr>}
 
                                {item.Notes && item.Notes.trim() != "" &&
                                    <tr>
                                        <td colSpan={5} style={{ paddingLeft: '26px', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none' }}>
                                            <div
                                                style={{
                                                    fontSize: '9pt',
                                                    fontStyle: 'normal',
                                                   fontFamily:'Arial',
                                                    lineHeight: '16px'
                                                }}
                                                dangerouslySetInnerHTML={{
                                                    __html: `<b><u><font size='2'></font></u></b><br/>${item.Notes.trim()}`,
                                                }}
                                            />
                                        </td>
 
 
                                    </tr>}
 
 
 
                            </>
                            )}
 
                            {accessionDataItem?.testDeviceName && accessionDataItem?.testDeviceName.length > 0 && accessionDataItem?.testDeviceName.map((item, index) =>
                                <tr key={index}>
                                    <td colSpan={5} style={{ padding: "2pt", border: "none", borderWidth: "0.5pt" }}>
                                        <div
                                            style={{
                                                fontSize: "9pt",
                                                paddingLeft: "2pt",
                                                paddingRight: "2pt",
                                                paddingTop: "2pt",
                                                paddingBottom: "2pt",
                                            }}
                                        >
                                            {"* Test done on " + item.InstrumentName}
                                        </div>
                                    </td>
                                   
                                   
                                </tr>)}
                        </tbody>
                    </table>
 
 
 
                </PageWithoutTable>)}
        </>
    )
}
 
export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ]);

        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        let accessionData = []

        if (accession().length > 0) {
            const accessionValues = accession().split(",");
            for (let i = 0; i < accessionValues.length; i++) {
            let [data, testDeviceName, ...imageSourceResponses] = await Promise.all([getInvestigationValuesReport(pVisitId, orgId, templateId,  accessionValues[i]), getTestedDeviceNameList(pVisitId, orgId, templateId,  accessionValues[i]), ...imageSourcePromises]);
            let accessionNumbers = accession();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), ...interpretation]);
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let image = handleImage(stationary, orgs)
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
 
            let htmlContent = ''
            if (data && data.length > 0 && data[0].Notes && data[0].Notes.trim() != "") {
                htmlContent = await xmlToHtml(data[0].Notes);
            }
            accessionData.push({htmlContent, pVisitId, testDeviceName, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            )
        }
            return {
            props:{accessionData}
            };
            
        } else {
            return {
                props:{accessionData:[]}
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props:{accessionData:[]}
        };
    }
}
 
 