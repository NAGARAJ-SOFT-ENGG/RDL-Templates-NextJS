import { BreastPanelPage } from "@/components/mhl/BreastPanelPage";
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import TabluarInterpretationMultiColumnNewPanel from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new-panel";
import TrPanel from "@/components/mhl/table-row-panel";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getImagesForHistoPathology, getInvValuesForHisto } from "@/services/histo-service";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";


// template No   : 63	
// template name : Histo
export default function Template63({ accessionData }) {
    return (
        <>
            {accessionData && accessionData?.length > 0 && accessionData.map((accessionDataItem, aIndex) =>
                <BreastPanelPage key={aIndex} templateId={63} data={accessionDataItem?.patientDetails[0]} barcode={accessionDataItem?.barcode} image={""} orgs={accessionDataItem?.orgs} pVisitId={accessionDataItem?.pVisitId} inv={accessionDataItem?.imageSource} bgImage={accessionDataItem?.image} imageData={accessionDataItem?.orgs} draftStatus={accessionDataItem?.draftStatus} nablData={accessionDataItem?.nablData} stationary={accessionDataItem?.stationary} >
                    {accessionDataItem?.data && accessionDataItem?.data?.length > 0 && accessionDataItem?.data.map((item, index) =>
                        <TrPanel key={index} colSpan={4}><p className="text-center fw-bold fs-13pt">{item["Header"]}</p></TrPanel>
                    )}
                    {accessionDataItem?.data && accessionDataItem?.data?.length > 0 && accessionDataItem?.data.map((item, index) =>
                        <TrPanel key={index} colSpan={4}>
                            <div className="border border-dark p-1 d-flex flex-column gap-1 fw-bold" style={{ fontSize: "13px" }}>
                                <p className="m-0 text-center text-decoration-underline " style={{ fontSize: "11pt" }}>CASE SUMMARY</p>
                                <div className="d-flex" style={{ fontSize: "11pt" }}>
                                    <p className="m-0 col-4 " style={{ fontSize: "11pt" }}>CASE NO</p>
                                    <div className="d-flex gap-1">
                                        <div>
                                            :
                                        </div>
                                        <p className="m-0">{item["Case No"]}</p>

                                    </div>
                                </div>

                                {item.Specimen && item.Specimen.trim() !== "" && (
                                    <div className="d-flex" style={{ fontSize: "11pt" }}>
                                        <p className="m-0 col-4">SPECIMEN</p>
                                        <div className="d-flex gap-1 " style={{}}>
                                            <div >
                                                :
                                            </div>
                                            <div style={{ lineHeight: '1.2', marginTop: '2px' }} dangerouslySetInnerHTML={{ __html: `${item?.Specimen}` }} />

                                        </div>
                                    </div>
                                )}

                                {item.Result && item.Result.trim() !== "" && (
                                    <div className="d-flex" style={{ fontSize: "11pt" }}>
                                        <p className="m-0 col-4">RESULT</p>
                                        <div className="d-flex gap-1">
                                            <div>
                                                :
                                            </div>
                                            <div style={{ lineHeight: '1.2', marginTop: '2px' }} dangerouslySetInnerHTML={{ __html: `${item?.Result}` }} />

                                        </div>
                                    </div>
                                )}

                                {item.Diagnosis && item.Diagnosis.trim() !== "" && (
                                    <div className="d-flex" style={{ fontSize: "11pt" }}>
                                        <p className="m-0 col-4">DIAGNOSIS</p>
                                        <div className="d-flex gap-1">
                                            <div>
                                                :
                                            </div>
                                            <div style={{ lineHeight: '1.2', marginTop: '2px' }} dangerouslySetInnerHTML={{ __html: ` ${item?.Diagnosis}` }} />
                                        </div>
                                    </div>
                                )}

                                {item.MedicalRemarks && item.MedicalRemarks.trim() !== "" && (
                                    <div className="d-flex" style={{ fontSize: "11pt" }}>
                                        <p className="m-0 col-4" >ADVICE / COMMENT</p>
                                        <div className="d-flex gap-1">
                                            <div>
                                                :
                                            </div>
                                            <div dangerouslySetInnerHTML={{ __html: `${item?.MedicalRemarks}` }} />

                                        </div>
                                    </div>
                                )}

                            </div>
                        </TrPanel>
                    )}
                    {accessionDataItem?.data && accessionDataItem?.data?.length > 0 && accessionDataItem?.data.map((item, index) =>
                        item.ClinicalNotes && item.ClinicalNotes.trim() != "" &&
                        <TrPanel key={index} colSpan={4}>
                            <div className="d-flex fs-10pt py-1" >
                                <p className="m-0 fw-bold  d-flex justify-content-between col-4"> Clinical Notes </p>
                                <div style={{ fontWeight: 'bold', paddingLeft: '2px' }}>: </div>
                                <div style={{ lineHeight: '1', marginTop: '4px', paddingLeft: '0' }} dangerouslySetInnerHTML={{ __html: ` ${item?.ClinicalNotes}` }} />
                            </div></TrPanel>

                    )}
                    {accessionDataItem?.data && accessionDataItem?.data?.length > 0 && accessionDataItem?.data.map((item, index) =>
                        item.Gross && item.Gross.trim() != "" &&
                        <TrPanel key={index} colSpan={4}>
                            {item["Gross"] !== null && <div className="d-flex fs-10pt">
                                <p className="m-0 fw-bold  d-flex justify-content-between  col-4"> Gross Examination </p>
                                <div style={{ fontWeight: 'bold', paddingLeft: '2px' }}>: </div>
                                <div style={{ lineHeight: '1.2', marginTop: '2px' }} dangerouslySetInnerHTML={{ __html: item?.Gross?.replace(/\r\n|\n/g, '<br/>') }} />
                            </div>}
                        </TrPanel>)}
                    {accessionDataItem?.data && accessionDataItem?.data?.length > 0 && accessionDataItem?.data.map((item, index) =>
                        item["Grossed By"] && item["Grossed By"].trim() != "" &&
                        <TrPanel key={index} colSpan={4}>
                            {item["Grossed By"] !== null && <div className="d-flex fs-10pt">
                                <p className="m-0 fw-bold  d-flex justify-content-between col-4"> Grossed By </p>
                                <div style={{ fontWeight: 'bold', paddingLeft: '2px' }}>: </div>
                                <div dangerouslySetInnerHTML={{ __html: ` ${item["Grossed By"]}` }} />
                            </div>}
                        </TrPanel>)}
                    {accessionDataItem?.data && accessionDataItem?.data?.length > 0 && accessionDataItem?.data.map((item, index) =>
                        item["Assisted By"] && item["Assisted By"].trim() != "" &&
                        <TrPanel key={index} colSpan={4}>
                            {item["Assisted By"] != null && <div className="d-flex fs-10pt">
                                <p className="m-0 fw-bold  d-flex justify-content-between col-4"> Assisted By  </p>
                                <div style={{ fontWeight: 'bold', paddingLeft: '2px' }}>: </div>
                                <div dangerouslySetInnerHTML={{ __html: ` ${item["Assisted By"]}` }} />
                            </div>}
                        </TrPanel>)}
                    {accessionDataItem?.data && accessionDataItem?.data?.length > 0 && accessionDataItem?.data.map((item, index) =>
                        item["Time oF Fixation"] && item["Time oF Fixation"].trim() != "" &&
                        <TrPanel key={index} colSpan={4}>
                            <div className="d-flex fs-10pt">
                                <p className="m-0 fw-bold d-flex justify-content-between  col-4"><span> Time of fixation</span></p>
                                <div style={{ fontWeight: 'bold', paddingLeft: '2px' }}>: </div>
                                <div dangerouslySetInnerHTML={{ __html: ` ${item["Time oF Fixation"]}` }} />
                            </div>
                        </TrPanel>)}
                    {accessionDataItem?.data && accessionDataItem?.data?.length > 0 && accessionDataItem?.data.map((item, index) =>
                        item["Original H & E Report"] && item["Original H & E Report"].trim() != "" &&
                        <TrPanel key={index} colSpan={4}>
                            <div className="d-flex fs-10pt">
                                <p className="m-0 fw-bold d-flex justify-content-between  col-4"><span> Original H & E Report</span> </p>
                                <div style={{ fontWeight: 'bold', paddingLeft: '2px' }}>: </div>
                                <div dangerouslySetInnerHTML={{ __html: ` ${item["Original H & E Report"]}` }} />
                            </div>
                        </TrPanel>)}
                    {accessionDataItem?.data && accessionDataItem?.data?.length > 0 && accessionDataItem?.data.map((item, index) =>
                        item["Microscopy"] && item["Microscopy"].trim() != "" &&
                        <TrPanel key={index} colSpan={4}>
                            <div className="d-flex fs-10pt py-3">
                                <p className="m-0 fw-bold  d-flex justify-content-between  col-4"> Microscopy   </p>
                                <div style={{ fontWeight: 'bold', paddingLeft: '2px' }}>: </div>
                                <div style={{ lineHeight: '1.2', marginTop: '4px' }} dangerouslySetInnerHTML={{ __html: ` ${item["Microscopy"]}` }} />
                            </div>
                        </TrPanel>)}
                    {accessionDataItem?.data && accessionDataItem?.data?.length > 0 && accessionDataItem?.data.map((item, index) =>
                        item["Test Performed By"] && item["Test Performed By"].trim() &&
                        <TrPanel key={index} colSpan={4}>
                            <div className="d-flex fs-10pt" >
                                <p className="m-0 fw-bold  d-flex justify-content-between  col-4"> Test Performed by   </p>
                                <div style={{ fontWeight: 'bold', paddingLeft: '2px' }}>: </div>
                                <div dangerouslySetInnerHTML={{ __html: ` ${item["Test Performed By"]}` }} />
                            </div>
                        </TrPanel>)}


                    {accessionDataItem?.groupNameFish && accessionDataItem?.groupNameFish.length > 0 && accessionDataItem?.groupNameFish.map((item, index) =>
                        item?.CodeName == "I0101" && (
                            <React.Fragment key={index}>
                                <TrPanel colSpan={4}>
                                    <div className="fs-10pt" style={{ paddingLeft: "2pt", paddingRight: "2pt", paddingTop: "2pt", paddingBottom: "2pt", border: "none" }}>
                                        <p>
                                            <strong>Interpretation :</strong>
                                        </p>

                                        <p>
                                            <strong>Colorectal cancer :</strong>
                                        </p>
                                        <p>
                                            EGFR positive CRC could be candidates for targeted therapy.
                                            <br />
                                            <strong>Negative :</strong> No membrane staining above background in any tumour cell.
                                            <br />
                                            <strong>Positive :</strong> Any membrane staining above background whether or not it’s completely circumferential.
                                        </p>

                                        <p>
                                            <strong>Lung Cancer :</strong>
                                        </p>
                                        <p>
                                            EGFR mutation must be carried out before patients are selected for targeted therapy.
                                            <br />
                                            <strong>Negative :</strong> No discernible staining (0) or equivocal discontinuous membrane staining with moderate intensity (1+)
                                            <br />
                                            <strong>Positive :</strong> Unequivocal membrane staining with moderate intensity (2+) or strong and complete membrane staining
                                            (3+) in &gt; 10% of tumour cells.
                                        </p>

                                        <p>
                                            <strong>Squamous Cell Carcinoma :</strong>
                                        </p>
                                        <p>
                                            <strong>Negative :</strong> No discernible staining or background type (0) or equivocal membrane staining (1+)
                                            <br />
                                            <strong>Positive/Overexpressed :</strong> Unequivocal membrane staining with moderate intensity (2+) or Strong &amp; complete membrane staining (3+).
                                            <br />
                                            Breast carcinoma : Basal type cancers express EGFR
                                            <br />
                                            <strong>Processing Method :</strong> Manual immunohistochemical staining / Automated immunohistochemical staining – Performed on the Thermoscientific Autostainer – Labvision 480S
                                        </p>
                                    </div>

                                </TrPanel>

                                <TrPanel colSpan={4}>
                                    <div className="fs-10pt" style={{ paddingLeft: "2pt", paddingRight: "2pt", paddingTop: "2pt", paddingBottom: "2pt", border: "none" }}>
                                        <p>
                                            <strong>Quality Assurance :</strong>
                                        </p>

                                        <p>
                                            • The external and internal control (wherever applicable) have been found to be satisfactory.
                                            <br />
                                            • Detection system: UltraVision LP detection System
                                            <br />
                                            • Clone: EP38Y; Company: Thermoscientific/Lab Vision
                                        </p>

                                        <p>
                                            <strong>Dispatch Summary :</strong>
                                        </p>
                                        <p>
                                            1. Blocks that are submitted are enclosed with the report.
                                            <br />
                                            2. Stained slide is archived.
                                            <br />
                                            3. Case images are available on request.
                                        </p>
                                    </div>

                                </TrPanel>
                            </React.Fragment >))}

                    {/* <div style={{ fontSize: "12px" }} dangerouslySetInnerHTML={{ __html: ` ${item["TestInterpretation"]}` }} /> */}
                    {accessionDataItem?.imagesForHistoPathology && accessionDataItem?.imagesForHistoPathology.length > 0 && accessionDataItem?.imagesForHistoPathology.map((item, index) =>
                        <TrPanel key={index} colSpan={4}>

                            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                <tbody>
                                    <tr>
                                        {/* First Column: Description */}
                                        <td style={{ width: "1.51in", paddingTop: "15pt", paddingBottom: "5pt", verticalAlign: "top" }}>
                                            <strong>{item?.Description}:</strong>
                                        </td>

                                        {/* Second Column: Spacing */}
                                        <td style={{ width: "0.06in" }}>
                                            {/* Empty cell for spacing */}
                                        </td>

                                        {/* Third Column: Image */}
                                        <td style={{ width: "3.98in"}}>
                                            <div style={{ paddingTop: "15pt", paddingLeft: "5pt", paddingRight: "5pt", paddingBottom: "5pt" }}>
                                            <img
                                                src={`data:image/jpeg;base64,${item?.ImageSource}`}
                                                alt="Histopathology Image"
                                                style={{ width: "100%", height: "auto", objectFit: "contain" }}
                                            />
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </TrPanel>)}


                    {accessionDataItem?.data && accessionDataItem?.data?.length > 0 && accessionDataItem?.data.map((item, index) =>
                        (item.InvestigationName == "IMMUNOHISTOCHEMISTRY EGFR") ? null : <TabluarInterpretationMultiColumnNewPanel tableNoHeader key={index} object={convertInterpretationTo(accessionDataItem?.interpretationList.filter(t => t.invId == item.InvestigationID))} />
                    )}

                  
                            <TrPanel>

                                {accessionDataItem?.groupNameFish && accessionDataItem?.groupNameFish.length > 0 && accessionDataItem?.groupNameFish.map((item, index) =>
                                    item?.CodeName == "I0087" && (
                                        <div className="fs-10pt lh-1 pT-2pt" key={index}>
                                            <p className="py-1 pt-2" > <strong className="pT-2pt">Processing Method :</strong></p>
                                            <p>
                                                Manual immunohistochemical staining / Automated immunohistochemical staining - Performed on the
                                                Thermoscientific Autostainer - Labvision 480S
                                            </p>

                                            <p className="py-1"><strong>Quality Assurance :</strong></p>
                                            <p>
                                                • The external and internal control (wherever applicable) have been found to be satisfactory. <br />
                                                • Detection system: Ultravision Quanto detection System HRP. <br />
                                                • Clone: SP3; Company: Thermo scientific/Lab Vision
                                            </p>

                                            <p className="py-1"><strong>Dispatch Summary :</strong></p>
                                            <p>
                                                1. Blocks that are submitted are enclosed with the report. <br />
                                                2. Stained slide is archived. <br />
                                                3. Case images are available on request.
                                            </p>
                                        </div>
                                    )

                                )}</TrPanel>


                                            {accessionDataItem?.data && accessionDataItem?.data?.length > 0 && accessionDataItem?.data.map((item, index) =>
                            item["TestEnteredby"] && item["TestEnteredby"].trim() &&
                                <TrPanel key={index} colSpan={4}>
                                    <div className="d-flex " style={{ fontSize: "13px", marginTop: '30px' }}>
                                        <p className="m-0 fw-bold  d-flex justify-content-between  col-4"> Report typed by    </p>
                                        <div style={{ fontWeight: 'bold', paddingLeft: '30px' }}>: </div>
                                        <div className="ps-2" dangerouslySetInnerHTML={{ __html: ` ${item["TestEnteredby"]}` }} />
                                    </div>
                                </TrPanel>)}
                </BreastPanelPage >
            )}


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
        let accessionData = []
        if (accession().length > 0) {

            const accessionValues = accession().split(",");
            for (let i = 0; i < accessionValues.length; i++) {
                const [data, groupNameFish, imagesForHistoPathology, ...imageSourceResponses] = await Promise.all([getInvValuesForHisto(pVisitId, orgId, templateId, accessionValues[i]), getCommonGroupNameForFish(pVisitId, orgId, templateId, accessionValues[i]), getImagesForHistoPathology(pVisitId, orgId, templateId, accessionValues[i]), ...imageSourcePromises]);
                let accessionNumbers = accession();
                const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
                const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
                { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                    .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
                let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
                const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), ...interpretation]);
                let interpretationList = interpretationRes.flat()
                let image = handleImage(stationary, orgs)
                accessionData.push({ reportTemplate, pVisitId, groupNameFish, imagesForHistoPathology, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false })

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