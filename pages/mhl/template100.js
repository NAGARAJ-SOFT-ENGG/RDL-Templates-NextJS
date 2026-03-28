import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getCommonGroupNameForFish, getMethodNameandSample } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getRandDReportvalues } from "@/services/template31-services";
import { handleImage, convertInterpretationTo } from "@/utils/utils";
import React from "react";
import { getInvestigationValuesReportAllergy } from "@/services/template100-service";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import { PageWithoutTable } from "@/components/mhl/pageWithoutTable";
import { Page } from "@/components/mhl/page";

/**
 *
 * template No   : 100
 * template name : InvestigationValuesAllergy
 *
 */
//67260683

const TEMPLATE_ID = 100;

export default function Template100({ pVisitId, orgId, requiredData, patientDetails, barcode, departmentPageNumber, investigationValuesReportAllergy, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) {
  return (
    <>
      {departmentPageNumber && departmentPageNumber.length > 0 && departmentPageNumber.sort().map((departmentPageNumber, dep) =>
        <React.Fragment key={dep}>

          <Page key={dep} templateId={TEMPLATE_ID} data={patientDetails[0]} imageData={orgs} orgs={orgs} nablData={nablData} barcode={barcode} image={""} pVisitId={pVisitId} inv={investigationValuesReportAllergy.filter(i => i.DeptPageNumber === departmentPageNumber)}
            draftStatus={draftStatus} bgImage={image} stationary={stationary} >

            {investigationValuesReportAllergy && investigationValuesReportAllergy.length > 0 && investigationValuesReportAllergy
              .filter((f) => f.DeptPageNumber === departmentPageNumber)
              .map((item, index) => (
                <React.Fragment key={index}>
                  {/* Heading row for the first item */}
                  {index === 0 && (
                    <tr className="heading" style={{ height: '0.03125in' }}>
                      {/* <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', whiteSpace: 'nowrap' }} >
                        Investigation
                      </td>
                      <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', whiteSpace: 'nowrap' }} >
                        Observed Value
                      </td>
                      <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', whiteSpace: 'nowrap' }} colSpan={3}>
                        Unit
                      </td>
                      <td style={{ fontWeight: 'bold', textDecoration: 'underline', padding: '10px', whiteSpace: 'nowrap' }} colSpan={4}>
                        Biological Reference Interval
                      </td> */}
                    </tr>
                  )}

                  {/* Content row based on conditions */}
                  {item.InvestigationID == null || item.InvestigationID <= 0 ? (
                    <tr style={{ height: '0.23397in' }}>
                      <td colSpan="4" style={{ border: 'none', padding: '1pt 2pt', verticalAlign: 'top', paddingLeft: '26px' }}>
                        <span
                          style={{ fontWeight: 'bold', verticalAlign: 'top' }}
                          dangerouslySetInnerHTML={{
                            __html: `${item.Name} `
                          }}
                        />
                        <br />
                        <span style={{ fontSize: '9pt' }}>

                          {(!item.SampleName || item.SampleName === "")
                            ? (!item.MethodName || item.MethodName === "")
                              ? ""
                              : "("
                            : `(${item.SampleName}`
                          }

                          {(!item.SampleName || !item.MethodName || item.MethodName === "" || item.SampleName === "")
                            ? ""
                            : ","
                          }

                          {(!item.MethodName || item.MethodName === "")
                            ? (!item.SampleName || item.SampleName === "")
                              ? ""
                              : ")"
                            : `${item.MethodName})`
                          }

                          {
                            item.IsRejected === "Y"
                              ? `<br/>* Result Invalidated <br/>${item.Description}`
                              : ""
                          }
                          {
                            item.Iswithheld === "Y"
                              ? `<br/>* Result hold <br/>${item.Description}`
                              : ""
                          }
                        </span>
                      </td>
                    </tr>
                  ) : item.PatientvisiId == null &&
                    item.InvestigationID == null &&
                    item.PatternID == null ||
                    item.OutputInvestigationCode !== 'IGE' ? (
                    <tr>
                      <td style={{ padding: "1pt 2pt", verticalAlign: "top", paddingLeft: '26px' }}>
                        <span style={{ fontWeight: "bold", verticalAlign: "top" }}
                          dangerouslySetInnerHTML={{
                            __html: `${item.Name} `
                          }} />

                      </td>
                      <td style={{ padding: "1pt 2pt", textAlign: "left" }} colSpan="3">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: item.IsAbnormal === "A" || item.IsAbnormal === "L" || item.IsAbnormal === "P"
                              ? `<b><u>${item.PatternID === 2 || item.PatternID === 1 && item.Result.trim().includes(",")
                                ? item.Result.trim().replace(",", " (") + ")"
                                : item.Result}${item.RetestRecheck ? ` ${item.RetestRecheck}` : ""}</u></b>`
                              : `${item.PatternID === 2 || item.PatternID === 1 && item.Result.trim().includes(",")
                                ? item.Result.trim().replace(",", " (") + ")"
                                : item.Result}${item.RetestRecheck ? ` ${item.RetestRecheck}` : ""}`,
                          }}
                        />
                      </td>
                    </tr>
                  ) : item.OutputInvestigationCode === 'IGE' ? (
                    <tr style={{ height: '0.23396in' }}>
                      <td style={{ padding: '1pt 2pt', border: 'none', verticalAlign: 'top', paddingLeft: '26px' }}>
                        <span
                          style={{ fontWeight: 'bold', verticalAlign: 'top' }}
                          dangerouslySetInnerHTML={{
                            __html: `${item.Name}`
                          }}
                        />
                        <br />
                        <span style={{ fontSize: '9pt' }}>
                          {
                            (!item.SampleName || item.SampleName === "")
                              ? (!item.MethodName || item.MethodName === "")
                                ? ""
                                : "("
                              : `(${item.SampleName}`
                          }
                          {
                            (!item.SampleName || !item.MethodName || item.MethodName === "" || item.SampleName === "")
                              ? ""
                              : ","
                          }
                          {
                            (!item.MethodName || item.MethodName === "")
                              ? (!item.SampleName || item.SampleName === "")
                                ? ""
                                : ")"
                              : `${item.MethodName})`
                          }
                          {
                            item.IsRejected === "Y"
                              ? `<br/>* Result Invalidated <br/>${item.Description}`
                              : ""
                          }
                          {
                            item.Iswithheld === "Y"
                              ? `<br/>* Result hold <br/>${item.Description}`
                              : ""
                          }
                        </span>
                      </td>
                      <td style={{ padding: "1pt 2pt", textAlign: "left", border: "none", verticalAlign: "top" }}>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: item.IsAbnormal === "A" || item.IsAbnormal === "L" || item.IsAbnormal === "P"
                              ? `<b><u>${item.PatternID === 2 || (item.PatternID === 1 && item.Result.trim().includes(",")) ? item.Result.trim().replace(",", " (") + ")" : item.Result}${item.RetestRecheck ? ` ${item.RetestRecheck}` : ""}</u></b>`
                              : `${item.PatternID === 2 || (item.PatternID === 1 && item.Result.trim().includes(",")) ? item.Result.trim().replace(",", " (") + ")" : item.Result}${item.RetestRecheck ? ` ${item.RetestRecheck}` : ""}`
                          }}
                        />
                      </td>

                      <td style={{ padding: "1pt 2pt", border: "none", verticalAlign: "top" }}>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: item.Units && item.Units.trim() !== "" ? item.Units : (item?.InvestigationID != null && item?.InvestigationID != "" ? "" : "")
                          }}
                        />
                      </td>

                      <td style={{ padding: "1pt 2pt", border: "none" }}>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: item.ReferenceRange && item.ReferenceRange.trim() !== "" ? item.ReferenceRange : (item.InvestigationID && item.InvestigationID !== "" ? "" : "")
                          }}
                        />
                      </td>
                    </tr>
                  ) : null}

                  {!item.MedicalRemarks || item.MedicalRemarks.trim() != "" && (
                    <tr>
                      <td colSpan={5} style={{ paddingLeft: '26px', paddingRight: '2pt', fontSize: '9pt' }}>
                        Medical Remarks: {item.MedicalRemarks}
                      </td>
                    </tr>
                  )}

                  {/* Tabular Interpretation */}
                  {item.Notes?.trim() && item.OutputInvestigationCode === 'IGE' && (
                    <TabluarInterpretationMultiColumnNew
                      colSpan={8}
                      style={{ paddingLeft: '30px', fontSize: '1px !important' }}
                      object={convertInterpretationTo(
                        interpretationList.filter((t) => t.invId === item.InvestigationID)
                      )}
                    />
                  )}
                </React.Fragment>
              ))}

            <tr>
              <td colSpan={10} style={{ paddingLeft: '26px' }}>
                <table>
                  <tr>
                    <td style={{ fontSize: "10pt" }}>
                      <p style={{ fontWeight: "bold", }}>
                        INTERPRETATION OF IMMUNOCAP SPECIFIC IgE TEST RESULTS
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "10pt", padding: '10px', }}>
                      1. Individual allergens are reported as Quantitative.Cut-off of quantitative result is 0.10 (kUA/L)
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: "10pt", padding: '10px', wordWrap: 'break-word' }}>
                      2. A general model for interpretation of IgE antibody levels in relation to clinical symptoms and should also be correlated with following factor. Age,Type of sensitizing allergens,Degree of atopy,Previous symptoms,Allergen Load,Other triggering factors.
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td colSpan={10} style={{ paddingLeft: '26px' }}>
                <table style={{ width: "100%", border: "solid 1px", }}>
                  <tr style={{ fontSize: "10pt", textAlign: "left" }}>
                    <td
                      style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }}>
                      <strong>RESULT ( kUA/L)</strong>
                    </td>
                    <td colSpan={2} style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }}>
                      <strong>SPECIFIC IGE LEVEL</strong>
                    </td>
                    <td colSpan={2} style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      <strong>SYMPTOM</strong>
                    </td>
                  </tr>
                  <tr style={{ fontSize: "10pt", textAlign: "left" }}>
                    <td style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      {"<0.1"}
                    </td>
                    <td colSpan={2} style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      <p>Undetectable</p>
                    </td>
                    <td colSpan={2} style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      <p>Unlikely</p>
                    </td>
                  </tr>
                  <tr style={{ fontSize: "10pt", textAlign: "left" }}>
                    <td style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      {"0.1 - 0.5"}
                    </td>
                    <td colSpan={2} style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      <p>Very low</p>
                    </td>
                    <td colSpan={2} style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }}  >
                      <p>Uncommon</p>
                    </td>
                  </tr>
                  <tr style={{ fontSize: "10pt", textAlign: "left" }}>
                    <td style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }}  >
                      {"0.5 - 2.0"}
                    </td>
                    <td colSpan={2} style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      <p>Low</p>
                    </td>
                    <td colSpan={2} style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      <p>Low</p>
                    </td>
                  </tr>
                  <tr style={{ fontSize: "10pt", textAlign: "left" }}>
                    <td style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      {"2.0 - 15.0"}
                    </td>
                    <td colSpan={2} style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }}  >
                      <p>Moderate</p>
                    </td>
                    <td colSpan={2} style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      <p>Common</p>
                    </td>
                  </tr>
                  <tr style={{ fontSize: "10pt", textAlign: "left" }}>
                    <td style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      {"15.0 - 50.0"}
                    </td>
                    <td colSpan={2} style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      <p>High</p>
                    </td>
                    <td colSpan={2} style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      <p>High</p>
                    </td>
                  </tr>
                  <tr style={{ fontSize: "10pt", textAlign: "left" }}>
                    <td style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      {">50"}
                    </td>
                    <td colSpan={2} style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      <p>Very high</p>
                    </td>
                    <td colSpan={2} style={{ width: "2.48821in", border: "solid 1px", padding: "2pt", }} >
                      <p>Very high</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </Page >
        </React.Fragment>
      )}
    </>
  )
}
export async function getServerSideProps(context) {
  try {
    const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
    const [patientDetails, barcode] = await Promise.all([
      getPatientBiographyNew(pVisitId, orgId),
      getBarcode(pVisitId, orgId)
    ])
    let reportTemplate = []
    let accession = () => accessionNumber
    const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
    const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
    if (accession().length > 0) {
      let [investigationValuesReportAllergy, ...imageSourceResponses] = await Promise.all([
        getInvestigationValuesReportAllergy(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
      let accessionNumbers = accession()
      const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
      const interpretation = investigationValuesReportAllergy.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
      { id: e.grpid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.grpid, "GRP") }]).flat()
        .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
      let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
      const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
      let interpretationList = interpretationRes.flat()
      let departmentPageNumber = investigationValuesReportAllergy && investigationValuesReportAllergy.length > 0 ?
        investigationValuesReportAllergy.map(item => item?.DeptPageNumber).filter((value, index, self) => value !== undefined && self.indexOf(value) === index)
        : [];
      let image = handleImage(stationary, orgs)

      return {
        props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, accessionNumbers, imageSourceResponses, investigationValuesReportAllergy, imageSource, departmentPageNumber, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
      };
    } else {
      return {
        props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departmentPageNumber: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
      };
    }
  } catch (e) {
    return {
      props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departmentPageNumber: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
    };
  }
}