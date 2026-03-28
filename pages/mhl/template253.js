import { Page } from "@/components/mhl/page"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { convertInterpretationTo, handleImage } from "@/utils/utils"
import { getInvestigationValuesReport } from "@/services/template253-service"
import React from "react"
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new"

/**
 *
 * template No   : 253
 * template name : InvestigationValuesCommonHLA_Myeloid
 *
 */
const TEMPLATE_ID = 253;
export default function Template253({ investigationvaluesreportHLA, pVisitId, orgId, requiredData, patientDetails, barcode, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary, methodNameAndSample }) {
  return (
    <>
      <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>

        {investigationvaluesreportHLA && investigationvaluesreportHLA.length > 0 && investigationvaluesreportHLA.map((item, index) =>
          index == 0 &&
          <React.Fragment key={index}>
            {<tr style={{ fontSize: "12pt" }} key={index}>
              <td style={{ border: 'none', padding: '2pt' }} colSpan={12}>
                <table colSpan={12}>
                  <tr style={{ fontSize: "12pt" }} key={index}>
                    <td style={{ border: 'none', padding: '2pt' }} colSpan={2}>
                      {(item.IsNabl == 0 && item.Paths) ? (
                        <img src={item.Paths} alt=""
                          style={{
                            width: '0.24447in',
                            height: '0.23489in',
                            objectFit: 'contain',
                            border: 'none'
                          }} />
                      ):<div style={{width: '0.24447in'}}/>}
                    </td>

                    <td className="top-header" style={{ height: '0.23489in', textAlign: 'center', fontFamily: 'Times New Roman, Times, serif', fontSize: '12pt' }} colSpan={3}>
                      <strong >
                        {(investigationvaluesreportHLA[0]?.OutputGroupingCode === "HLAF9" ? <>{item.NAME}</> : item.NAME)}
                      </strong>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>}

          </React.Fragment>
        )}
        {investigationvaluesreportHLA && investigationvaluesreportHLA.length > 0 && investigationvaluesreportHLA.map((item, index) =>
          <React.Fragment key={index}>
            {!(item.MethodName === "" || item.MethodName === null) ?
              (<tr style={{ fontSize: "10pt" }} key={index}>
                <td colSpan={12} style={{ height: '0.23489in' }}>
                  <table>
                    <tr style={{ fontSize: "10pt" }} key={index}>
                      <td colSpan={12} style={{ height: '0.23489in', fontWeight: 'bold' }}>
                        {item.OutputGroupingCode === "HLAF13" && item.MethodName !== ""
                          ? `(${item.MethodName})`
                          : item.OutputGroupingCode === "HLAF9"
                            ? ""
                            : (!item.MethodName || item.MethodName === "")
                              ? ""
                              : `METHOD: ${item.MethodName.toUpperCase()}`}
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>) : null}
            {((item.NAME === "NAME OF DONOR:" || item.NAME === "RELATION:" || item.NAME === "DIAGNOSIS:" || item.NAME === "AGE:" || item.NAME === "GENDER:")) ?
              (<tr style={{ fontSize: "10pt" }} key={index}>
                <td colSpan={12} style={{ height: '0.23489in',paddingLeft:'26px' }}>
                  {item.NAME
                    .replace("NAME OF DONOR:", "Name of Donor:")
                    .replace("RELATION:", "Relation:")
                    .replace("DIAGNOSIS:", "Diagnosis:")
                    .replace("AGE:", "Age:")
                    .replace("GENDER:", "Gender:")
                    + " "}
                  {(item.IsAbnormal === "A" || item.IsAbnormal === "L" || item.IsAbnormal === "P") ? (
                    <>
                      {(!item.RetestRecheck || item.RetestRecheck === "") ? (
                        <b><u>
                          {((item.PatternID === 2 || item.PatternID === 1) && item.Result.trim().includes(","))
                            ? item.Result.trim().replace(",", " (") + ")"
                            : item.Result}
                        </u></b>
                      ) : (
                        <b><u>
                          {((item.PatternID === 2 || item.PatternID === 1) && item.Result.trim().includes(","))
                            ? item.Result.trim().replace(",", " (") + ")"
                            : item.Result}
                          {item.RetestRecheck}
                        </u></b>
                      )}
                    </>
                  ) : (
                    <>
                      {(!item.RetestRecheck || item.RetestRecheck === "") ? (
                        <>
                          {((item.PatternID === 2 || item.PatternID === 1) && item.Result.trim().includes(","))
                            ? item.Result.trim().replace(",", " (") + ")"
                            : item.Result}
                        </>
                      ) : (
                        <>
                          {((item.PatternID === 2 || item.PatternID === 1) && item.Result.trim().includes(","))
                            ? item.Result.trim().replace(",", " (") + ")"
                            : item.Result}
                          {item.RetestRecheck}
                        </>
                      )}
                    </>
                  )}
                </td>
              </tr>) : null}
          </React.Fragment>
        )}
        <tr style={{ fontSize: "10pt" }}>
          <td colSpan={12} style={{ height: '0.23489in', textAlign: 'center' ,paddingLeft:'26px'}}>
            <table>
              <tr style={{ fontSize: "10pt" }}>
                <td colSpan={2} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  <strong> TEST</strong>
                </td>
                <td colSpan={3} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  <strong> Result of Cross Match</strong>
                </td>
              </tr>

              {investigationvaluesreportHLA && investigationvaluesreportHLA.length > 0 && investigationvaluesreportHLA.map((item, index) =>
                <>
                  {(item.NAME === "HLA B CELL FCXM (ANTI HLA CLASS II – IGG)" || item.NAME === "HLA T CELL FCXM (ANTI HLA CLASS I – IGG)") ?
                    (<tr style={{ fontSize: "10pt" }} key={index}>
                      <td colSpan={2} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px',paddingLeft:'26px' }}>
                        <div dangerouslySetInnerHTML={{ __html: `${item.NAME}` }} />
                      </td>


                      <td colSpan={2} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                        {["A", "L", "P"].includes(item.IsAbnormal) ? (
                          <>
                            {item.RetestRecheck == null || item.RetestRecheck.trim() === "" ? (
                              <b><u>
                                {(item.PatternID === 2 || item.PatternID === 1) && item.Result && item.Result.trim().includes(",") ? (
                                  item.Result.trim().replace(",", " (") + ")"
                                ) : (
                                  item.Result
                                )}
                              </u></b>
                            ) : (
                              <b><u>
                                {(item.PatternID === 2 || item.PatternID === 1) && item.Result && item.Result.trim().includes(",") ? (
                                  item.Result.trim().replace(",", " (") + ")"
                                ) : (
                                  item.Result
                                )}{" "}
                                {item.RetestRecheck}
                              </u></b>
                            )}
                          </>
                        ) : (
                          <>
                            {item.RetestRecheck == null || item.RetestRecheck.trim() === "" ? (
                              (item.PatternID === 2 || item.PatternID === 1) && item.Result && item.Result.trim().includes(",") ? (
                                item.Result.trim().replace(",", " (") + ")"
                              ) : (
                                item.Result
                              )
                            ) : (
                              <>
                                {(item.PatternID === 2 || item.PatternID === 1) && item.Result && item.Result.trim().includes(",") ? (
                                  item.Result.trim().replace(",", " (") + ")"
                                ) : (
                                  item.Result
                                )}{" "}
                                {item.RetestRecheck}
                              </>
                            )}
                          </>
                        )}
                      </td>
                    </tr>) : null}
                </>
              )}
            </table>
          </td>
        </tr>
        {/* <tr style={{ height: '0.13489in' }}></tr> */}
        {/* <tr style={{ fontSize: "12pt" }}></tr> */}
        {investigationvaluesreportHLA && investigationvaluesreportHLA.length > 0 && investigationvaluesreportHLA.map((item, index) =>
          <>
            {item.NAME === "RESULTS" ?
              (<tr style={{ fontSize: "10pt" }} key={index}>
                <td colSpan={12} style={{ padding: '4pt',paddingLeft:'26px' }}>
                  <span dangerouslySetInnerHTML={{
                    __html: `<b>${item.NAME}</b>: ${["A", "L", "P"].includes(item.IsAbnormal) ? `<b><u>${(item.PatternID === 2 || item.PatternID === 1) && item.Result?.trim().includes(",")
                      ? item.Result.trim().replace(",", " (") + ")"
                      : item.Result
                      }${!item.RetestRecheck || item.RetestRecheck.trim() === "" ? "" : " " + item.RetestRecheck}</u></b>`
                      : `${(item.PatternID === 2 || item.PatternID === 1) && item.Result?.trim().includes(",")
                        ? item.Result.trim().replace(",", " (") + ")"
                        : item.Result
                      }${!item.RetestRecheck || item.RetestRecheck.trim() === "" ? "" : " " + item.RetestRecheck}`}`
                  }} />
                </td>
              </tr>) : null}
          </>
        )}
        {/* <tr style={{ height: '0.03489in' }}></tr> */}
        <tr>
          <td colSpan={12} style={{ height: '0.03489in',paddingLeft:'26px' }}>
            <strong>Test Information:</strong>
            <p>Instrument: BD FACS Canto II</p>
            <p>Software: BD FACS CANTO II/BD FACS DIVA,8-Colour flow cytometry</p>
            <p>Method: Immunophenotyping by flow cytometry (Mononuclear cell separation, wash & stain)</p>
            <p>Gating Strategy: CD45 vs. SSC & CD3 vs. CD</p>
            <p>Sample type: Test performed on serum & whole blood.</p>
            <p>
              <br />
              <strong>Interpretation of Results :</strong>
              The FCXM is performed by incubating donor’s cells with patient’s serum. If Donor specific antibodies (DSA) are present in the patient’s serum, they will bind to HLA molecules expressed on the donor’s cells. Assessment of bound DSA is performed by the addition of a fluorescein isothiocyanate (FITC) - conjugated anti-human IgG. The fluorescence intensity emitted is proportional to the amount of DSA bound to the cells.
            </p>
          </td>
        </tr>
        <tr style={{ fontSize: "10pt" }}>
          <td colSpan={12} style={{ height: '0.03489in', textAlign: 'center',paddingLeft:'26px' }}>
            <table>
              <tr style={{ fontSize: "10pt" }} ></tr>
              <tr>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  T cell Cross Match (Class I)
                </td>
                <td colSpan={1} style={{ height: '0.23489in', border: '1px solid', textAlign: 'center', padding: '10px' }}>
                  B cell Cross Match (Class II)
                </td>
                <td colSpan={4} style={{ height: '0.23489in', border: '1px solid', textAlign: 'center', padding: '10px' }}>
                  Interpretation
                </td>
              </tr>
              <tr>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  Negative
                </td>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  Negative
                </td>
                <td colSpan={4} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  No DSA or low levels
                </td>
              </tr>
              <tr>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  Positive
                </td>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  Positive
                </td>
                <td colSpan={4} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  DSA to Class I or Class I & Class II
                </td>
              </tr>
              <tr>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  Negative
                </td>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  Positive
                </td>
                <td colSpan={4} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  DSA to Class II or low level of Class I
                </td>
              </tr>
              <tr>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  Positive
                </td>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  Negative
                </td>
                <td colSpan={4} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  Non HLA antibody or HLA-C*
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td colSpan={12} style={{ height: '0.23489in' ,paddingLeft:'26px'}}>
            *observed in selected cases
          </td>
        </tr>
        <tr>
          <td colSpan={12} style={{ height: '0.23489in' }}>
            <strong style={{ paddingLeft: '20px' }}>Remark:</strong>
            <ol>
              <li>Results must be correlated with clinical, sensitizing event, therapeutic & other laboratory investigations including  other cross match test, Single antigen bead assay (SAB) wherever necessary. Like CDC cross match, flow cytometry cross match should not be reviewed in isolation.</li>
              <li>A negative CDC cross match and positive flow cytometry cross match can be because of following reasons a)Low titres of DSA b)Low expression of antigen on cell surface. c) Non-complement fixing antibodies.</li>
              <li>Flowcytometry Cross match is very sensitive test, it detects Comlilementing fixing & Non- comlilement fixing anti HLA Class I & Class II IgG antibodies.</li>
              <li>In view of Fluctuation in Anti-HLA antibody levels, it is recommended to carry out final cross match 48 hrs. before Transplant.</li>
              <li>The Laboratory is reslionsible for only diagnostic results of samples received & are not liable for source identification of samples.</li>
              <li>The criteria defined for interpretation of cutoff values is lab defined & specific to Metropolis labs, derived based on the reference mentioned in the ASHI Manual, Volume 2. Cut - off equal to 2 times the standard deviation of mean of the median channel values</li>
            </ol>
          </td>
        </tr>
        {/* <tr style={{ fontSize: "10pt" }} ></tr> */}
        <tr style={{ fontSize: "10pt" }}>
          <td colSpan={18} style={{ height: '0.23489in', paddingLeft: '20pt' }}>
            <table >
              <tr>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '20px' }}>
                  RESULT
                </td>
                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px' }}>
                  CUT-OFFs
                </td>
                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px' }}>
                  REMARKS
                </td>
              </tr>
              <tr>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  T Cells
                </td>
                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px' }}>
                  {`Less than 2SD (< 30)`}
                </td>
                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px' }}>
                  Negative
                </td>
              </tr>
              <tr>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  T Cells
                </td>
                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px' }}>
                  {`Between 2SD-3SD (30 - 45)`}
                </td>
                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px' }}>
                  Weak-Positive
                </td>
              </tr>
              <tr>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  T Cells
                </td>
                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px' }}>
                  {`More than 3SD (> 45)`}
                </td>
                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px' }}>
                  Positive
                </td>
              </tr>
              <tr>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  B Cells
                </td>
                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px' }}>
                  {`Less than 2SD (< 111)`}
                </td>
                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px' }}>
                  Negative
                </td>
              </tr>
              <tr>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  B Cells
                </td>
                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px' }}>
                  {`Between 2SD-3SD (111 - 167)`}
                </td>
                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px' }}>
                  Weak positive
                </td>
              </tr>
              <tr>
                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                  B Cells
                </td>
                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px' }}>
                  {`More than 3SD (> 167)`}
                </td>
                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px' }}>
                  Positive
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr style={{ fontSize: "10pt", height: '0.23489in' }}></tr>
        <tr>
          <td colSpan={12} style={{ height: '0.23489in' }}>
            <strong style={{ paddingLeft: '20px' }}>Limitation of assay:</strong>
            <ol>
              <li>This assay is not designed to detect IgA & IgM HLA Antibodies.</li>
              <li>Patients having non-specific immunoglobulin binding to Fc receptors, non-HLA autoantibodies, Patients on IvIg and  therapeutic antibodies used for immunosuppressive induction therapy, such as rituximab (anti-CD20), daclizumab (anti-CD25), alemtuzumab (antiCD52), and anti-thymocyte globulin, can all lead to false-positive FCXM results while  in absence of Donor specific HLA antibodies. Hence, positive results should be correlated with therapeutic history.</li>
              <li>Like the CDC-XM, FCXM cannot differentiate between for HLA and Non - HLA antibodies.</li>
            </ol>
          </td>
        </tr>

        {/* <tr style={{ fontSize: "10pt" }} ></tr> */}

        <tr>
          <td colSpan={12} style={{ height: '0.23489in' }}>
            <strong style={{ paddingLeft: '20px' }}>References:</strong>
            <ol>
              <li>Charles W. Hamrick and Lauralyann K. Lebeck - Flowcytometric T & B cell cross matching. ASHI Manual - 4th Edition.</li>
              <li>Chughtai SA, Ajay SK, Halawa A (2017) Interpretation of Crossmatch reports in a patient with Lupus Nephritis. Arch Organ Transplant 2(1): 023-029.</li>
              <li>Jaramillo A, Ramon DS, Stoll ST. Technical Aspects of Crossmatching in Transplantation. Clin Lab Med. 2018 Dec;38(4):579-593. doi: 10.1016/j.cll.2018.07.002. Epub 2018 Oct 5. PMID: 30420054.</li>
              <li>Gunawansa N, Rathore R, Sharma A, et al. (2017) Crossmatch Strategies in Renal Transplantation: A Practical Guide for the Practicing Clinician. J Transplant Surg 1(1):8-15.</li>
            </ol>
          </td>
        </tr>

        {investigationvaluesreportHLA && investigationvaluesreportHLA.length > 0 && investigationvaluesreportHLA.reduce((acc, current) => {
          if (!acc.some(item => item.Groupid == current.Groupid)) {
            acc.push(current);
          }
          return acc;
        }, []).map((item, index) =>
          <tr style={{ fontSize: "10pt" }} key={index}>
            <td>
            <TabluarInterpretationMultiColumnNew colSpan={12} style={{ paddingLeft: '30px' }} key={index} object={convertInterpretationTo(interpretationList.filter(t => t.grpId === item.Groupid))} />
            </td>
          </tr>
        )}

      </Page>
    </>
  )
}

export async function getServerSideProps(context) {
  try {
    const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
    const [patientDetails, barcode] = await Promise.all([
      getPatientBiographyNew(pVisitId, orgId),
      getBarcode(pVisitId, orgId),
    ]);
    let reportTemplate =[]
    let TEMPLATE_ID = templateId;
    let accession = () => accessionNumber
    const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
    const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
    if (accession().length > 0) {
      const [investigationvaluesreportHLA, ...imageSourceResponses] = await Promise.all([
        getInvestigationValuesReport(pVisitId, orgId, TEMPLATE_ID, accession()),
        ...imageSourcePromises])
      let accessionNumbers = accession()
      const interpretation = investigationvaluesreportHLA.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") }, { id: e.Groupid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.Groupid, "GRP") }]).flat().filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
      const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
      let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
      const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([
        getCommonInvStatusForDraft(pVisitId, orgId, accession()),
        getCommonTemplateForORGS(pVisitId, orgId, 4),
        getPendingListPendingItems(pVisitId, orgId), ...interpretation])
      let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
      let departments = []
      let image = handleImage(stationary, orgs)

      return {
        props: { investigationvaluesreportHLA, reportTemplate, pVisitId, orgId, patientDetails, barcode, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
      };
    } else {
      return { props: { reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
  } catch (error) {
    console.error('Error in getServerSideProps:', error);
    return { props: { reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
  }
}
