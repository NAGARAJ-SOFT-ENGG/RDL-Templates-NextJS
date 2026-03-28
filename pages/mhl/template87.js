/* eslint-disable react/jsx-key */
import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate, getCommonGroupNameForFish } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
import { getMicro1InvValues, getInvestigationValuesReport, getRandDReportvalues } from "@/services/template-87-services";

/**
 * 67260656/67260772
 * template No   : 87
 * template name : T3847
 *
 */

let TEMPLATE_ID = 87;
// export default function Template87({ investigationValuesReport, randDReportValues, pVisitId, patientDetails, barcode, imageSource, draftStatus, orgs, nablData, image, stationary, groupNameForFish }) {
export default function Template87({ accessionData }) {

  return (
    <>
      {accessionData && accessionData?.length > 0 && accessionData.map((accessionDataItem, aIndex) =>
        <Page key={aIndex} noHeader templateId={TEMPLATE_ID} data={accessionDataItem?.patientDetails[0]} barcode={accessionDataItem?.barcode} image={""} orgs={accessionDataItem?.orgs} pVisitId={accessionDataItem?.pVisitId} inv={accessionDataItem?.imageSource} bgImage={accessionDataItem?.image} imageData={accessionDataItem?.orgs} draftStatus={accessionDataItem?.draftStatus} nablData={accessionDataItem?.nablData} stationary={accessionDataItem?.stationary} >
          {accessionDataItem?.groupNameForFish && accessionDataItem?.groupNameForFish.length > 0 &&
            (
              <tr style={{ fontSize: "10pt" }} key={aIndex}>
                <td style={{ padding: '2pt 0pt 2pt 50pt', border: 'none', fontWeight: 'bold', fontSize: "10pt" }} colSpan={12} className="d-flex">
                  <div style={{ width: "0.24447in" }}>
                    <Nabl item={accessionDataItem} />
                  </div>
                  <div style={{ zIndex: 12, padding: '2pt', border: 'none', paddingLeft: '50pt' }}>
                    <p style={{ textAlign: 'center', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                      {accessionDataItem?.NAME ? accessionDataItem.NAME : "No Name Available"}
                    </p>
                  </div>
                </td>
              </tr>

            )}
          <tr>
            <td colSpan={5}>
              <table style={{ borderCollapse: 'collapse', width: '100%' }}>
                <thead>
                  <tr style={{ fontWeight: 'bold', textAlign: 'center' }}>
                    <th style={{ border: '1px solid', padding: '2pt', width: '5%' }}>Sr.No.</th>
                    <th style={{ border: '1px solid', padding: '2pt', width: '20%' }}>Site</th>
                    {accessionDataItem?.randDReportValues?.some(item => item.AerobicCulture) && (
                      <th style={{ border: '1px solid', padding: '2pt', width: '20%' }}>Aerobic Culture</th>
                    )}
                    {accessionDataItem?.randDReportValues?.some(item => item.AnaerobicCulture) && (
                      <th style={{ border: '1px solid', padding: '2pt', width: '20%' }}>Anaerobic Culture</th>
                    )}
                    {accessionDataItem?.randDReportValues?.some(item => item.FungalCulture) && (
                      <th style={{ border: '1px solid', padding: '2pt', width: '20%' }}>Fungal Culture</th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {accessionDataItem?.randDReportValues && accessionDataItem?.randDReportValues.length > 0 && accessionDataItem?.randDReportValues.map((item, index) =>
                    <tr key={index} style={{ textAlign: 'center' }}>
                      <td style={{ border: '1px solid', padding: '2pt', width: '5%' }}>{item.ROW}</td>
                      <td style={{ border: '1px solid', padding: '2pt', width: '20%' }}>
                        {item.Site !== "" ? item.Site : ""}
                      </td>
                      {accessionDataItem?.randDReportValues.some(item => item.AerobicCulture) && (
                        <td style={{ border: '1px solid', padding: '2pt', width: '20%' }}>
                          {item.AerobicCulture !== "" ? item.AerobicCulture : ""}
                        </td>
                      )}
                      {accessionDataItem?.randDReportValues.some(item => item.AnaerobicCulture) && (
                        <td style={{ border: '1px solid', padding: '2pt', width: '20%' }}>
                          {item.AnaerobicCulture !== "" ? item.AnaerobicCulture : ""}
                        </td>
                      )}
                      {accessionDataItem?.randDReportValues.some(item => item.FungalCulture) && (
                        <td style={{ border: '1px solid', padding: '2pt', width: '20%' }}>
                          {item.FungalCulture !== "" ? item.FungalCulture : ""}
                        </td>
                      )}
                    </tr>
                  )}
                </tbody>
              </table>
            </td>
          </tr>
          {accessionDataItem?.investigationValuesReport && accessionDataItem?.investigationValuesReport.length > 0 && accessionDataItem?.investigationValuesReport.map((item, index) =>
            item.MedicalRemarks ? (
              <tr style={{ fontSize: "10pt" }} key={index}>
                <td style={{
                  padding: '2pt',
                  border: 'none',
                  fontWeight: 'bold',
                  fontSize: "10pt"
                }} colSpan={4} className="d-flex">
                  <div style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                  <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                    <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                      comments: {item.MedicalRemarks}
                    </p>
                  </div>
                </td>
              </tr>
            ) : null
          )}

        </Page>
      )}
    </>
  )
}

export async function getServerSideProps(context) {
  try {
    const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
    const [ patientDetails, barcode] = await Promise.all([
      getPatientBiographyNew(pVisitId, orgId),//dataset2
      getBarcode(pVisitId, orgId)//pGetReportBarcodeDetails
    ]);
    let reportTemplate =[]
    let accession = () => accessionNumber
    const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
    const imageSourcePromises = invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element));
    let accessionData = []
    if (accession().length > 0) {
      const accessionValues = accession().split(",");
      for (let i = 0; i < accessionValues.length; i++) {
        const [groupNameForFish, randDReportValues, investigationValuesReport, ...imageSourceResponses] = await Promise.all([
          getCommonGroupNameForFish(pVisitId, orgId, templateId, accessionValues[i]),
          getRandDReportvalues(pVisitId, orgId, templateId, accessionValues[i]),
          getInvestigationValuesReport(pVisitId, orgId, templateId, accessionValues[i]),
          ...imageSourcePromises]);
        let accessionNumbers = accession();
        const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
        const interpretation = randDReportValues.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
        { id: e.Groupid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.Groupid, "GRP") }]).flat()
          .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
        let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
        const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accessionValues[i]), getCommonTemplateForORGS(pVisitId, orgId, 62), getPendingListPendingItems(pVisitId, orgId), ...interpretation]);
        let interpretationList = interpretationRes.flat()
        let image = handleImage(stationary, orgs)
        accessionData.push({ reportTemplate, pVisitId, investigationValuesReport, orgId, patientDetails, barcode, groupNameForFish, randDReportValues, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false, NAME: groupNameForFish[0]?.NAME || "No Name Available", })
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