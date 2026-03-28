import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import { PageWithoutTable } from "@/components/mhl/pageWithoutTable"
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column"
import Tr from "@/components/mhl/table-row"
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiography, getPatientBiographyNew } from "@/services/mhl-service"
import { getMolecularBiologyRandDReportValues, getMolecularBiologyValuesCodeName, getMolecularBiologyValuesInoderableDataset3, getresulttrends_covidtDataset1 } from "@/services/molbiotest"
import { getMethodNameAndSample, getRandDReportValues } from "@/services/p2694"
import { getPendingListPendingItems } from "@/services/pending-list"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"
// template No   : 68
// template name : MolBiotest4

export default function Template68(
{accessionData}) {

    return (
        <>
        {accessionData && accessionData?.length > 0 && accessionData.map((accessionDataItem, aIndex) =>

        <Page key={aIndex} templateId={68} data={accessionDataItem.patientDetails.length > 0 ? accessionDataItem.patientDetails[0] : []} barcode={accessionDataItem.barcode} image={""} orgs={accessionDataItem.orgs} pVisitId={accessionDataItem.pVisitId} inv={accessionDataItem.imageSource} bgImage={accessionDataItem.image} imageData={accessionDataItem.orgs} draftStatus={accessionDataItem.draftStatus} nablData={accessionDataItem.nablData} noHeader stationary={accessionDataItem.stationary}>
            {accessionDataItem?.groupNameFish && accessionDataItem?.groupNameFish.length > 0 &&
                <Tr colSpan={4}>
                    <div style={{ display: 'flex', width: '6.92133in', height: '0.23941in', position: '', zIndex: 26, borderStyle: 'none', marginBottom: '5px', verticalAlign: 'middle' }}>


                        <div style={{ width: '0.24447in', borderStyle: 'none' }}>
                            <Nabl item={accessionDataItem?.groupNameFish[0]} />
                        </div>


                        <div style={{ padding: '2pt', border: 'none', width: '6.67686in', }}>

                            <div style={{ fontSize: '11pt', fontWeight: 'bold', verticalAlign: 'middle' }} className="fw-bold top-header ps-2" dangerouslySetInnerHTML={{ __html: `${accessionDataItem?.groupNameFish[0]?.NAME}` }} />


                        </div>
                    </div>

                </Tr>
            }
            {accessionDataItem?.methodNameAndSample && accessionDataItem?.methodNameAndSample.length > 0 && accessionDataItem?.methodNameAndSample.map((item, index) =>
                !(item?.MethodName === " ") &&
                <tr key={index}>
                    <td colSpan={4} >
                        <div style={{ display: 'flex', paddingLeft: '30px' }}>
                            <div style={{
                                // position: 'absolute',
                                // top: '0.30659in',
                                // left: '0.30772in',
                                // height: '0.01042in',
                                width: '2.65966in',
                                // zIndex: 3,
                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                // paddingTop: '2pt',
                                // paddingBottom: '2pt',
                                border: 'none'
                            }}>
                                <p style={{ fontWeight: 'bold' }}>
                                    Test Principle
                                </p>
                            </div>
                            <div style={{
                                // position: 'absolute',
                                // top: '0.30659in',
                                // left: '2.96738in',
                                // height: '0.03461in',
                                width: '0.16722in',
                                // zIndex: 4,
                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none',
                                textAlign: 'left'
                            }}>
                                <p style={{
                                    fontFamily: 'Trebuchet MS',
                                    fontSize: '9pt',
                                    fontWeight: 'bold',
                                    margin: 0
                                }}>
                                    :
                                </p>
                            </div>
                            <div style={{
                                // position: 'absolute',
                                // top: '0.30556in',
                                // left: '3.16238in',
                                // height: '0.03564in',
                                width: '3.92755in',
                                // zIndex: 2,
                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none',
                                textAlign: 'left'
                            }}>
                                <p style={{ marginTop: '0' }}>
                                    {item?.MethodName}
                                </p>
                            </div>
                        </div>
                    </td>
                </tr>
            )}
            {/* tablix 3 */}
            <Tr colSpan={4}>
                {accessionDataItem?.molecularBiologyValuesInoderableDataset3 && accessionDataItem?.molecularBiologyValuesInoderableDataset3.length > 0 && accessionDataItem?.molecularBiologyValuesInoderableDataset3.map((item, index) =>
                    <div key={index} style={{
                        // position: 'absolute',
                        // top: '0.36121in',
                        // left: '0.06325in',
                        // height: '0.26703in',
                        width: '6.6708in',
                        // zIndex: 5,
                        border: 'none',
                        paddingLeft: '30px',
                        paddingBottom: '5px'

                    }}>
                        {/* Row 1 */}
                        <div style={{ display: 'flex' }}>
                            {/* Column 1 - Image */}
                            <div>
                                <Nabl item={item} />
                            </div>

                            {/* Column 2 - Name */}
                            <div style={{
                                width: '2.65966in',
                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                // paddingTop: '2pt',
                                // paddingBottom: '2pt',
                                border: 'none',
                                fontWeight: 'bold'
                            }}>
                                {item.Name}
                            </div>

                            {/* Column 3 - Colon */}
                            <div style={{
                                width: '0.195in',
                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                // paddingTop: '2pt',
                                // paddingBottom: '2pt',
                                fontWeight: 'bold',
                                border: 'none'
                            }}>
                                :
                            </div>

                            {/* Column 4 - Value */}
                            <div style={{
                                width: '3.5in',
                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2.5pt',
                                // paddingBottom: '2pt',
                                border: 'none', lineHeight: '1.2'
                            }}>
                                {item.Value}
                            </div>

                        </div>


                    </div>
                )}
            </Tr>

            {/* textbox 17 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                !(item.CodeName === "S0559" || item.CodeName === "S0559_ZM") &&
                <tr key={index}>
                    <td colSpan={4} style={{ display: 'flex' }}>
                        <div style={{
                            // position: 'absolute',
                            // top: '0.66617in',
                            // left: '0.07517in',
                            // height: '0.01042in',
                            width: '0.56719in',
                            zIndex: 16,
                            // paddingLeft: '2pt',
                            // paddingRight: '2pt',
                            // paddingTop: '2pt',
                            // paddingBottom: '2pt',
                            border: 'none',
                            paddingLeft: '10px'
                        }}>
                            <p style={{ fontWeight: 'bold', margin: 0 }}>
                                Result
                            </p>
                        </div>
                        <div style={{
                            // position: 'absolute',
                            // top: '0.65749in',
                            // left: '0.68402in',
                            // height: '0.07979in',
                            width: '0.10115in',
                            zIndex: 17,
                            // paddingLeft: '2pt',
                            // paddingRight: '2pt',
                            // paddingTop: '2pt',
                            // paddingBottom: '2pt',
                            border: 'none',
                            textAlign: 'left'
                        }}>
                            <p style={{
                                fontFamily: 'Trebuchet MS',
                                fontSize: '9pt',
                                fontWeight: 'bold',
                                margin: 0
                            }}>
                                :
                            </p>
                        </div>
                    </td>
                </tr>
            )}

            {/* tablix 1 */}
            <Tr colSpan={4}>
                {/* <table className="table" style={{ width: '100%', borderCollapse: 'collapse', borderSpacing: '0',  paddingLeft:'10px' }}>
                    <tbody> */}
                {accessionDataItem?.randDReportValues && accessionDataItem?.randDReportValues.length > 0 && accessionDataItem?.randDReportValues.map((item, index) =>
                    <React.Fragment key={index}>
                        <div style={{ width: '7.14933in', paddingLeft: '10px', zIndex: 6 }}>
                            {/* Row 1 */}
                            <div style={{ display: 'flex' }}>
                                <div style={{ width: '2.81643in', paddingLeft: '2pt', borderTop: 'solid 1pt', borderBottom: 'solid 1pt', borderLeft: 'solid 1pt' }}>
                                    <b>{item.Name}</b>
                                </div>
                                <div style={{ width: '4.23290in', textAlign: 'center', border: 'solid 1pt', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                    <b> </b>
                                    <b>{item.Value} {item.UOMCode}</b>
                                </div>
                            </div>

                            {/* Row 2 */}
                            {(item.MedicalRemarks != "" && item.MedicalRemarks != null) &&
                                <div style={{ display: 'flex' }}>
                                    <div style={{ width: '7.04933in', padding: '2pt', borderTop: 'solid 1.5pt' }}>
                                        <b dangerouslySetInnerHTML={{
                                            __html:
                                            accessionDataItem.orgId === 242
                                                    ? `<b>Comments:</b> ${item.MedicalRemarks}`
                                                    : `<b>Method:</b> ${item.MedicalRemarks}`
                                        }} />
                                    </div>
                                </div>
                            }
                        </div>
                    </React.Fragment>
                )}
                {/* </tbody>
                </table> */}
            </Tr>

            {/* tablix 17 */}
            {accessionDataItem?.resulttrends_covidtDataset1 && accessionDataItem?.resulttrends_covidtDataset1.length > 0 && accessionDataItem?.resulttrends_covidtDataset1.map((item, index) =>
                <Tr colSpan={4} key={index}>
                    <div style={{ paddingLeft: "10px" }}>
                        <table style={{
                            width: '7.09287in',
                            // position: 'absolute',
                            // top: '0.8475in',
                            // left: '0.07517in',
                            zIndex: 20,
                            borderCollapse: 'collapse'
                        }}>
                            <thead>
                                <tr style={{ height: '0.03125in' }}>
                                    <th colSpan={3} style={{
                                        width: '7.09287in',
                                        padding: '2pt',
                                        fontSize: '11pt',
                                        fontWeight: 'bold',
                                        // border: '1px solid LightGrey',
                                        textAlign: 'left'
                                    }}>
                                        Previous History of SARS-CoV-2(COVID 19) Tests by Real Time RT PCR:
                                    </th>
                                </tr>
                                <tr style={{ height: '0.03125in' }}>
                                    <th style={{
                                        width: '2.36429in',
                                        padding: '2pt',
                                        border: '1px solid LightGrey',
                                        textAlign: 'left'
                                    }}>Visit Date</th>
                                    <th style={{
                                        width: '2.36429in',
                                        padding: '2pt',
                                        border: '1px solid LightGrey',
                                        textAlign: 'left'
                                    }}>Test</th>
                                    <th style={{
                                        width: '2.36429in',
                                        padding: '2pt',
                                        border: '1px solid LightGrey',
                                        textAlign: 'left'
                                    }}>Result</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr key={index} style={{ height: '0.03125in' }}>
                                    <td style={{
                                        padding: '2pt',
                                        border: '1px solid LightGrey',
                                        textAlign: 'left'
                                    }}>{item.Date}</td>
                                    <td style={{
                                        padding: '2pt',
                                        border: '1px solid LightGrey',
                                        textAlign: 'left'
                                    }}>{item.Test}</td>
                                    <td style={{
                                        padding: '2pt',
                                        border: '1px solid LightGrey',
                                        textAlign: 'left'
                                    }}>{item.Result}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </Tr>
            )}

            {/* rectangle 17 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "S8322") &&
                <React.Fragment key={index}>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.10066in' }}>
                                <div>
                                    <p style={{ fontWeight: 'bold', color: '#000000' }}>
                                        Metropolis lab ICMR (Indian Council of Medical Research) registration no.{' '}
                                        <span>{item.Icrnumber}</span>
                                    </p>
                                    <p style={{ fontWeight: 'bold' }}>Interpretation guidelines </p>
                                    <p style={{ fontWeight: 'bold' }}> A.For result as &quot;Positive (DETECTED)&quot;:</p>

                                    <p style={{ fontWeight: 'bold' }}>
                                        1) &quot;Detected&quot; result indicates presence of SARS-CoV-2.
                                    </p>
                                    <p style={{ fontWeight: 'bold' }}>
                                        2) A repeat test of freshly collected specimen may give different result due to the following:
                                    </p>
                                    <ul>
                                        <li style={{ fontWeight: 'normal' }}>
                                            From appearance of symptoms, viral load reduces day by day and one may clear the virus as early as 4.3 days¹.
                                            As viral load reduces during recovery/resolution, the result of repeat testing, even within hours or days, can yield
                                            different results.
                                        </li>
                                        <li style={{ fontWeight: 'normal' }}>
                                            The new sample may have low viral load due to varied shedding of the virus.
                                        </li>
                                    </ul>

                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.10066in' }}>
                                <div>
                                    <p style={{ fontWeight: 'bold' }}>B.For result as &quot;Negative (NOT DETECTED)&quot;:</p>
                                    <p>
                                        1) &quot;Not Detected&quot; result indicates absence of SARS-CoV-2 in the given specimen. However, it does not rule out infection completely and should not be used as the sole basis for making treatment and patient management decisions.
                                    </p>
                                    <p>
                                        2) “Not detected” result may be seen due to –
                                    </p>
                                    <ul>
                                        <li>Test done too early or too late where the viral load is below detection limit.</li>
                                        <li>Improperly collected and stored specimen.</li>
                                        <li>Viral mutations.</li>
                                    </ul>

                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.10066in' }}>
                                <div>

                                    <p style={{ fontWeight: 'bold' }}>Disclaimers:</p>
                                    <p>
                                        1. Sensitivity of this test results depends upon the quality of the sample submitted for testing, stage of infection, type
                                        of the specimen collected for testing, medical history, and clinical presentation.
                                    </p>
                                    <p>
                                        2. A careful consideration of epidemiological factors, stage of infection, clinical history, examination, other relevant
                                        investigation findings, and treatment history should be done when interpreting test results.
                                    </p>

                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.10066in' }}>
                                <div>

                                    <p style={{ fontWeight: 'bold' }}>Patient Instructions:</p>
                                    <ul>
                                        <li>Details of all positive patients will be communicated to Epidemiology Cell whom you are requested to support.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </Tr>
                   
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.10066in' }}>
                                <div>

                                    <p style={{ fontWeight: 'bold' }}>References:</p>
                                    <p>
                                        1. Tao Ai et al. Correlation of Chest CT and RT-PCR Testing in Coronavirus Disease 2019 (COVID-19) in China: A Report of 1014 Cases.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                </React.Fragment>
            )}

            {/* tablix 9 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "G0018") &&
                <React.Fragment key={index}>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '25px' }}>
                            <div style={{ width: "7.02587in" }}>
                                <strong>Result Interpretation:</strong>
                                <div>
                                    <div style={{ display: "flex" }}>
                                        <div style={{ flex: 1, padding: "2pt", border: "solid 1px black", textAlign: "center", fontWeight: "bold" }}>
                                            Triple Repeats
                                        </div>
                                        <div style={{ flex: 1, padding: "2pt", border: "solid 1px black", textAlign: "center", fontWeight: "bold" }}>
                                            Not associated with Androgen Alopecia
                                        </div>
                                        <div style={{ flex: 1, padding: "2pt", border: "solid 1px black", textAlign: "center", fontWeight: "bold" }}>
                                            Associated with Androgen Alopecia
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div style={{ display: "flex" }}>
                                        <div style={{ flex: 1, padding: "2pt", border: "solid 1px black", textAlign: "left" }}>
                                            CAG triple repeats
                                        </div>
                                        <div style={{ flex: 1, padding: "2pt", border: "solid 1px black", textAlign: "center" }}>
                                            &gt; 22
                                        </div>
                                        <div style={{ flex: 1, padding: "2pt", border: "solid 1px black", textAlign: "center" }}>
                                            &lt; 21
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div style={{ display: "flex" }}>
                                        <div style={{ flex: 1, padding: "2pt", border: "solid 1px black", textAlign: "left" }}>
                                            GGC triple repeats
                                        </div>
                                        <div style={{ flex: 1, padding: "2pt", border: "solid 1px black", textAlign: "center" }}>
                                            &gt; 17
                                        </div>
                                        <div style={{ flex: 1, padding: "2pt", border: "solid 1px black", textAlign: "center" }}>
                                            &lt; 16
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.02587in" }}>

                                <div >
                                    <div style={{ display: 'flex' }}>
                                        <div style={{ border: 'none', padding: '2pt' }}>
                                            <ul>
                                                <li style={{ whiteSpace: 'pre-wrap' }}>
                                                    A positive test result is at least 70% likely to experience hair loss.
                                                </li>
                                                <li style={{ whiteSpace: 'pre-wrap' }}>A negative test result would rule out this particular causative factor for hair loss.</li>
                                                <li style={{ whiteSpace: 'pre-wrap' }}>
                                                    In normal individuals, the CAG repeats can range from 6 to 39 and GGC repeats range from 4 to 24.
                                                </li>
                                                <li style={{ whiteSpace: 'pre-wrap' }}>
                                                    Up to 22 repeats (CAG) and 17 repeats (GGC), one is considered to belong to short repeat group, while &gt;22 repeats (CAG) and &gt;17 repeats (GGC), belong to the long repeat group.
                                                </li>
                                                <li style={{ whiteSpace: 'pre-wrap' }}>
                                                    Individuals with short repeats are the most sensitive to the androgenic actions of testosterone leading to hair loss, whereas people having the longest repeats are less sensitive to the androgenic actions of testosterone leading to hair loss.
                                                </li>
                                                <li style={{ whiteSpace: 'pre-wrap' }}>
                                                    This test is most appropriate for men &amp; women 18 years of age or older who are concerned about hair loss or for asymptomatic men &amp; women who have family history of hair loss, as familial inheritance is difficult to predict by observation alone.
                                                </li>
                                            </ul>
                                        </div>
                                        <div style={{ border: 'none', padding: '2pt' }} />
                                        <div style={{ border: 'none', padding: '2pt' }} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                </React.Fragment>
            )}

            {/* textbox 83 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "G0018") &&
                <React.Fragment key={index}>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <p style={{ fontWeight: "bold", color: "#000000" }}>
                                Clinical Background:
                            </p>
                            <p />
                            <ul>
                                <li>
                                    Androgenic alopecia or Male pattern baldness (MPB) is the most common heritable loss of scalp hair.
                                </li>
                                <li>
                                    Current diagnosis of hair loss depends only on visual observation of hair thinning. When hair thinning is visible one has probably lost about 50% of the hair on the scalp. This test helps the doctor to assess the risk for hair loss & can provide one with an early medical intervention prior to visible signs of hair loss.
                                </li>
                                <li>
                                    The probable genetic cause for the hair loss has been found to be high levels of the potent androgen dihydrotestosterone & increased expression of the androgen receptor (AR) gene (Chromosome Xq11-q12). The polymorphic exon 1 CAG(polyglutamine) & GGC(polyglycine) triplet repeat variants in the AR gene have been shown to be associated functionally with MPB.
                                </li>
                            </ul>

                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>

                            <p style={{ fontWeight: "bold", color: "#000000" }}>
                                Note:
                            </p>
                            <p>
                                There could be other genes or factors which could also contribute to Alopecia or MPB.
                            </p>
                            <p style={{ fontWeight: "bold", color: "#000000" }}>
                                Reference:
                            </p>
                            <ul>
                                <li>Nakao et al., 1993. J Clin Endocrinol Metab 77:103-107.</li>
                                <li>Ellis et al., 2001. J Invest Dermatol 116:452-455.</li>
                            </ul>
                        </div>
                    </Tr>
                </React.Fragment>
            )}

            {/* tablix 2 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "H0056" && accessionDataItem.orgId !== 242) &&
                <Tr colSpan={4} key={index}>
                    <div style={{ paddingLeft: '10px', paddingTop: '25px' }}>
                        <table>
                            <tr style={{ height: '0.03125in' }}>
                                <td
                                    colSpan={4}
                                    style={{
                                        // border: '1pt solid LightGrey',
                                        padding: '0',
                                        fontWeight: 'bold',
                                        borderTop: 'none',
                                        borderLeft: 'none',
                                        borderRight: 'none',
                                        // borderBottom: 'solid 1.5pt LightGrey'
                                    }}
                                >
                                    <div>Result Interpretation:</div>
                                </td>
                                {/* <td />
                                    <td /> */}
                            </tr>
                            <tr style={{ height: '0.03125in' }}>
                                <td
                                    style={{
                                        border: 'solid 1pt',
                                        padding: '2pt',
                                        fontWeight: 'bold',
                                        textAlign: 'center',
                                        width: "1.85517in"
                                    }}
                                >
                                    Result (IU/ml)
                                </td>
                                <td
                                    style={{
                                        border: 'solid 1pt',
                                        padding: '2pt',
                                        fontWeight: 'bold',
                                        textAlign: 'center',
                                        width: "1.51179in"
                                    }}
                                >
                                    Log Value
                                </td>
                                <td
                                    style={{
                                        border: 'solid 1pt',
                                        padding: '2pt',
                                        fontWeight: 'bold',
                                        textAlign: 'center',
                                        width: "3.65169in"
                                    }}
                                >
                                    Comments
                                </td>
                            </tr>
                            <tr style={{ height: '0.03125in' }}>
                                <td style={{ border: 'solid 1pt', padding: '2pt', fontWeight: 'normal', textAlign: 'left' }}>
                                    Target Not Detected
                                </td>
                                <td style={{ border: 'solid 1pt', padding: '2pt', fontStyle: 'normal', textAlign: 'center' }}>
                                    Not Applicable
                                </td>
                                <td style={{ border: 'solid 1pt', padding: '2pt', fontWeight: 'normal', textAlign: 'left' }}>
                                    HCV RNA Not Detected
                                </td>
                            </tr>
                            <tr style={{ height: '0.03125in' }}>
                                <td style={{ border: 'solid 1pt', padding: '2pt', fontWeight: 'normal', textAlign: 'left' }}>
                                    Below 15 IU/ml
                                </td>
                                <td style={{ border: 'solid 1pt', padding: '2pt', fontStyle: 'normal', textAlign: 'center' }}>
                                    Below 1.18
                                </td>
                                <td style={{ border: 'solid 1pt', padding: '2pt', fontWeight: 'normal', textAlign: 'left' }}>
                                    HCV RNA Detected, less than 15 HCV RNA IU/ml.
                                </td>
                            </tr>
                            <tr style={{ height: '0.03125in' }}>
                                <td style={{ border: 'solid 1pt', padding: '2pt', fontWeight: 'normal', textAlign: 'left' }}>
                                    &gt; 15 - 100000000
                                </td>
                                <td style={{ border: 'solid 1pt', padding: '2pt', fontStyle: 'normal', textAlign: 'center' }}>
                                    1.18 - 8.00
                                </td>
                                <td style={{ border: 'solid 1pt', padding: '2pt', fontWeight: 'normal', textAlign: 'left' }}>
                                    HCV RNA Detected within the linear range of the assay
                                </td>
                            </tr>
                            <tr style={{ height: '0.03125in' }}>
                                <td style={{ border: 'solid 1pt', padding: '2pt', fontWeight: 'normal', textAlign: 'left' }}>
                                    Above 100000000
                                </td>
                                <td style={{ border: 'solid 1pt', padding: '2pt', fontStyle: 'normal', textAlign: 'center' }}>
                                    Above 8.00
                                </td>
                                <td style={{ border: 'solid 1pt', padding: '2pt', fontWeight: 'normal', textAlign: 'left' }}>
                                    HCV RNA Detected above the linear range of the assay
                                </td>
                            </tr>
                        </table>
                    </div>
                </Tr>
            )}
            {/* textbox 39 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "H0056" && accessionDataItem.orgId !== 242) &&
                <React.Fragment key={index}>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.01226in" }}>
                                <p>
                                    <strong>Note:</strong>
                                </p>
                                <p style={{marginLeft:'12px'}}>
                                1)  For known HCV positive patient on treatment should not consider Target Not Detected result as HCV 
                                Negative.
                                </p>
                                <p style={{marginLeft:'12px'}}>2)  For screening/diagnosis of HCV status, please perform HCV qualitative detection test (test code – H0054).</p>
                                <p style={{marginLeft:'12px'}}>3)  This assay is a quantitative assay used for monitoring patients on therapy and not qualitative assay used 
                                for screening.</p>
                                <p style={{marginLeft:'12px'}}> 4)  Below 15 IU/ml does not indicate that the patient is negative for HCV. It is not advisable to compare viral 
                                loads between two different techniques.</p>
                                {/* <ul>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                        This assay is a quantitative assay used for monitoring patients on therapy and not a Qualitative assay used for screening. Hence a Target Not Detected result should not be considered as HCV Status Negative for the patient.
                                    </li>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                        Please note change in sensitivity and linear range of the assay.
                                    </li>
                                </ul> */}
                                <p>
                                    <strong>Test Details :</strong>
                                    <p>
                                        <strong> Lower Limit of Quantification :</strong> 15 IU/ml
                                    </p>
                                    <p>
                                        <strong> Linear Range :</strong> 15 – 100000000 IU/ml
                                    </p>
                                </p>
                                <p></p>

                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.01226in" }}>

                                <p>
                                    <strong>Clinical Utility:</strong>
                                </p>
                                <ul>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                    Estimate of level of HCV replication at baseline and during treatment.
                                    </li>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                    For monitoring of treatment.
                                    </li>
                                   
                                </ul>

                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.01226in" }}>

                                <p>
                                    <strong>Clinical background:</strong>
                                </p>
                                <ul>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                    HCV infection is one of the most common causes of chronic liver disease, accounting for 60-70% of all chronic hepatitis.
                                    </li>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                    Acute HCV infection is often asymptomatic, or associated with non-specific symptoms, and usually goes
                                    undiagnosed. However, 60% to 85% of patients develop chronic infection, which is associated with increased risk of cirrhosis, end-stage liver disease, and hepatocellular carcinoma.
                                    </li>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                    Detection and quantitation of HCV RNA is an important component of diagnosis and treatment monitoring.
                                    </li>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                    The Hepatitis C virus RNA Quantitative real time PCR is a sensitive assay and may be used to document active infection in individuals with reactive HCV antibody EIA results, in immunocompromised patients.
                                    </li>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                    Infants with suspected infection.
                                    </li>
                                </ul>


                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.01226in" }}>
                                <p>
                                    <strong>Limitation of Assay:</strong>
                                </p>
                                <ul>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                    PCR is a highly sensitive technique; common reasons for paradoxical results are contamination during specimen collection, selection of inappropriate specimen and inherent PCR inhibitors in the sample.
                                    </li>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                    Confirmed HCV cases may have viral load below this detection range.Hence the results Below 15 IU/ml do not indicate that the patient is negative for HCV.
                                    </li>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                    All the results should always be correlated by clinical status and history of the patients.

                                    </li>
                                </ul>

                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.01226in" }}>

                                <p>
                                    <strong>References:</strong>
                                </p>
                                <ul>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                        Ghany MG, Strader DB, Thomas DL, et al; American Association for the Study of Liver Diseases. Diagnosis, management, and treatment of hepatitis C: an update. Hepatology. 2009; 49:1335-1374.
                                    </li>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                        Ghany MG, Nelson DR, Strader DB, et al; American Association for the Study of Liver Diseases. An update on the treatment of Genotype 1 Chronic Hepatitis C virus infection: 2011 Practice Guidelines by the AASLD.
                                    </li>
                                    <li style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                        Craxi A. EASL Practice Guidelines: management of hepatitis C virus infection. J Hepatol 2011; 3. 55:245-264.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </Tr>
                </React.Fragment>
            )}

            {/* tablix 6 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "H0797" && item.InterPretation !== "SINTER") &&
                <React.Fragment key={index}>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: "7.00938in" }}>
                                <div style={{ display: "flex" }}>
                                    <div style={{ flex: 3, padding: "0" }}>
                                        <div style={{ fontWeight: "bold" }}>Result Interpretation:</div>
                                    </div>
                                    <div style={{ flex: 1 }}></div>
                                    <div style={{ flex: 1 }}></div>
                                </div>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr>
                                            <th style={{ width: '1.83202in', border: '1pt solid', textAlign: 'center',fontWeight:'bold' }}>Result (copies/ml)</th>
                                            <th style={{ width: '1.4975in', border: '1pt solid', textAlign: 'center',fontWeight:'bold' }}>Log Value</th>
                                            <th style={{ width: '3.67986in', border: '1pt solid', textAlign: 'center',fontWeight:'bold' }}>Comments</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td style={{ border: '1pt solid', padding: '2pt' }}>Target Not Detected</td>
                                            <td style={{ border: '1pt solid', padding: '2pt', textAlign: 'center' }}>Not Applicable</td>
                                            <td style={{ border: '1pt solid', padding: '2pt',fontWeight:'bold' }}>Refer Note 1,2,3.</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1pt solid', padding: '2pt' }}>Below 20 copies/ml</td>
                                            <td style={{ border: '1pt solid', padding: '2pt', textAlign: 'center' }}>Below 1.30</td>
                                            <td style={{ border: '1pt solid', padding: '2pt' }}>HIV-1 RNA Detected, less than 20 HIV RNA copies/ml.</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1pt solid', padding: '2pt' }}>Above 20 - 10000000</td>
                                            <td style={{ border: '1pt solid', padding: '2pt', textAlign: 'center' }}>Above 1.30 - 7.00</td>
                                            <td style={{ border: '1pt solid', padding: '2pt' }}>HIV-1 RNA Detected within the linear range of the assay</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1pt solid', padding: '2pt' }}>Above 10000000</td>
                                            <td style={{ border: '1pt solid', padding: '2pt', textAlign: 'center' }}>Above 7.00</td>
                                            <td style={{ border: '1pt solid', padding: '2pt' }}>HIV-1 RNA Detected above the linear range of the assay</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div style={{ width: "7.00061in", paddingTop: '6px' }}>
                                <p>
                                    <span style={{ fontWeight: 'bold', color: '#000000' }}>Note:</span>
                                </p>
                                <p style={{ fontWeight: 'normal', color: '#000000', lineHeight: '1.2', paddingLeft: '15px' }}>
                                    {`1) For known HIV-1 positive patient on treatment should not consider Target Not Detected result as HIV-1 Negative. `}
                                    <br />
                                    {`2) For screening/diagnosis of HIV-1 status, please perform HIV-1 RNA qualitative detection test (test code – H0201).`}
                                    <br />
                                    {`3) This assay is a quantitative assay used for monitoring patients on therapy and not qualitative assay used for screening.`}
                                    <br />
                                    {`4) Quantitative viral load results are best reflected when reported using log transformed units. Logarithmic expression best reflects the process of viral replication and is less subject to over interpretation of non- clinic ally significant (minor) changes.`}
                                    <br />
                                    {`5) HIV- 1 RNA quantification test is meant to measure the viral load in known HIV -1 positive patients for clinical management of the disease or monitor the effects of antiretro viral therapy during the course of treatment only.It cannot be used for diagnosing patients HIV - 1 status`}
                                    <br />
                                    {`6) Confirmed HIV-1 cases may have viral load below this detection range. Hence the results Below 20 copies/ml does not indicate that the patient is negative for HIV-1.`}
                                    <br />
                                    {`7) The COBAS 5800 HIV-1 test, is not meant for HIV-2 patients.`}
                                </p>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>

                            <div style={{ width: "7.00061in" }}>
                                <p style={{ lineHeight: '1.2' }}>
                                    <span style={{ fontWeight: 'bold', color: '#000000' }}>Test Details:</span>
                                </p>
                                <p style={{ lineHeight: '1.2', marginTop: '6px' }}>
                                    <span style={{ fontWeight: 'bold', color: '#000000' }}>Limit of Detection: </span>
                                    <span style={{ fontWeight: 'normal', color: '#000000' }}>20 copies/ml</span>
                                </p>
                                <p style={{ lineHeight: '1.2' }}>
                                    <span style={{ fontWeight: 'bold', color: '#000000' }}>Measuring Range: </span>
                                    <span style={{ fontWeight: 'normal', color: '#000000' }}> 20 - 10000000 copies/ml</span>
                                </p>
                              
                            </div>
                        </div>
                    </Tr>

                </React.Fragment>
            )}


            {/* textbox 82 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "H0797" && item.InterPretation !== "SINTER") &&
                <React.Fragment key={index}>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.00061in" }}>

                                <p style={{ fontWeight: 'bold', color: '#000000' }}>Clinical utility:</p>
                                <ul style={{ lineHeight: '1.2', marginBottom: '0' }}>
                                    <li>
                                        <p>

                                            The test may be used in individuals recently diagnosed with HIV-1 infection in the clinically latent period of the infection and not receiving antiretroviral therapy and in those receiving antiretroviral therapy. </p>
                                    </li>
                                    <li>
                                        <p>
                                            Measurement of HIV-1 RNA plasma levels (viral load) provides quantitative measurement of viremia and is used in conjunction with CD4+ T-cell counts. The test is used to assess prognosis, monitor progression of HIV-1 infection and effect of antiretroviral drug therapy                                        </p>
                                    </li>
                                    <li>
                                        <p>

                                            Stable or increasing levels may be associated with disease progression and/or treatment failure, whereas decreasing levels may indicate therapeutic response. The primary goal of treatment is to decrease the viral load below detectablelevels.                                        </p>
                                    </li>
                                    <li>
                                        <p>
                                            A clinically significant difference in viral load is a 3-fold or a 0.5 log10 copies/mL change.
                                        </p>
                                    </li>
                                    <li>
                                        <p>{`Ideally, the same assay should be used throughout the patient's care. It is not advisable to compare the viral loads between two different techniques.`}</p>
                                    </li>
                                </ul>


                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.00061in" }}>

                                <p style={{ fontWeight: 'bold', color: '#000000' }}>Clinical Background:</p>

                                <ul style={{ lineHeight: '1.2', marginBottom: '0' }}>
                                    <li>
                                        <p>HIV-1 viral load assays are used for quantifying HIV-1 RNA.</p>
                                    </li>
                                    <li>
                                        <p>Viral load is the most important indicator of antiretroviral treatment response.</p>
                                    </li>
                                    <li>
                                        <p>
                                            Prior to treatment initiation, the viral load provides information on risk of disease progression and may be used to supplement CD4 data in determining whether to start therapy.                                        </p>
                                    </li>
                                    <li>
                                        <p>
                                            Periodic viral load assessment is used to track progression of the infection and is the most important indicator of antiretroviral treatment response.                                        </p>
                                    </li>
                                    <li>
                                        <p>The recommended frequency of viral load testing depends on the stage of disease management.</p>
                                    </li>
                                </ul>

                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.00061in" }}>

                                <p style={{ fontWeight: 'bold', color: '#000000' }}>Limitation of Assay:</p>
                                <p style={{ lineHeight: '1.2' }}>
                                    PCR is a highly sensitive technique; common reasons for paradoxical results are contamination during specimen collection, selection of inappropriate specimen and inherent PCR inhibitors in the sample.
                                </p>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.00061in" }}>


                                <p style={{ fontWeight: 'bold', color: '#000000' }}>Reference:</p>
                                <ul style={{ lineHeight: '1.2', marginBottom: '0' }}>
                                    <li>
                                        <p>
                                            Panel on Antiretroviral Guidelines for Adults and Adolescents. Guidelines for the use of antiretroviral agents inHIV-1-infected adults and adolescents. Department of Health and Human Services. December 28, 2012.Available At:<a href="http://aidsinfo.nih.gov/contentfiles/AdultandAdolescentGL.pdf" >http://aidsinfo.nih.gov/contentfiles/AdultandAdolescentGL.pdf.</a>                                      </p>
                                    </li>
                                    <li>
                                        <p>Guidelines for HIV Testing. NACO March 2007.</p>
                                    </li>
                                    <li>
                                        <p>HIV-1 Viral Load Testing. Methods and Clinical Applications., Ginocchio C C Laboratory medicine,March 2001 No 3( Volume 32).</p>
                                    </li>
                                    <li>
                                        <p>National AIDS Control Organization (2021). National Guidelines for HIV Care and Treatment, 2021. New Delhi: NACO, Ministry of Health and Family Welfare, Government of India.</p>
                                    </li>
                                    <li>
                                        <p>
                                            National AIDS Control Organization (2015). National Guidelines for HIV Testing, 2015. New Delhi: NACO, Ministry of Health and Family Welfare, Government of India.
                                        </p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </Tr>
                </React.Fragment>
            )}

            {/* tablix 7 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "H0797" && item.InterPretation === "SINTER") &&
                <React.Fragment key={index}>

                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '5px' }}>
                            <div style={{ width: "7.00938in" }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <colgroup>
                                        <col style={{ width: '1.83202in' }} />
                                        <col style={{ width: '1.4975in' }} />
                                        <col style={{ width: '3.67986in' }} />
                                    </colgroup>
                                    <thead>
                                        <tr>
                                            <th colSpan="3" style={{ border: '', padding: '2pt', textAlign: 'left', fontWeight: 'bold' }}>
                                                Result Interpretation:
                                            </th>
                                        </tr>
                                        <tr>
                                            <th style={{ border: '1px solid black', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                                Result (copies/ml)
                                            </th>
                                            <th style={{ border: '1px solid black', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                                Log Value
                                            </th>
                                            <th style={{ border: '1px solid black', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                                Comments
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'left' }}>Target Not Detected</td>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>Not Applicable</td>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'left' }}>
                                                HIV RNA Not Detected (Refer Note – 1)
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'left' }}>Below 20 copies/ml</td>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>Below 1.30</td>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'left' }}>
                                                HIV RNA Detected, less than 20 HIV RNA copies/ml
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'left' }}>{`> 20 - 10000000`}</td>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>1.30 - 7.00</td>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'left' }}>
                                                HIV RNA Detected within the linear range of the assay
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'left' }}>Above 10000000</td>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>Above 7.00</td>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'left' }}>
                                                HIV RNA Detected above the linear range of the assay
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 79 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '5px' }}>
                            <div style={{ width: "7.00938in" }}>
                                <div>
                                    <p style={{ textAlign: 'left' }}>
                                        <span style={{ fontWeight: 'bold', color: '#000000' }}>Note:</span>
                                    </p>
                                    <p>
                                        <span style={{ fontWeight: 'normal', color: '#000000' }}>
                                            1) This assay is a quantitative assay used for monitoring patients on therapy and not qualitative assay used for screening.
                                        </span>
                                        <span style={{ fontWeight: 'normal' }}>Hence a </span>
                                        <span style={{ fontWeight: 'bold' }}>{`"Target Not Detected"`}</span>
                                        <span style={{ fontWeight: 'normal' }}> result should not be considered as HIV-1 status Negative.</span>
                                    </p>
                                    <p>
                                        <span style={{ fontWeight: 'normal', color: '#000000' }}>
                                            2) A clinically significant difference in viral load is a 3-fold or a 0.5 log10 copies/mL change.
                                        </span>
                                    </p>
                                    <p>
                                        <span style={{ fontWeight: 'normal', color: '#000000' }}>
                                            3) The COBAS AmpliPrep and COBAS TaqMan HIV-1 test is not meant for HIV-2 patients.
                                        </span>
                                    </p>

                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.00938in" }}>
                                <div>

                                    <p>
                                        <span style={{ fontWeight: 'bold', color: '#000000' }}>Clinical Background</span>
                                        <span style={{ fontWeight: 'bold', color: '#000000' }}>:</span>
                                    </p>
                                    <p>
                                        <span style={{ fontWeight: 'normal', color: '#000000' }}>
                                            1) Measurement of HIV-1 RNA plasma levels (viral load) is used to assess prognosis, monitor progression of HIV-1 infection, and the effect of antiretroviral drug therapy.
                                        </span>
                                    </p>
                                    <p>
                                        <span style={{ fontWeight: 'normal', color: '#000000' }}>
                                            2) Periodic viral load assessment is used to track progression of the infection and is the most important indicator of antiretroviral treatment response.
                                        </span>
                                    </p>
                                    <p style={{ textAlign: 'left' }}>
                                        <span style={{ fontWeight: 'bold', color: '#000000' }}>Limitation of Assay:</span>
                                        <span style={{ fontWeight: 'normal', color: '#000000' }}>
                                            {' '}PCR is a highly sensitive technique; common reasons for paradoxical results are contamination during specimen collection, selection of inappropriate specimen, and inherent PCR inhibitors in the sample.
                                        </span>
                                    </p>
                                    <p style={{ textAlign: 'left' }}>
                                        <span style={{ fontWeight: 'bold', color: '#000000' }}>Reference:</span>
                                        <span style={{ fontWeight: 'normal', color: '#000000' }}>
                                            {' '}Guidelines for HIV Testing. NACO Feb 2018.
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>



                </React.Fragment>
            )}

            {/* tablix 4 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "H0041") &&
                <React.Fragment key={index}>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px', paddingTop: '5px' }}>
                            <table className="table" style={{ width: "7.02742in" }}>
                                <tbody>
                                    <React.Fragment >
                                        <tr style={{ height: '0.03125in' }}>
                                            <td colSpan="4" style={{ padding: '0', fontWeight: 'bold', textAlign: 'left' }}>
                                                Result Interpretation:
                                            </td>

                                        </tr>
                                        <tr style={{ height: '0.03125in' }}>
                                            <td style={{ width: '1.83202in', border: 'solid 1pt', padding: '2pt', fontWeight: 'bold', textAlign: 'center' }}>
                                                Result (IU/ml)
                                            </td>
                                            <td style={{ width: "1.4975in", border: 'solid 1pt', padding: '2pt', fontWeight: 'bold', textAlign: 'center' }}>
                                                Log Value
                                            </td>
                                            <td style={{ width: "3.6979in", border: 'solid 1pt', padding: '2pt', fontWeight: 'bold', textAlign: 'center' }}>
                                                Comments
                                            </td>
                                        </tr>
                                        <tr style={{ height: '0.03125in' }}>
                                            <td style={{ border: 'solid 1pt', padding: '2pt', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', color: '#000000', textAlign: 'left' }}>
                                                Target Not Detected
                                            </td>
                                            <td style={{ border: 'solid 1pt', padding: '2pt', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', textAlign: 'center' }}>
                                                Not Applicable
                                            </td>
                                            <td style={{ border: 'solid 1pt', padding: '2pt', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', color: '#000000', textAlign: 'left',fontWeight:'bold' }}>
                                            Refer Note 1,2,3.
                                            </td>
                                        </tr>
                                        <tr style={{ height: '0.03125in' }}>
                                            <td style={{ border: 'solid 1pt', padding: '2pt', fontWeight: 'normal', textAlign: 'left' }}>
                                            Below 10 IU/ml
                                            </td>
                                            <td style={{ border: 'solid 1pt', padding: '2pt', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', textAlign: 'center' }}>
                                                Below 1.00
                                            </td>
                                            <td style={{ border: 'solid 1pt', padding: '2pt', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', textAlign: 'left' }}>
                                            HBV DNA Detected, less than 10 HBV DNA IU/ml.
                                            </td>
                                        </tr>
                                        <tr style={{ height: '0.03125in' }}>
                                            <td style={{ border: 'solid 1pt', padding: '2pt', fontWeight: 'normal', textAlign: 'left' }}>
                                                &gt;  10 - 1000000000
                                            </td>
                                            <td style={{ border: 'solid 1pt', padding: '2pt', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', textAlign: 'center' }}>
                                            1.00 - 9.00
                                            </td>
                                            <td style={{ border: 'solid 1pt', padding: '2pt', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', textAlign: 'left' }}>
                                                HBV DNA Detected within the linear range of the assay
                                            </td>
                                        </tr>
                                        <tr style={{ height: '0.03125in' }}>
                                            <td style={{ border: 'solid 1pt', padding: '2pt', fontWeight: 'normal', textAlign: 'left' }}>
                                            Above 1000000000
                                            </td>
                                            <td style={{ border: 'solid 1pt', padding: '2pt', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', textAlign: 'center' }}>
                                                Above 9.00
                                            </td>
                                            <td style={{ border: 'solid 1pt', padding: '2pt', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', textAlign: 'left' }}>
                                                HBV DNA Detected above the linear range of the assay
                                            </td>
                                        </tr>

                                    </React.Fragment>
                                </tbody>
                            </table>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.0437in" }}>
                                <p style={{ fontWeight: 'bold', color: '#000000' }}>Note:</p>
                                <p />
                                <ul style={{ lineHeight: "1.2" }}>
                                    <li style={{ listStyleType: 'disc' }}>
                                    For known HBV positive patient on treatment, Target Not Detected result should not consider as HBV Negative.
                                    </li>
                                    <li style={{ listStyleType: 'disc' }}>
                                    For screening/diagnosis of HBV status, please perform HBV qualitative detection test by PCR (test code – H0030).
                                    </li>
                                    <li style={{ listStyleType: 'disc' }}>
                                    This assay is a quantitative assay used for monitoring patients on therapy and not qualitative assay used for screening.
                                    </li> 
                                    <li style={{ listStyleType: 'disc' }}>
                                    Below 10 IU/ml does not indicate that the patient is negative for HBV. It is not advisable to compare viral loads between two different techniques.
                                    </li>
                                    
                                </ul>
                                <p />


                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.0437in" }}>
                                <p style={{ fontWeight: 'bold', color: '#000000' }}>Test Details:</p>
                                <p />
                                <p style={{ lineHeight: "1.2" }}>
                                    <strong>Limit of Detection:</strong>  10  IU/ml
                                </p>
                                <p style={{ lineHeight: "1.2" }}>
                                    <strong>Measuring Range:</strong> 10 - 1000000000 IU/ml
                                </p>
                                <p style={{ lineHeight: "1.2" }}>
                                    <strong>Conversion Factor:</strong> 5.3 Copies/ml
                                </p>
                                <p />
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.0437in" }}>

                                <p style={{ fontWeight: 'bold', color: '#000000' }}>Clinical utility:</p>
                                <ul style={{ lineHeight: "1.2", marginBottom: '0' }}>
                                    <li style={{ listStyleType: 'disc' }}>Viral load assay used for monitoring patients on therapy and not for screening purpose</li>
                                    <li style={{ listStyleType: 'disc' }}>Monitor virological response to therapy</li>
                                    <li style={{ listStyleType: 'disc' }}>Indicate emergence of resistant variants during antiviral therapy</li>
                                </ul>

                            </div>
                        </div>
                    </Tr>

                </React.Fragment>
            )}
            {/* rectangle 2 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "H0041") &&
                <React.Fragment key={index}>
                    {/* textbox 84 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.0437in" }}>

                                <p />
                                <p style={{ fontWeight: 'bold', color: '#000000' }}>Clinical Background:</p>
                                <p />
                                <ul style={{ lineHeight: "1.2", marginBottom: '0' }}>
                                    <li style={{ listStyleType: 'disc' }}>
                                    HBV is the most common cause of chronic liver disease worldwide. HBV is a DNA virus that is transmitted primarily through blood exposure and sexual contact, and from mothers to their children.  
                                    </li>
                                    <li style={{ listStyleType: 'disc' }}>
                                    The clinical manifestations range from sub clinical hepatitis to symptomatic hepatitis and, in rare instances, fulminant hepatitis. Long-term complications of hepatitis B include cirrhosis and hepatocellular carcinoma.
                                    </li>
                                    <li style={{ listStyleType: 'disc' }}>
                                    Perinatal or childhood infection is associated with few or no symptoms but has a high risk of becoming chronic.
                                    </li>
                                    <li style={{ listStyleType: 'disc' }}>
                                    HBV DNA detection and HBV DNA level measurement are essential for the diagnosis, decision to treat and subsequent monitoring of patients. 
                                    </li>
                                    <li style={{ listStyleType: 'disc' }}>
                                    Follow-up using sensitive real-time PCR quantification assays is strongly recommended because of their sensitivity, specificity, accuracy and broad dynamic range.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.0437in" }}>


                                <p style={{ fontWeight: 'bold', color: '#000000' }}>Limitation of Assay:</p>
                                <ul>
                                    <li style={{}}> <p style={{ lineHeight: "1.2" }}>
                                Presence of PCR inhibitors in the sample may prevent DNA/RNA amplification.
                                </p></li>
                                <li>
                                <p style={{ lineHeight: "1.2" }}>
                                Paradoxical results may arise due selection of inappropriate specimens and contamination during specimen collection.
                                </p>
                                </li>
                                </ul>
                               
                                
                                <p style={{ fontWeight: 'bold', color: '#000000' }}>Reference:</p>
                                <p />
                                <ul style={{ lineHeight: "1.2" }}>
                                    <li style={{lineHeight:'1.2'}}>EASL Clinical practice guidelines: Management of chronic hepatitis B. J Hepatol 2012; 57:167-185. </li>
                                    <li style={{lineHeight:'1.2'}}>Nguyen MH, Wong G, Gane E, Kao JH, Dusheiko G. Hepatitis B Virus: Advances in Prevention, Diagnosis, and Therapy. Clin Microbiol Rev. 2020 Feb 26;33(2)</li>
                                    <li style={{lineHeight:'1.2'}}> WHO Hepatitis B Fact sheet N 204 July 2012. </li>
                                    <li style={{lineHeight:'1.2'}}>WHO Guidelines for the prevention, diagnosis, care and treatment for people with chronic hepatitis B infection. March 2024</li>
                                </ul>
                            </div>
                        </div>
                    </Tr>
                </React.Fragment>
            )}
            {/* continue */}
            {/* rectangle 7 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "S0558_K") &&
                <React.Fragment key={index}>

                    {/* textbox 92 */}

                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: "7.11634in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <div>
                                        <p style={{ color: '#000000', fontWeight: 'bold' }}>
                                            Interpretation guidelines
                                            <br />
                                            A. For result as “DETECTED”:
                                        </p>
                                        <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                            1) Detected result indicates presence of SARS-CoV-2.
                                        </p>
                                        <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                            2) Each “Detected” result has been verified using confirmatory test.
                                        </p>
                                        <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                            3) False positive is rare globally.
                                        </p>
                                        <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                            4) A repeat test of freshly collected specimen may give different result due to the following –
                                        </p>
                                        <ul style={{ listStyleType: 'disc', textAlign: 'left', lineHeight: '1.3', marginBottom: '0' }}>
                                            <li style={{ color: '#000000', listStyleType: 'none' }}>
                                                a. From appearance of symptoms, Viral load reduces day by day and one may clear virus as early
                                                as 4.3 days¹. As viral load reduces during recovery/resolution, the result of repeat testing, even
                                                within hours or day/s, can yield different results.
                                            </li>
                                            <li style={{ color: '#000000', listStyleType: 'none' }}>
                                                b. The new sample may have low viral load due to varied shedding of the virus.
                                            </li>
                                            <li style={{ color: '#000000', listStyleType: 'none' }}>
                                                c. Inherent variability due to improper sample collection and inadequate storage while due care is
                                                taken at Metropolis.
                                            </li>
                                        </ul>
                                        <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                            5) 80% of patients with “Detected” result may be asymptomatic.
                                        </p>
                                        <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                            6) A detected result does not distinguish between a viable/replicating organism and a non-viable organism.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>

                    {/* tablix 13 */}

                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.11634in" }}>
                                <div style={{ width: "7.02742in" }}>
                                    <div style={{ padding: '', border: 'none' }}>
                                        <p style={{ color: '#000000', fontWeight: 'bold', textAlign: 'left' }}>
                                            B. For result as “NOT DETECTED”:
                                        </p>
                                        <p style={{ color: '#000000', textAlign: 'left', lineHeight: '1.3' }}>
                                            1) “Not Detected” result indicates absence of SARS-CoV-2 in the given specimen. However, it does not rule out the infection completely and should not be used as the sole basis for making decisions related to treatment and other patient management decisions.
                                        </p>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.11634in" }}>
                                <div style={{ width: "7.02742in" }}>
                                    <div style={{ padding: '', border: 'none' }}>

                                        <p style={{ color: '#000000', textAlign: 'left', lineHeight: '1.3' }}>
                                            2) “Not detected” result may be seen due to -
                                        </p>
                                        <ul style={{ listStyleType: 'disc', textAlign: 'left', lineHeight: '1.3', marginBottom: '0' }}>
                                            <li style={{ color: '#000000', listStyleType: 'none' }}>
                                                a. RT PCR done on Nasopharyngeal swab having 44% false negativity.
                                            </li>
                                            <li style={{ color: '#000000', listStyleType: 'none' }}>
                                                b. Test done too early or too late where the virus load is below detection limit.
                                            </li>
                                            <li style={{ color: '#000000', listStyleType: 'none' }}>
                                                c. Improperly collected and stored specimen.
                                            </li>
                                            <li style={{ color: '#000000', listStyleType: 'none' }}>
                                                d. Viral mutations.
                                            </li>
                                        </ul>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.11634in" }}>
                                <div style={{ width: "7.02742in" }}>
                                    <div style={{ padding: '', border: 'none' }}>

                                        <p style={{ color: '#000000', textAlign: 'left', lineHeight: '1.3' }}>
                                            3) If a subsequent test is tested positive (detected), it may indicate an infection acquired subsequently or increase in viral load to detectable level after the first test.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>




                    {/* textbox 93 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.11634in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <div>
                                        <strong>Disclaimers:</strong>
                                        <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                            1. RNA viruses like SARS-CoV-2 (COVID 19) have a lot of genetic variability and it’s possible that certain virus
                                            detection kits cannot detect some strains of the viruses. Although efforts were made by manufacturers
                                            of the diagnostic kits to design the test assays that target the parts of the viral genome which are shared by all
                                            the different circulating viral strains, there still might be some mismatch between the primers and the probes
                                            used in the test and the target regions within the viruses.
                                            <br />
                                            2. Sensitivity of this test results depends upon the quality of the sample submitted for testing, stage of
                                            infection, type of the specimen collected for testing, medical history and clinical presentation.
                                            <br />
                                            3. All approved kits being used may also have different positive and negative predictive values leading to
                                            mismatch of results.
                                        </p>
                                        <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                            4. A careful consideration of a combination of epidemiological factors, stage of infection, clinical history,
                                            examination, other relevant investigation findings, and treatment history should be done when interpreting
                                            test results.
                                            <br />
                                            5. Current knowledge about novel coronaviruses is evolving and more studies may be required for further
                                            evaluation and review of facts indicated in this report.
                                            <br />
                                        </p>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.11634in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <div>

                                        <p style={{ color: '#000000', fontWeight: 'bold' }}>
                                            Patient Instructions:
                                        </p>
                                        <ul>
                                            <li style={{ color: '#000000', marginLeft: '20px', lineHeight: '1.3' }}>
                                                Kindly consult referring Physician/Authorized Govt. hospital for appropriate follow-up.
                                            </li>
                                            <li style={{ color: '#000000', marginLeft: '20px', lineHeight: '1.3' }}>
                                                “Detected” status needs to be notified to the appropriate authorities as per the existing rules/regulations, while we shall also be doing the same.
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>

                    {/* textbox 100 */}

                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.11634in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <div>
                                        <p style={{ color: '#000000', fontWeight: 'bold' }}>
                                            Clinical Background:
                                        </p>
                                        <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                            COVID-19 is a new disease, caused by a novel (or new) coronavirus SARS-CoV-2. Reported illnesses have ranged from mild symptoms to severe illness and death for confirmed COVID-19 cases. Symptoms like fever, cough, and shortness of breath may appear 2-14 days after exposure. The virus is thought to spread mainly from person-to-person, between people who are in close contact, and through respiratory droplets. It can also spread from contact with infected surfaces or objects.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>

                    {/* textbox 102 */}

                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.11634in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <div style={{ color: '#000000' }}>
                                        <p style={{ fontWeight: 'bold', textAlign: 'left' }}>
                                            References:
                                        </p>
                                        <p style={{ textAlign: 'left', lineHeight: '1.3' }}>
                                            1. Tao Ai et al. Correlation of Chest CT and RT-PCR Testing in Coronavirus Disease 2019 (COVID-19) in China: A Report of 1014 Cases
                                            <br />
                                            2. Yang et al. Evaluating the accuracy of different respiratory specimens in the laboratory diagnosis and monitoring the viral shedding of 2019-nCoV infections.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>

                </React.Fragment>
            )}

            {/* rectangle 4 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "S0559") &&
                <React.Fragment key={index}>
                    {/* tablix 15 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: '7.10636in' }}>
                                <div style={{ width: "7.02742in" }}>
                                    {/* First Row */}
                                    <div style={{ display: "flex", marginBottom: "0.03125in" }}>
                                        <div style={{ flex: "1.83202in", fontWeight: "bold" }}>
                                            ICMR registration no.:
                                            {item.Icrnumber}
                                        </div>
                                    </div>
                                    {/* Second Row - Test Description and Interpretation */}
                                    <div style={{ display: "flex", marginBottom: "0.03125in" }}>
                                        <div style={{ flex: "3", fontWeight: "bold" }}>
                                            Test description:
                                            <span style={{ fontWeight: "normal" }}>
                                                This test is a rapid immunochromatographic assay for qualitative detection of specific antigens to Severe Acute Respiratory Syndrome Coronavirus 2 (SARS-CoV-2) present in human nasopharynx.
                                            </span>
                                            <br />

                                            <span style={{ fontWeight: "bold" }}>Test interpretation:</span>
                                            <span style={{ fontWeight: "normal" }}>
                                                This COVID-19 antigen test provides only an initial screening test result. More specific alternative diagnostic methods should be used in order to obtain confirmation of SARS CoV2 infection.
                                            </span>
                                            <br />
                                            <span style={{ fontWeight: "normal" }}>A. For result which are reported as “DETECTED”:</span>
                                            <p style={{ marginLeft: "10px", fontWeight: "normal" }}>
                                                1. A detected result indicates the presence of SARS-CoV-2 in the given specimen.<br />
                                                2. This is considered a true positive result.<br />
                                                3. Detection of antigen does not rule out co-infection with other pathogens.<br />
                                                4. A repeat test of freshly collected specimen may give a different result due to viral load variability.
                                                <ul style={{marginBottom:0}}>
                                                    <li style={{listStyle:'lower-alpha',}}>Viral load reduces day by day and one may clear the virus as early as 4.3 days.<sup>1</sup></li>
                                                    <li style={{listStyleType:'lower-alpha'}}>The new sample may have a low viral load due to variable shedding of the virus.</li>
                                                    <li style={{listStyleType:'lower-alpha'}}> Inherent variability due to improper sample collection and inadequate storage.</li>
                                                </ul>  
                                                5. 80% of patients with “Detected” result may be asymptomatic.<br />
                                                6. A detected result does not distinguish between a viable/replicating organism and a non-viable organism.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 125 */}

                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.10636in' }}>
                                <div style={{ width: '7.00061in' }}>
                                    <div>
                                        <p style={{ color: '#000000', textDecoration: 'none' }}>
                                            B. For results which are reported as “NOT DETECTED”:
                                          
                                        </p>
                                        <ul style={{marginBottom:0}}>
                                            <li style={{listStyle:'lower-roman'}}> “Not Detected” result indicates the absence of antigens of SARS-CoV-2 in the given specimen.
                                            However, it does not rule out the infection with SARS-CoV-2 completely as the level
                                            of the antigen may be beyond the detection limit of this assay and/or the quality specimen
                                            submitted for testing.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.10636in' }}>
                                <div style={{ width: '7.00061in' }}>
                                    <div>
                                    <ol style={{marginBottom:0,listStyle:'lower-roman'}} type="i" start='2'>
                                            <li style={{listStyle:'lower-roman',}} > A single not detected test result by SARS-CoV-2 antigen test should not be used as the sole
                                            basis for making decisions related to treatment and other patient management decisions.</li>
                                            <li style={{fontWeight:'bold'}}>
                                            iii. In symptomatic individuals, Not detected (non-reactive / negative) antigen test results
                                            should be confirmed by sequential testing for SARS-CoV-2 real-time RT PCR test.
                                                   
                                            </li>
                                        </ol>
                                       
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                 
                    {/* tablix 16 */}

                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.10636in' }}>
                                <div style={{ width: '7.02742in' }}>
                                    <div>
                                        <div style={{ display: 'flex' }}>
                                            <div style={{ flex: 1, padding: '0', border: 'none' }}>
                                                <div style={{ whiteSpace: 'pre-wrap' }}>
                                                    <p>
                                                        2) “Not detected” result may be seen due to -
                                                    </p>
                                                    <ol style={{listStyle:'lower-roman',marginBottom:0}} >
                                                        <li>
                                                         False negativity associated with the test.
                                                        </li>
                                                        <li>
                                                         Test done too early or too late where the virus load is below detection limit.
                                                        </li>
                                                        <li>
                                                         Improperly collected and stored specimen.<br />
                                                        </li>
                                                        <li>
                                                         Presence of Viral mutations.
                                                        </li>
                                                    </ol>
                                                   
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.10636in' }}>
                                <div style={{ width: '7.02742in' }}>
                                    <div>
                                        <div style={{ display: 'flex' }}>
                                            <div style={{ flex: 1, padding: '0', border: 'none' }}>
                                                <div style={{ whiteSpace: 'pre-wrap' }}>
                                                    <p style={{lineHeight:'1.2'}}>
                                                        3) If a subsequent Antigen test is tested positive (detected), it may indicate an infection acquired subsequently or
                                                        increase in viral load to detectable level after the first test.
                                                    </p>
                                                    <p style={{lineHeight:'1.2'}}>
                                                        4) A careful consideration to combination of epidemiological factors, stage of infection, clinical history,
                                                        examination, other relevant investigation findings, and treatment history should be done when interpreting test results.
                                                    </p>
                                                    <p style={{lineHeight:'1.2'}}>
                                                        5) Current knowledge about novel coronaviruses is evolving and more studies may be required for further
                                                        evaluation and review of facts indicated in this report.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>

                    {/* textbox 123 */}

                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.10636in' }}>
                                <div style={{ width: '7.00061in' }}>
                                    <div>
                                        <p style={{ color: '#000000', fontWeight: 'normal', textDecoration: 'none' }}>
                                            {/* Empty Value */}
                                        </p>
                                        <p style={{ color: '#000000', fontWeight: 'bold', textDecoration: 'none' }}>
                                            Patient Instructions:
                                        </p>
                                        <p style={{ color: '#000000', fontWeight: 'normal', textDecoration: 'none' }}>
                                            {/* Empty Value */}
                                        </p>
                                        <ul style={{ marginBottom: '0', lineHeight: '1.3' }}>
                                            <li style={{ color: '#000000', fontWeight: 'normal', textDecoration: 'none' }}>
                                                Kindly consult referring Physician/ Authorized Govt. hospital for appropriate follow up.
                                            </li>
                                            <li style={{ color: '#000000', fontWeight: 'normal', textDecoration: 'none' }}>
                                                Details of all the positive patients will be communicated to Epidemiology Cell/local municipal corporation/
                                                local government whom you are requested to cooperate with and support.
                                            </li>
                                            <li style={{ color: '#000000', fontWeight: 'normal', textDecoration: 'none' }}>
                                                “Detected” status needs to be notified to the appropriate authorities as per the existing rules/regulations,
                                                while we shall also be doing the same.
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>

                    {/* textbox 129 */}

                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.10636in' }}>
                                <div style={{ width: '7.00061in' }}>
                                    <div>
                                        <p style={{ color: '#000000', fontWeight: 'bold' }}>
                                            References:
                                        </p>
                                        <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                            1. ICMR advisory guidelines for new additional testing for COVID-19 dated 23.06.2020 pg 1-6.
                                        </p>
                                        <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                            2. Tao Ai et al. Correlation of Chest CT and RT-PCR Testing in Coronavirus Disease 2019 (COVID-19) in
                                            China: A Report of 1014 Cases
                                        </p>
                                        <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                            3. Yang et al. Evaluating the accuracy of different respiratory specimens in the laboratory diagnosis and
                                            monitoring the viral shedding of 2019-nCoV infections.
                                        </p>
                                        <p style={{ color: '#000000' }}></p> {/* Empty paragraph to preserve spacing */}
                                        <p style={{ color: '#000000', fontWeight: 'bold' }}>
                                            Abbreviations <span style={{fontWeight:'normal',paddingLeft:'20px'}}>
                                            ICMR: Indian Council of Medical Research</span>
                                        </p>
                                   
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                </React.Fragment>
            )}

            {/* rectangle 3 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "S0558" && accessionDataItem.orgId !== 280 && accessionDataItem.orgId !== 291) &&
                <React.Fragment key={index}>
                    {/* <Tr colSpan={4}> */}
                    {/* textbox 86 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '25px' }}>
                            <div style={{ width: "7.08269in" }}>
                                <div style={{ width: '7.00061in' }}>
                                    <strong>
                                        <p style={{ fontWeight: 'bold', color: '#000000' }}>
                                            ICMR guidelines do not recommend sole dependence on Ct Value for patient management.
                                        </p>

                                        <p style={{ paddingTop: '8px', lineHeight: '1.2', }}>
                                            The kit used for this SARS CoV 2 RT PCR test at Metropolis Healthcare Ltd covers multiple targets and detects most of the possible mutations in current circulation such as delta strain etc. however it may not be able to differentiate between them.
                                        </p>

                                        <p style={{ paddingTop: '8px', lineHeight: '1.2', }}>
                                            We are sending such samples suspected of mutant strains which are recognized as significant to the National Influenza Centre, Pune for further genome sequencing as per the guidelines issued by ICMR and state as well as local government bodies.
                                        </p>

                                        <p style={{ paddingTop: '8px', lineHeight: '1.2', }}>
                                            Vaccination doesn’t protect against SARS CoV 2 reinfection although vaccination may prevent against the development of severe disease. Such cases of reinfection post vaccination may be detected by SARS CoV 2 RTPCR irrespective of symptoms.
                                        </p>

                                        <p style={{ paddingTop: '8px', }}>
                                            Metropolis lab ICMR registration no<span>
                                            {item.Icrnumber}
                                            </span>
                                            {/* = {item.Icrnumber} */}
                                        </p>
                                    </strong>
                                    <p >
                                        <strong>Interpretation guidelines</strong>
                                        <br />
                                        <strong >A. For result as Positive (DETECTED):</strong>
                                    </p>

                                    <p style={{ lineHeight: '1.2' }}>
                                        1) <span style={{ fontFamily: "calibri", fontSize: '11pt' }}>Positive (DETECTED)</span> result indicates presence of SARS-CoV-2.
                                    </p>

                                    <p style={{ lineHeight: '1.2' }}>
                                        2) Each <span style={{ fontFamily: "calibri", fontSize: '11pt' }}>Positive (DETECTED)</span> result has been verified using confirmatory test.
                                    </p>

                                    <p style={{ lineHeight: '1.2' }}>
                                        3) False positive is rare globally.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 90 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.08269in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ lineHeight: '1.2' }}>
                                        4) A repeat test of freshly collected specimen may give different result due to the following –
                                    </p>
                                    <ul style={{ listStyleType: 'none', marginBottom: '0px' }}>
                                        <li style={{ lineHeight: '1.2' }}>
                                            a. From appearance of symptoms, viral load reduces day by day and one may clear virus as early as 4.3 days¹. As viral load reduces during recovery/resolution, the result of repeat testing, even within hours or days, can yield different results.
                                        </li>
                                        <li style={{ lineHeight: '1.2' }}>
                                            b. The new sample may have low viral load due to varied shedding of the virus.
                                        </li>
                                        <li style={{ lineHeight: '1.2' }}>
                                            c. Inherent variability due to improper sample collection and inadequate storage while due care is taken at Metropolis.
                                        </li>
                                    </ul>
                                    <p style={{ lineHeight: '1.2' }}>
                                        5) 80% of patients with <span style={{ fontFamily: 'Calibri', fontSize: '11pt' }}>Positive (DETECTED)</span> result may be asymptomatic.
                                    </p>
                                    <p style={{ lineHeight: '1.2' }}>
                                        6) A detected result does not distinguish between a viable/replicating organism and a non-viable organism.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* tablix 5 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.08269in" }}>
                                <div style={{ width: "7.02742in" }}>
                                    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                                        <span style={{ fontWeight: 'bold', color: '#000000' }}>
                                            B. For result as
                                        </span>
                                        <span style={{ fontWeight: 'bold', color: '#000000' }}>
                                            Negative (NOT DETECTED):
                                        </span>
                                    </div>
                                    <div style={{ textAlign: 'left', lineHeight: '1.2' }}>
                                        <p style={{}}>
                                            1) Negative (NOT DETECTED) result indicates absence of SARS-CoV-2 in the given specimen. However,

                                            it does not rule out the infection completely and should not be used as the sole basis for making decisions related to treatment and other patient management decisions.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.08269in" }}>
                                <div style={{ width: "7.02742in" }}>
                                    <div style={{ textAlign: 'left', lineHeight: '1.2' }}>

                                        <p style={{ lineHeight: '1.2' }}>
                                            2) Negative (NOT DETECTED) result may be seen due to -
                                        </p>
                                        <ul style={{ listStyleType: 'none', marginBottom: '0px' }}>
                                            <li style={{ lineHeight: '1.2' }}>
                                                a. RT PCR done on Nasopharyngeal swab having 44% false negativity.
                                            </li>
                                            <li style={{ lineHeight: '1.2' }} >
                                                b. Test done too early or too late where the virus load is below detection limit.
                                            </li>
                                            <li style={{ lineHeight: '1.2' }}>
                                                c. Improperly collected and stored specimen.
                                            </li>
                                            <li style={{ lineHeight: '1.2' }}>
                                                d. Viral mutations.
                                            </li>
                                        </ul>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.08269in" }}>
                                <div style={{ width: "7.02742in" }}>
                                    <div style={{ textAlign: 'left', lineHeight: '1.2' }}>
                                        <p style={{ lineHeight: '1.2' }}>
                                            3) If a subsequent test is tested positive (detected), it may indicate an infection acquired subsequently or increase in viral load to detectable level after the first test.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 87 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.08269in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ fontWeight: 'bold', color: '#000000', paddingTop: '8px' }}>
                                        Disclaimers:
                                    </p>
                                    <p style={{ lineHeight: '1.2' }}>
                                        1. RNA viruses like SARS-CoV-2 (COVID 19) have a lot of genetic variability, and it’s possible that certain virus detection kits cannot detect some strains of the viruses. Although efforts were made by manufacturers
                                        of the diagnostic kits to design the test assays that target the parts of the viral genome which are shared by all the different circulating viral strains, there still might be some mismatch between the primers and the probes used in the test and the target regions within the viruses.
                                    </p>

                                    <p style={{ lineHeight: '1.2' }}>
                                        2. Sensitivity of this test results depends upon the quality of the sample submitted for testing, stage of infection, type of the specimen collected for testing, medical history, and clinical presentation.
                                    </p>

                                    <p style={{ lineHeight: '1.2' }}>
                                        3. All approved kits being used also may have different positive and negative predictive values leading to mismatch of results.
                                    </p>

                                    <p style={{ lineHeight: '1.2' }}>
                                        4. A careful consideration of the combination of epidemiological factors, stage of infection, clinical history, examination, other relevant investigation findings, and treatment history should be done when interpreting test results.
                                    </p>

                                    <p style={{ lineHeight: '1.2' }}>
                                        5. Current knowledge about novel coronaviruses is evolving, and more studies may be required for further evaluation and review of facts indicated in this report.
                                    </p>

                                    <p style={{ fontWeight: 'bold', color: '#000000' }}>
                                        Patient Instructions:
                                    </p>

                                    <ul style={{ marginBottom: '0px' }}>
                                        <li style={{ lineHeight: '1.2' }}>
                                            Kindly consult referring Physician/Authorized Govt. hospital for appropriate follow-up.
                                        </li>
                                        <li style={{ lineHeight: '1.2' }}>
                                            Details of all the positive patients will be communicated to the Epidemiology Cell, whom you are requested to support.
                                        </li>
                                        <li style={{ lineHeight: '1.2' }}>
                                            “Detected” status needs to be notified to the appropriate authorities as per the existing rules/regulations, while we shall also be doing the same.
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 88 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.08269in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ fontWeight: 'bold', color: '#000000' }}>
                                        Clinical Background:
                                    </p>
                                    <p style={{ lineHeight: '1.2' }}>
                                        COVID-19 is a new disease caused by a novel (or new) coronavirus SARS-CoV-2. Reported illnesses have ranged from mild symptoms to severe illness and death for confirmed COVID-19 cases. Symptoms like fever, cough, and shortness of breath may appear 2-14 days after exposure. The virus is thought to spread mainly from person to person, between people who are in close contact, and through respiratory droplets. It can also spread from contact with infected surfaces or objects.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 91 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.08269in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <strong>References:</strong>
                                    <p style={{}}>
                                        <span style={{ lineHeight: '1.2' }}>
                                            1. Tao Ai et al. Correlation of Chest CT and RT-PCR Testing in Coronavirus Disease 2019 (COVID-19) in China: A Report of 1014 Cases
                                        </span>
                                        <br />
                                        <span style={{ lineHeight: '1.2' }}>
                                            2. Yang et al. Evaluating the accuracy of different respiratory specimens in the laboratory diagnosis and monitoring the viral shedding of 2019-nCoV infections.
                                        </span>
                                    </p>
                                    <p>
                                        <strong>Abbreviations</strong>
                                        <br />
                                        ICMR : Indian Council of Medical Research
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* </Tr> */}
                </React.Fragment>
            )}

            {/* rectangle 14 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "S0564" && accessionDataItem.orgId === 280) &&
                <React.Fragment key={index} >

                    {/* textbox 158 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: "7.07731in" }}>
                                <div style={{ color: '#000000', width: "7.00061in" }}>
                                    <p>
                                        <strong>
                                            Metropolis lab ICMR (Indian Council of Medical Research) registration no.
                                            = {item.Icrnumber}
                                        </strong>
                                    </p>
                                    <p style={{ fontSize: '6pt', fontWeight: 'bold' }}>&nbsp;</p>
                                    <p>
                                        <strong>Interpretation guidelines</strong>
                                        <br />
                                        <strong>{`A. For result as "Positive (DETECTED)":`}</strong>
                                    </p>
                                    <p>
                                        {` 1) “Detected” result indicates presence of SARS-CoV-2.`}
                                    </p>
                                    <p>
                                        2) A repeat test of freshly collected specimen may give different results due to the following:
                                    </p>
                                    <p>
                                        &nbsp;&nbsp;&nbsp;&nbsp;• From appearance of symptoms, Viral load reduces day by day and one may clear virus as early as
                                        4.3 days¹. As viral load reduces during recovery/resolution, the result of repeat testing, even within hours
                                        or days, can yield different results.
                                    </p>
                                    <p>
                                        &nbsp;&nbsp;&nbsp;&nbsp;• The new sample may have low viral load due to varied shedding of the virus.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* tablix 18 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.07731in" }}>
                                <p style={{ fontWeight: 'bold', color: '#000000' }}>
                                    {` B. For result as "Negative (NOT DETECTED)":`}
                                </p>
                                <p>
                                    1) “Not Detected” result indicates absence of SARS-CoV-2 in the given specimen. However, it does not rule out
                                    the infection completely and should not be used as the sole basis for making decisions related to treatment
                                    and other patient management decisions.
                                </p>
                                <p>
                                    2) “Not detected” result may be seen due to –
                                </p>
                                <p>
                                    &nbsp;&nbsp;&nbsp;&nbsp;• Test done too early or too late where the virus load is below detection limit.
                                </p>
                                <p>
                                    &nbsp;&nbsp;&nbsp;&nbsp;• Improperly collected and stored specimen.
                                </p>
                                <p>
                                    &nbsp;&nbsp;&nbsp;&nbsp;• Viral mutations.
                                </p>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 159 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.07731in" }}>
                                <div style={{ color: '#000000', width: "7.00061in" }}>
                                    <p>
                                        <strong>Disclaimers:</strong>
                                    </p>
                                    <p style={{lineHeight:1.2}}>
                                        1. Sensitivity of this test results depends upon the quality of the sample submitted for testing, stage of infection,
                                        type of the specimen collected for testing, medical history and clinical presentation.
                                    </p>
                                    <p style={{lineHeight:1.2}}>
                                        2. A careful consideration of the combination of epidemiological factors, stage of infection, clinical history,
                                        examination, other relevant investigation findings, and treatment history should be done when interpreting
                                        test results.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 160 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.07731in" }}>
                                <div style={{ color: '#000000', width: "7.00061in" }}>
                                    <p style={{ fontWeight: 'bold', color: '#000000' }}>
                                        Patient Instructions:
                                    </p>
                                    <p style={{lineHeight:1.2}}>
                                        • Details of all the positive patients will be communicated to Epidemiology Cell whom you are requested to
                                        support.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 162 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.07731in" }}>
                                <div style={{ color: '#000000', width: "7.00061in" }}>
                                    <p style={{ fontWeight: 'bold', color: '#000000' }}>
                                        References:
                                    </p>
                                    <p style={{lineHeight:1.2}}>
                                        1. Tao Ai et al. Correlation of Chest CT and RT-PCR Testing in Coronavirus Disease 2019 (COVID-19) in China:
                                        A Report of 1014 Cases
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>

                </React.Fragment>
            )}

            {/* rectangle 15 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "S0558" && accessionDataItem.orgId === 280) &&
                <React.Fragment key={index}>
                    {/* textox 163 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: '7.08269in' }}>
                                <div style={{ color: '#000000', width: "7.00061in" }}>
                                    <p style={{ color: '#000000', fontWeight: 'bold' }}>
                                        ICMR guidelines do not recommend sole dependence on Ct Value for patient management.
                                    </p>
                                    <p style={{ color: '#000000', fontWeight: 'bold', lineHeight: '1.3' }}>
                                        The kit used for this SARS CoV 2 RT PCR test at Metropolis Healthcare Ltd covers multiple targets and detects most of the possible mutations in current circulation such as the delta strain, etc. However, it may not be able to differentiate between them.
                                    </p>
                                    <p style={{ color: '#000000', fontWeight: 'bold', lineHeight: '1.3' }}>
                                        We are sending such samples suspected of mutant strains, which are recognized as significant, to the National Influenza Centre, Pune, for further genome sequencing as per the guidelines issued by ICMR and state as well as local government bodies.
                                    </p>
                                    <p style={{ color: '#000000', fontWeight: 'bold', lineHeight: '1.3' }}>
                                        Vaccination doesn’t protect against SARS CoV 2 reinfection, although vaccination may prevent against the development of severe disease. Such cases of reinfection post-vaccination may be detected by SARS CoV 2 RTPCR irrespective of symptoms.
                                    </p>
                                    <p style={{ color: '#000000', fontWeight: 'bold' }}>
                                        Metropolis lab ICMR registration no. =
                                        {item.Icrnumber}
                                    </p>
                                    <p style={{ color: '#000000', fontWeight: 'bold' }}>
                                        Interpretation guidelines
                                        <br />
                                        A. For result as Positive (DETECTED):
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                        1) <span style={{ fontFamily: "calibri", fontSize: '11pt' }}>Positive (DETECTED)</span> result indicates the presence of SARS-CoV-2.
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                        2) Each <span style={{ fontFamily: "calibri", fontSize: '11pt' }}>Positive (DETECTED)</span> result has been verified using a confirmatory test.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textox 167 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.08269in' }}>
                                <div style={{ color: '#000000', width: "7.00061in" }}>
                                    <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                        3) A repeat test of freshly collected specimen may give different result due to the following –
                                    </p>
                                    <ul style={{ paddingLeft: '20px', lineHeight: '1.3', marginBottom: '0',listStyle:'lower-alpha' }}>
                                        <li>
                                            From appearance of symptoms, Viral load reduces day by day and one may clear virus as early as 4.3 days¹. As viral load reduces during recovery/resolution, the result of repeat testing, even within hours or day/s, can yield different results.
                                        </li>
                                        <li>
                                            The new sample may have low viral load due to varied shedding of the virus.
                                        </li>
                                        <li>
                                            Inherent variability due to improper sample collection and inadequate storage while due care is taken at Metropolis.
                                        </li>
                                    </ul>
                                    <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                        4) 80% of patients with <span style={{ fontFamily: 'Calibri', fontSize: '11pt' }}>Positive (DETECTED)</span> result may be asymptomatic.
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                        5) A detected result does not distinguish between a viable/replicating organism and a non-viable organism.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* tablix 19 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.08269in' }}>
                                <div style={{ color: '#000000', width: "7.02742in" }}>
                                    <p style={{ color: '#000000', fontWeight: 'bold' }}>
                                        B. For result as Negative (NOT DETECTED):
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                        1) Negative (NOT DETECTED) result indicates the absence of SARS-CoV-2 in the given specimen. However, it does not rule out the infection completely and should not be used as the sole basis for making decisions related to treatment and other patient management decisions.
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                        2) Negative (NOT DETECTED) result may be seen due to -
                                    </p>
                                    <ul style={{ color: '#000000', lineHeight: '1.3',listStyle:'lower-alpha' }}>
                                        <li>RT PCR done on Nasopharyngeal swab having 44% false negativity.</li>
                                        <li>Test done too early or too late where the virus load is below detection limit.</li>
                                        <li>Improperly collected and stored specimen.</li>
                                        <li>Viral mutations</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textox 164 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.08269in' }}>
                                <div style={{ color: '#000000', width: "7.00061in" }}>
                                    <p style={{ color: '#000000', fontWeight: 'bold' }}>
                                        Disclaimers:
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                        1. RNA viruses like SARS-CoV-2 (COVID-19) have a lot of genetic variability, and it’s possible that certain virus detection kits cannot detect some strains of the viruses. Although efforts were made by manufacturers of the diagnostic kits to design the test assays that target the parts of the viral genome shared by all the different circulating viral strains, there still might be some mismatch between the primers and the probes used in the test and the target regions within the viruses.
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                        2. Sensitivity of this test result depends upon the quality of the sample submitted for testing, stage of infection, type of specimen collected for testing, medical history, and clinical presentation.
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                        3. All approved kits being used may also have different positive and negative predictive values leading to a mismatch of results.
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.3' }}>
                                        4. A careful consideration of a combination of epidemiological factors, stage of infection, clinical history, examination, other relevant investigation findings, and treatment history should be done when interpreting test results.
                                    </p>
                                    <p style={{ color: '#000000', fontWeight: 'bold' }}>
                                        Patient Instructions:
                                    </p>
                                    <ul style={{ color: '#000000', lineHeight: '1.3' }}>
                                        <li>Kindly consult the referring Physician/Authorized Govt. hospital for appropriate follow-up.</li>
                                        <li>Details of all the positive patients will be communicated to the Epidemiology Cell, whom you are requested to support.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textox 168 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.08269in' }}>
                                <div style={{ color: '#000000', width: "7.00061in" }}>
                                    <p>
                                        <strong>References: </strong>
                                        1. Tao Ai et al. Correlation of Chest CT and RT-PCR Testing in Coronavirus Disease 2019 (COVID-19) in China: A Report of 1014 Cases
                                        <br />
                                        2. Yang et al. Evaluating the accuracy of different respiratory specimens in the laboratory diagnosis and monitoring the viral shedding of 2019-nCoV infections.
                                    </p>
                                    <p>
                                        <strong>Abbreviations</strong>
                                        <br />
                                        ICMR : Indian Council of Medical Research
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                </React.Fragment>
            )}
            {/* tr */}
            {/* rectangle 18 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "S0558" && accessionDataItem.orgId === 291) &&
                <React.Fragment key={index}>

                    {/* textbox 178 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: '7.08269in' }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ fontWeight: 'bold', color: '#000000' }}>
                                        Interpretation guidelines
                                    </p>
                                    <p style={{ fontWeight: 'bold', color: '#000000' }}>
                                        A. For result as Positive (DETECTED):
                                    </p>
                                    <p style={{ textAlign: 'left', color: '#000000', lineHeight: '1.2' }}>
                                        <span style={{ fontWeight: 'normal' }}>1) </span>
                                        <span style={{ fontFamily: 'Calibri', fontSize: '11pt' }}>Positive (DETECTED)</span>
                                        <span style={{ fontWeight: 'normal' }}> result indicates presence of SARS-CoV-2.</span>
                                    </p>
                                    <p style={{ textAlign: 'left', color: '#000000', lineHeight: '1.2' }}>
                                        <span style={{ fontWeight: 'normal' }}>2) Each </span>
                                        <span style={{ fontFamily: 'Calibri', fontSize: '11pt' }}>Positive (DETECTED)</span>
                                        <span style={{ fontWeight: 'normal' }}> result has been verified using confirmatory test.</span>
                                    </p>
                                    <p style={{ textAlign: 'left', color: '#000000', lineHeight: '1.2' }}>
                                        <span style={{ fontWeight: 'normal' }}>3) False positive is rare globally.</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 182 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.08269in' }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ color: '#000000', textAlign: 'left', lineHeight: '1.2' }}>
                                        4) A repeat test of freshly collected specimen may give different result due to the following –
                                    </p>
                                    <p style={{ color: '#000000', textAlign: 'left', paddingLeft: '10px', lineHeight: '1.2' }}>
                                        a. From appearance of symptoms, Viral load reduces day by day and one may clear virus as early as 4.3 days¹. As viral load reduces during recovery/resolution, the result of repeat testing, even within hours or day/s, can yield different results.
                                    </p>
                                    <p style={{ color: '#000000', textAlign: 'left', paddingLeft: '10px', lineHeight: '1.2' }}>
                                        b. The new sample may have low viral load due to varied shedding of the virus.
                                    </p>
                                    <p style={{ color: '#000000', textAlign: 'left', paddingLeft: '10px', lineHeight: '1.2' }}>
                                        c. Inherent variability due to improper sample collection and inadequate storage while due care is taken at Metropolis.
                                    </p>
                                    <p style={{ color: '#000000', textAlign: 'left', lineHeight: '1.2' }}>
                                        5) 80% of patients with <span style={{ fontFamily: 'Calibri', fontSize: '11pt' }}>Positive (DETECTED)</span> result may be asymptomatic.
                                    </p>
                                    <p style={{ color: '#000000', textAlign: 'left', lineHeight: '1.2' }}>
                                        {`   6) A detected result does not distinguish between a viable/replicating organism and a non-viable organism.`}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* tablix 20 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.08269in' }}>
                                <div style={{ width: "7.02742in" }}>
                                    <p style={{ fontWeight: 'bold', color: '#000000', textAlign: 'left' }}>
                                        B. For result as Negative (NOT DETECTED):
                                    </p>
                                    <p style={{ color: '#000000', textAlign: 'left', lineHeight: '1.2' }}>
                                        {` 1) Negative (NOT DETECTED) result indicates absence of SARS-CoV-2 in the given specimen. However, it does not rule out the infection completely and should not be used as the sole basis for making decisions related to treatment and other patient management decisions.`}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.08269in' }}>
                                <div style={{ width: "7.02742in" }}>
                                    <p style={{ color: '#000000', textAlign: 'left', lineHeight: '1.2' }}>
                                        {`   2) Negative (NOT DETECTED) result may be seen due to:`}
                                    </p>
                                    <p style={{ color: '#000000', textAlign: 'left', paddingLeft: '10px', lineHeight: '1.2' }}>
                                        a. RT PCR done on Nasopharyngeal swab having 44% false negativity.
                                    </p>
                                    <p style={{ color: '#000000', textAlign: 'left', paddingLeft: '10px', lineHeight: '1.2' }}>
                                        b. Test done too early or too late where the virus load is below detection limit.
                                    </p>
                                    <p style={{ color: '#000000', textAlign: 'left', paddingLeft: '10px', lineHeight: '1.2' }}>
                                        c. Improperly collected and stored specimen.
                                    </p>
                                    <p style={{ color: '#000000', textAlign: 'left', paddingLeft: '10px', lineHeight: '1.2' }}>
                                        d. Viral mutations
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.08269in' }}>
                                <div style={{ width: "7.02742in" }}>
                                    <p style={{ color: '#000000', textAlign: 'left', lineHeight: '1.2' }}>
                                        {` 3) If a subsequent test is tested positive (detected), it may indicate an infection acquired subsequently or an increase in viral load to detectable level after the first test.`}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 179 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.08269in' }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ fontWeight: 'bold', color: '#000000' }}>
                                        Disclaimers:
                                    </p>
                                    <p style={{ color: '#000000', marginLeft: '1em', lineHeight: '1.2' }}>
                                        1. RNA viruses like SARS-CoV-2 (COVID-19) have a lot of genetic variability, and it’s possible that certain virus detection kits cannot detect some strains of the viruses. Although efforts were made by manufacturers of the diagnostic kits to design the test assays that target the parts of viral genome which are shared by all the different circulating viral strains, there still might be some mismatch between the primers and the probes used in the test and the target regions within the viruses.
                                    </p>
                                    <p style={{ color: '#000000', marginLeft: '1em', lineHeight: '1.2' }}>
                                        2. Sensitivity of this test result depends upon the quality of the sample submitted for testing, stage of infection, type of specimen collected for testing, medical history, and clinical presentation.
                                    </p>
                                    <p style={{ color: '#000000', marginLeft: '1em', lineHeight: '1.2' }}>
                                        3. All approved kits being used also may have different positive and negative predictive values, leading to mismatch of results.
                                    </p>
                                    <p style={{ color: '#000000', marginLeft: '1em', lineHeight: '1.2' }}>
                                        4. A careful consideration of the combination of epidemiological factors, stage of infection, clinical history, examination, other relevant investigation findings, and treatment history should be done when interpreting test results.
                                    </p>
                                    <p style={{ color: '#000000', marginLeft: '1em', lineHeight: '1.2' }}>
                                        5. Current knowledge about novel coronaviruses is evolving, and more studies may be required for further evaluation and review of the facts indicated in this report.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 180 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.08269in' }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ fontWeight: 'bold', color: '#000000' }}>
                                        Clinical Background:
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        COVID-19 is a new disease, caused by a novel (or new) coronavirus SARS-CoV-2. Reported illnesses have ranged from mild symptoms to severe illness and death for confirmed COVID-19 cases. Symptoms like Fever, Cough, and Shortness of breath may appear 2-14 days after exposure. The virus is thought to spread mainly from person-to-person, between people who are in close contact and through respiratory droplets. It can also spread from contact with infected surfaces or objects.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 184 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.08269in' }}>
                                <div style={{ width: "7.00061in" }}>
                                    <strong>References: </strong>
                                    <p style={{ color: '#000000', paddingLeft: '10px', lineHeight: '1.2' }}>
                                        1. Tao Ai et al. Correlation of Chest CT and RT-PCR Testing in Coronavirus Disease 2019 (COVID-19) in China: A Report of 1014 Cases
                                    </p>
                                    <p style={{ color: '#000000', paddingLeft: '10px', lineHeight: '1.2' }}>
                                        2. Yang et al. Evaluating the accuracy of different respiratory specimens in the laboratory diagnosis and monitoring the viral shedding of 2019-nCoV infections.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>

                </React.Fragment>
            )}

            {/* textbox 172 check*/}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "H0056" && accessionDataItem.orgId === 242) &&
                <React.Fragment key={index}>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: '7.00061in' }}>
                                <p>
                                    <strong>Lower Limit of quantification :</strong> 11.1 IU/ml
                                </p>
                                <p>
                                    <strong>Linear range :</strong> 25-10,000,000 IU/ml
                                </p>
                                <p>
                                    <strong>Specimen type :</strong> Plasma
                                </p>
                                <p><strong>NOTE:</strong></p>

                                <p><strong>1.</strong> This assay is a quantitative assay used for monitoring patients on therapy and not a qualitative assay used for screening. Hence “not detected” result should not be considered as HCV status negative for the patient.</p>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.00061in' }}>
                                <p><strong>2. Clinical utility:</strong></p>
                                <ul>
                                    <li>Estimate of level of HCV RNA replication at baseline and during treatment.</li>
                                    <li>Guide for duration of antiviral therapy.</li>
                                    <li>Confirm resolution of infection and sustained virologic response (SVR).</li>
                                </ul>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4} >
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.00061in' }}>
                                <p><strong>3. Limitations of assay:</strong></p>
                                <ul>
                                    <li>PCR is a highly sensitive technique; common results for paradoxical results are contamination during specimen collection, selection of inappropriate specimen and inherent PCR inhibitors in the sample.</li>
                                    <li>Confirmed HCV cases may have viral load below this detection limit, hence, the results below 11.1 IU/mL do not indicate that the patient is negative for HCV.</li>
                                    <li>All the reports must be correlated with clinical status and history of the patient.</li>
                                </ul>
                            </div>
                        </div>
                    </Tr>
                </React.Fragment>
            )}

            {/* rectangle 11 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "S0564") &&
                <React.Fragment key={index}>

                    {/* testbox 149 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ color: '#000000' }}>
                                        <strong>Metropolis lab ICMR registration no. <div>{item.Icrnumber}</div></strong>
                                    </p>
                                    <p style={{ color: '#000000' }}>
                                        <strong>Interpretation guidelines</strong>
                                    </p>
                                    <p style={{ color: '#000000' }}>
                                        <strong>A. For result as “DETECTED”: </strong>
                                    </p>
                                    <p style={{ textAlign: 'left', color: '#000000', lineHeight: '1.2' }}>
                                        {` 1) Detected result indicates presence of SARS-CoV-2.`}
                                    </p>
                                    <p style={{ textAlign: 'left', color: '#000000', lineHeight: '1.2' }}>
                                        {`   2) False positive is rare globally.`}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* testbox 155 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        {` 3) A repeat test of freshly collected specimen may give different results due to the following –`}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <ul style={{ color: '#000000', lineHeight: '1.2',listStyle:'lower-alpha' }}>
                                        <li style={{lineHeight: '1.2'}}>
                                             From appearance of symptoms, Viral load reduces day by day and one may clear virus as early
                                            as 4.3 days¹. As viral load reduces during recovery/resolution, the result of repeat testing, even
                                            within hours or days, can yield different results.
                                        </li>
                                        <li style={{lineHeight: '1.2'}}>
                                            The new sample may have low viral load due to varied shedding of the virus.
                                        </li>
                                        <li style={{lineHeight: '1.2'}}>
                                         Inherent variability due to improper sample collection and inadequate storage while due care is taken at Metropolis.
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        {` 4) 80% of patients with “Detected” result may be asymptomatic.`}
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        {` 5) A detected result does not distinguish between a viable/replicating organism and a non-viable organism.`}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* testbox 157 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ color: '#000000' }}>
                                        <strong>B. For result as “NOT DETECTED”: </strong>
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        {` 1) “Not Detected” result indicates absence of SARS-CoV-2 in the given specimen. However, it does not
                                rule out the infection completely and should not be used as the sole basis for making decisions related
                                to treatment and other patient management decisions.`}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        {`  2) “Not detected” result may be seen due to -`}
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.2',paddingLeft:'10px' }}>
                                        <strong>a.</strong> RT PCR done on Nasopharyngeal swab having 44% false negativity.
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.2',paddingLeft:'10px' }}>
                                        <strong>b.</strong> Test done too early or too late where the virus load is below detection limit.
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.2',paddingLeft:'10px' }}>
                                        <strong>c.</strong> Improperly collected and stored specimen.
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.2',paddingLeft:'10px' }}>
                                        <strong>d.</strong> Viral mutations.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        {` 3) If a subsequent test is tested positive (detected), it may indicate an infection acquired subsequently or  increase in viral load to detectable level after the first test.`}
                                    </p>
                                   
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* testbox 153 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ color: '#000000' }}>
                                        <strong>Disclaimers:</strong>
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        1. RNA viruses like SARS-CoV-2 (COVID 19) have a lot of genetic variability and it’s possible that certain virus detection kits test cannot detect some strains of the viruses. Although efforts were made by manufacturers of the diagnostic kits to design the test assays that target the parts of the viral genome which are shared by all the different circulating viral strains, there still might be some mismatch between the primers and the probes used in the test and the target regions within the viruses.
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        2. Sensitivity of this test results depends upon the quality of the sample submitted for testing, stage of infection, type of the specimen collected for testing, medical history, and clinical presentation.
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        3. All approved kits being used also may have different positive and negative predictive values leading to mismatch of results.
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        4. A careful consideration to the combination of epidemiological factors, stage of infection, clinical history, examination, other relevant investigation findings, and treatment history should be done when interpreting test results.
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        5. Current knowledge about novel coronaviruses is evolving and more studies may be required for further evaluation and review of facts indicated in this report.
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        <strong>Patient Instructions:</strong>
                                    </p>
                                    <ul style={{ color: '#000000', lineHeight: '1.2' }}>
                                        <li>Kindly consult referring Physician/Authorized Govt. hospital for appropriate follow up.</li>
                                        <li>Details of all the positive patients will be communicated to the Epidemiology Cell whom you are requested to support.</li>
                                        <li>“Detected” status needs to be notified to the appropriate authorities as per the existing rules/regulations, while we shall also be doing the same.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* testbox 154 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ color: '#000000' }}>
                                        <strong>Clinical Background:</strong>
                                    </p>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        COVID-19 is a new disease, caused by a novel (or new) coronavirus SARS-CoV-2. Reported illnesses have ranged from mild symptoms to severe illness and death for confirmed COVID-19 cases. Symptoms like Fever, Cough, and Shortness of breath may appear 2-14 days after exposure. The virus is thought to spread mainly from person-to-person, between people who are in close contact and through respiratory droplets. It can also spread from contact with infected surfaces or objects.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* testbox 156 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in" }}>
                                    <p style={{ color: '#000000', lineHeight: '1.2' }}>
                                        <strong>References:</strong>
                                        <br />
                                        1. Tao Ai et al. Correlation of Chest CT and RT-PCR Testing in Coronavirus Disease 2019 (COVID-19) in China: A Report of 1014 Cases
                                        <br />
                                        2. Yang et al. Evaluating the accuracy of different respiratory specimens in the laboratory diagnosis and monitoring the viral shedding of 2019-nCoV infections.
                                    </p>
                                    <p style={{ color: '#000000' }}>
                                        <strong>Abbreviations</strong>
                                        <br />
                                        ICMR : Indian Council of Medical Research
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                </React.Fragment>
            )}

            {/* rectangle 8 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "S0562") &&
                <React.Fragment key={index}>

                    {/* textbox 94 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: '7.11555in' }}>
                                <div style={{ width: '6.95798in' }}>
                                    <div style={{ fontWeight: 'bold' }}>
                                        Result Interpretation:
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* tablix 22 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.09815in' }}>
                                <table style={{ borderCollapse: 'collapse', width: '100%' }}>
                                    <colgroup>
                                        <col style={{ width: '2.32005in' }} />
                                        <col style={{ width: '2.38905in' }} />
                                        <col style={{ width: '2.38905in' }} />
                                    </colgroup>
                                    <tbody>
                                        <tr style={{ height: '0.03125in' }}>
                                            <td style={{ border: '1px solid LightGrey', padding: '2pt' }}>
                                                <div style={{ padding: '2pt', wordBreak: 'break-word' }}>
                                                    <strong>Results (genome equivalents/ml)</strong>
                                                </div>
                                            </td>
                                            <td colSpan={2} style={{ border: '1px solid LightGrey', padding: '2pt' }}>
                                                <div style={{ padding: '2pt', wordBreak: 'break-word' }}>
                                                    Interpretation
                                                </div>
                                            </td>
                                        </tr>
                                        <tr style={{ height: '0.03125in' }}>
                                            <td style={{ border: '1px solid LightGrey', padding: '2pt' }}>
                                                <div style={{ padding: '2pt', wordBreak: 'break-word' }}>
                                                    <strong>Below 350</strong>
                                                </div>
                                            </td>
                                            <td colSpan={2} style={{ border: '1px solid LightGrey', padding: '2pt' }}>
                                                <div style={{ padding: '2pt', wordBreak: 'break-word' }}>
                                                    The viral RNA copies may be present but it may be below the detection limit of the assay or <strong>SARS CoV-2 RNA Not detected</strong>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr style={{ height: '0.03125in' }}>
                                            <td style={{ border: '1px solid LightGrey', padding: '2pt' }}>
                                                <div style={{ padding: '2pt', wordBreak: 'break-word' }}>
                                                    <strong>350 - 5000000</strong>
                                                </div>
                                            </td>
                                            <td colSpan={2} style={{ border: '1px solid LightGrey', padding: '2pt' }}>
                                                <div style={{ padding: '2pt', wordBreak: 'break-word' }}>
                                                    <strong>SARS CoV-2 RNA detected</strong> within the linear range of the assay
                                                </div>
                                            </td>
                                        </tr>
                                        <tr style={{ height: '0.03125in' }}>
                                            <td style={{ border: '1px solid LightGrey', padding: '2pt' }}>
                                                <div style={{ padding: '2pt', wordBreak: 'break-word' }}>
                                                    <strong>Above 5000000</strong>
                                                </div>
                                            </td>
                                            <td colSpan={2} style={{ border: '1px solid LightGrey', padding: '2pt' }}>
                                                <div style={{ padding: '2pt', wordBreak: 'break-word' }}>
                                                    <strong>SARS CoV-2 RNA detected</strong> above the linear range of the assay
                                                </div>
                                            </td>
                                        </tr>
                                        <tr style={{ height: '0.03125in' }}>
                                            <td style={{ border: '1px solid LightGrey', padding: '2pt' }}>
                                                <div style={{ padding: '2pt', wordBreak: 'break-word' }}>
                                                    <strong>Result Invalid</strong>
                                                </div>
                                            </td>
                                            <td colSpan={2} style={{ border: '1px solid LightGrey', padding: '2pt' }}>
                                                <div style={{ padding: '2pt', wordBreak: 'break-word' }}>
                                                    New sample required, due to inappropriate specimen collection, transportation, and inherent PCR inhibitors in the samples.
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 136 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: "6.95951in" }}>
                                <p>
                                    <strong>Test Notes:</strong>
                                </p>
                                <p style={{ lineHeight: '1.2' }}>
                                    1. This assay is a quantitative assay that may be used for monitoring purposes in known COVID-19 positive cases by RT-PCR.
                                    <br />
                                    2. This test should not be used for diagnostic purposes.
                                    <br />
                                    3. This assay is not a qualitative assay and should not be used qualitatively for screening purposes.
                                    <br />
                                    4. The test SARS CoV-2 VIRUS QUANTITATIVE (viral load) is not meant to replace other existing tests and investigations meant for SARS CoV 2.
                                    <br />
                                    5. A repeat test of freshly collected specimen may give different results due to the following:
                                    <br />
                                    {`  a) From appearance of symptoms, viral load reduces day by day, and one may clear the virus as early as 4.3 days.`}
                                    <br />
                                    {` b) As viral load reduces during recovery/resolution, the result of repeat testing, even within hours or day(s), can yield different results.`}
                                    <br />
                                    {` c) The new sample may have low viral load due to varied shedding of the virus.`}
                                    <br />
                                    {`  d) Inherent variability due to improper sample collection and inadequate storage while due care is taken at Metropolis. 80% of patients who are harboring the viral RNA may be asymptomatic.`}
                                    <br />
                                    {`  e) Result of this assay does not distinguish between a viable/replicating organism and a non-viable organism.`}
                                </p>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 137 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "6.97954in" }}>
                                <p>
                                    <strong>Clinical Background:</strong>
                                </p>
                                <p style={{ lineHeight: '1.2' }}>
                                    1. COVID-19 is a new disease, caused by a novel (or new) coronavirus SARS-CoV-2. Reported illnesses have ranged from mild symptoms to severe illness and death for confirmed COVID-19 cases. Symptoms like fever, cough, and shortness of breath may appear 2-14 days after exposure.
                                    <br />
                                    2. The virus is thought to spread mainly from person-to-person, between people who are in close contact and through respiratory droplets. It can also spread from contact with infected surfaces or objects.
                                </p>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "6.97954in" }}>
                                <p>
                                    <strong>Limitation of the Assay:</strong>
                                </p>
                                <p style={{ lineHeight: '1.2' }}>
                                    PCR is a highly sensitive technique; common reasons for paradoxical results are contamination during specimen collection, selection of inappropriate specimens, and inherent PCR inhibitors in the sample.
                                </p>
                                <p style={{ lineHeight: '1.2' }}>
                                    <strong>Note:</strong> The test was validated in-house, and its performance characteristics are determined at Metropolis Healthcare Ltd.
                                </p>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 138 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "6.94715in" }}>
                                <p>
                                    <strong>Disclaimers:</strong>
                                </p>
                                <p style={{ lineHeight: '1.2' }}>
                                    1. RNA viruses like SARS-CoV-2 (COVID-19) have a lot of genetic variability, and it’s possible that certain virus detection kits cannot detect some strains of the viruses. Although efforts were made by manufacturers of the diagnostic kits to design the test assays that target the parts of the viral genome shared by all the different circulating viral strains, there still might be some mismatch between the primers and the probes used in the test and the target regions within the viruses.
                                    <br />
                                    2. Sensitivity of this test results depends upon the quality of the sample submitted for testing, stage of infection, type of the specimen collected for testing, medical history, and clinical presentation.
                                    <br />
                                    3. All approved kits being used also may have different positive and negative predictive values, leading to a mismatch of results.
                                    <br />
                                    4. Careful consideration of epidemiological factors, stage of infection, clinical history, examination, other relevant investigation findings, and treatment history should be done when interpreting test results.
                                    <br />
                                    5. Current knowledge about novel coronaviruses is evolving, and more studies may be required for further evaluation and review of the facts indicated in this report.
                                </p>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 139 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "6.94715in" }}>
                                <p>
                                    <strong>References:</strong>
                                </p>
                                <p style={{ lineHeight: '1.2' }}>
                                    1. Tao Ai et al. Correlation of Chest CT and RT-PCR Testing in Coronavirus Disease 2019 (COVID-19) in China: A Report of 1014 Cases.
                                    <br />
                                    2. Yang et al. evaluating the accuracy of different respiratory specimens in the laboratory diagnosis and monitoring the viral shedding of 2019-nCoV infections.
                                </p>
                                <p>
                                    <strong>Abbreviations</strong>
                                </p>
                                <p>
                                    ICMR: Indian Council of Medical Research
                                </p>
                            </div>
                        </div>
                    </Tr>
                </React.Fragment>
            )}

            {/* rectangle 10 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "S8021") &&
                <React.Fragment key={index}>
                    {/* textbox 142 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: '7.056in' }}>
                                <div style={{ width: "7.00061in" }}>
                                    <div style={{ fontWeight: 'bold', fontSize: '11pt', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                        ICMR registration no. <span>{item.Icrnumber}</span>
                                    </div>
                                    <div style={{ fontWeight: 'bold' }}></div>
                                    <div style={{ fontWeight: 'bold', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                        Interpretation guidelines
                                    </div>
                                    <div style={{ fontWeight: 'bold', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                        <br />
                                    </div>
                                    <div style={{ color: '#000000', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none' }}>
                                        ICMR guidelines do not recommend sole dependence on CT Value for patient management.
                                    </div>
                                    <div style={{ fontWeight: 'bold', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                        A. For result as “DETECTED”:
                                    </div>
                                    <div style={{ color: '#000000', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', textAlign: 'left' }}>
                                        {` 1) Detected result indicates presence of SARS-CoV-2.`}
                                    </div>
                                    <div style={{ color: '#000000', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', textAlign: 'left' }}>
                                        {` 2) A repeat test of freshly collected specimen may give different result due to the following`}
                                    </div>
                                    <div style={{ color: '#000000', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', textAlign: 'left' }}>
                                        &nbsp;&nbsp;&nbsp;&nbsp;a. From appearance of symptoms, viral load reduces day by day and one may clear virus as early as 4.3 days¹. As viral load reduces during recovery/resolution, the result of repeat testing, even within hours or day/s, can yield different results.
                                    </div>
                                    <div style={{ color: '#000000', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', textAlign: 'left' }}>
                                        &nbsp;&nbsp;&nbsp;&nbsp;b. The new sample may have low viral load due to varied shedding of the virus.
                                    </div>
                                    <div style={{ color: '#000000', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', textAlign: 'left' }}>
                                        &nbsp;&nbsp;&nbsp;&nbsp;c. Inherent variability due to improper sample collection and inadequate storage while due care is taken at Metropolis.
                                    </div>
                                    <div style={{ color: '#000000', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', textAlign: 'left' }}>
                                        {` 3) 80% of patients with “Detected” result may be asymptomatic.`}
                                    </div>
                                    <div style={{ color: '#000000', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', textAlign: 'left' }}>
                                        A detected result does not distinguish between a viable/replicating organism and a non-viable organism
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 151 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.056in' }}>
                                <div style={{ width: "7.02979in" }}>
                                    <div style={{ fontWeight: 'bold', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                        B. For result as “NOT DETECTED”:
                                    </div>

                                    <div style={{ color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                        {`  1) “Not Detected” result indicates absence of SARS-CoV-2 in the given specimen. However, it does not rule out the infection completely and should not be used as the sole basis for making decisions related to treatment and other patient management decisions.`}
                                        <br />
                                        {` 2) “Not detected” result may be seen due to -`}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.056in' }}>
                                <div style={{ width: "7.02979in" }}>
                                    <div style={{ color: '#000000', fontStyle: 'normal', textDecoration: 'none',paddingLeft:'10px' }}>
                                        a. RT PCR done on Nasopharyngeal swab having 44% false negativity.
                                    </div>

                                    <div style={{ color: '#000000', fontStyle: 'normal', textDecoration: 'none',paddingLeft:'10px'  }}>
                                        b. Test done too early or too late where the virus load is below detection limit.
                                    </div>

                                    <div style={{ color: '#000000', fontStyle: 'normal', textDecoration: 'none',paddingLeft:'10px'  }}>
                                        c. Improperly collected and stored specimen.
                                    </div>

                                    <div style={{ color: '#000000', fontStyle: 'normal', textDecoration: 'none',paddingLeft:'10px'  }}>
                                        d. Viral mutations
                                    </div>

                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.056in' }}>
                                <div style={{ width: "7.02979in" }}>
                                    <div style={{ color: '#000000', fontStyle: 'normal', textDecoration: 'none', marginTop: '10px' }}>
                                        If a subsequent test is tested positive (detected), it may indicate an infection acquired subsequently or increase in viral load to detectable level after the first test.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 147 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.056in' }}>
                                <div style={{ width: "7.00061in" }}>
                                    <div style={{ fontWeight: 'bold', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                        Disclaimers:
                                    </div>

                                    <div style={{ color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                        1. RNA viruses like SARS-CoV-2 (COVID 19) have a lot of genetic variability and it’s possible that certain virus detection kits test cannot detect some strains of the viruses.
                                        <br />
                                        2. Sensitivity of this test results depends upon the quality of the sample submitted for testing, stage of infection, type of the specimen collected for testing, medical history and clinical presentation.
                                        <br />
                                        3. A careful consideration to combination of epidemiological factors, stage of infection, clinical history,
                                        examination, other relevant investigation findings and treatment history should be done when interpreting test results.
                                        <br />
                                        4. Current knowledge about novel coronaviruses is evolving and more studies may be required for further evaluation and review of facts indicated in this report.
                                    </div>

                                    <div style={{ fontWeight: 'bold', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                        Patient Instructions:
                                    </div>

                                    <ul>
                                        <li>
                                            <span style={{ color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                                Kindly consult doctor for appropriate follow up.
                                            </span>
                                        </li>
                                        <li>
                                            <span style={{ color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                                All reports are notified to the appropriate authorities as per the existing rules/regulations.
                                            </span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 150 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.056in' }}>
                                <div style={{ width: "7.00061in" }}>
                                    <div style={{ fontWeight: 'bold', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                        References:
                                    </div>
                                    <div style={{ color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                        1. Tao Ai et al. Correlation of Chest CT and RT-PCR Testing in Coronavirus Disease 2019 (COVID-19) in China: A Report of 1014 Cases
                                        <br />
                                        2. Yang et al. Evaluating the accuracy of different respiratory specimens in the laboratory diagnosis and monitoring the viral shedding of 2019-nCoV infections.
                                    </div>
                                    <div style={{ fontWeight: 'bold', color: '#000000', fontStyle: 'normal', textDecoration: 'none', marginTop: '10px' }}>
                                        Abbreviations
                                    </div>

                                    <div style={{ color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                        ICMR : Indian Council of Medical Research
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                </React.Fragment>
            )}


            {/* rectangle 16 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "C8369") &&
                <React.Fragment key={index}>

                    {/* textbox 165 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: "7.10066in" }}>
                                <div style={{ width: '7.06324in', color: '#000000' }}>
                                    <div>
                                        <strong>Metropolis lab ICMR registration no</strong>
                                        <span>. </span>
                                        <strong>{item.Icrnumber}</strong>
                                    </div>
                                    <div />
                                    <div>
                                        <strong>Interpretation guidelines:</strong>
                                    </div>
                                    <div>
                                        <strong>A. For result SARS-CoV-2 (COVID-19) as “DETECTED”:</strong>
                                    </div>
                                    <div style={{ lineHeight: '1.2',fontWeight:'bold' }}>{`1) “Detected” result indicates presence of SARS-CoV-2.`}</div>
                                    <div style={{ lineHeight: '1.2',fontWeight:'bold' }}>{`2) A repeat test of freshly collected specimen may give different results due to the following:`}</div>
                                    <ul style={{ lineHeight: '1.2', marginBottom: '0' }}>
                                        <li>
                                            From the appearance of symptoms, viral load reduces day by day, and one may clear the virus as early as
                                            4.3 days¹. As viral load reduces during recovery/resolution, the result of repeat testing, even within hours or day/s, can yield different results.</li>
                                        <li>
                                            The new sample may have low viral load due to varied shedding of the virus.
                                        </li>
                                        <li>
                                            80% of patients with “Detected” result may be asymptomatic.
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 173 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.10066in" }}>
                                <div style={{ width: '7.07314in', color: "#000000" }}>
                                    <div style={{ lineHeight: '1.2' }}>
                                        <strong>B. For result SARS-CoV-2 (COVID-19) as “NOT DETECTED”: (Note: S gene drop out screening not applicable in such cases)</strong>
                                    </div>
                                    <div style={{ lineHeight: '1.2' }}>
                                        <strong>1) “Not Detected” result indicates absence of SARS-CoV-2 in the given specimen.</strong> However, it does not rule out the infection completely and should not be used as the sole basis for making decisions related to treatment and other patient management decisions.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.10066in" }}>
                                <div style={{ width: '7.07314in', color: "#000000" }}>
                                    <strong>
                                        2) “Not detected” result may be seen due to –
                                    </strong>
                                    <ul style={{ lineHeight: '1.2', marginBottom: '0' }}>
                                        <li>Test done too early or too late where the virus load is below detection limit.</li>
                                        <li>Improperly collected and stored specimen.</li>
                                        <li>Viral mutations.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* tablix 23 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '5px' }}>
                            <div style={{ width: "7.10066in" }}>
                                <div style={{ width: '7.07314in', color: "#000000" }}>
                                    <table>
                                        <tr >
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', width: "0.85911in", height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt', color: '#000000' }}>Orf 1 ab gene</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', width: "0.78592in", height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>gene</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', width: "0.90854in", height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>N gene S gene</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', width: "1.69395in", height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>Conclusion</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', width: "2.83826in", height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt', color: '#000000' }}>Interpretation</div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>Detected</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>Detected</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>Not Detected</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>S gene knock out</div>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>(S gene target failure or S gene drop out)</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', height: '0.03125in' }}>
                                                {/* <div style={{ fontSize: '8pt' }}> </div> */}
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>
                                                    • Probable COVID19 variant eg Omicron Cluster BA.1. For confirmation whole genome sequencing recommended
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>Detected</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>Detected</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>Detected</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>No S gene knock out</div>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>(No S gene target failure or</div>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>No S gene drop out)</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', height: '0.03125in' }}>
                                                {/* <div style={{ fontSize: '8pt' }}> </div> */}
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>• Ancestral or Wuhan strain</div>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>• COVID variant other than Omicron Cluster BA1</div>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>• Other possible variant</div>
                                            </td>
                                        </tr>
                                        <tr >
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>Not Detected</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>Not Detected</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>Not Detected</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', textAlign: 'center', height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>Not applicable</div>
                                            </td>
                                            <td style={{ border: 'solid', padding: '2pt', verticalAlign: 'middle', height: '0.03125in' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '8pt' }}>
                                                    • SARS CoV 2 (COVID-19) Not detected. Refer to point B above in the interpretation
                                                </div>
                                            </td>
                                        </tr>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 171 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: "7.10066in" }}>
                                <div style={{ width: '7.00061in', color: "#000000" }}>
                                    <div style={{ fontWeight: 'bold', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                        Limitation of the assay:
                                    </div>
                                    <div style={{ color: '#000000', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none' }}>
                                        This results of this test is only for screening purposes. For confirmation of results / Definitive results - whole genome sequencing is recommended to know the exact SARS CoV2 (COVID 19) variant.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 169 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: "7.10066in" }}>
                                <div style={{ width: '7.00061in', color: "#000000" }}>
                                    <strong>Disclaimers:</strong>
                                    <div>
                                        <span> 1. RNA viruses like SARS-CoV-2 (COVID-19) have a lot of genetic variability, and it’s possible that certain virus detection kits cannot detect some strains of the viruses. Although efforts were made by manufacturers </span>
                                        detection kits to design the test assays that target the parts of the viral genome which are shared by all the different circulating viral strains, there still might be some mismatch between the primers and the probes used in the test and the target regions within the viruses.
                                    </div>
                                    <div>
                                        2. All approved kits being used may also have different positive and negative predictive values leading to mismatch of results.
                                    </div>
                                    <div>
                                        3. A careful consideration of a combination of epidemiological factors, stage of infection, clinical history, examination, other relevant investigation findings, and treatment history should be done when interpreting test results.
                                    </div>
                                    <div>
                                        4. Current knowledge about novel coronaviruses is evolving, and more studies may be required for further evaluation and review of facts indicated in this report.
                                    </div>
                                    <div>
                                        5. Sensitivity of these test results depends upon the quality of the sample submitted for testing, stage of infection, type of the specimen collected for testing, medical history, and clinical presentation.
                                    </div>

                                    <div style={{ paddingTop: '10px' }}>
                                        <strong>Patient Instructions:</strong>
                                    </div>
                                    <div>
                                        Kindly consult the referring Physician/Authorized Govt. hospital for appropriate follow-up.
                                    </div>
                                    <div>
                                        Details of all the positive patients will be communicated to the Epidemiology Cell whom you are requested to support.
                                    </div>
                                    <div>
                                        “Detected” status needs to be notified to the appropriate authorities as per the existing rules/regulations, while we shall also be doing the same.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 174 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: "7.10066in" }}>
                                <div style={{ width: '7.00061in', color: "#000000" }}>
                                    <div>
                                        <strong>References: </strong>
                                        <div>
                                            1. Tao Ai et al. Correlation of Chest CT and RT-PCR Testing in Coronavirus Disease 2019 (COVID-19) in China: A Report of 1014 Cases
                                        </div>
                                        <div>
                                            2. Yang et al. Evaluating the accuracy of different respiratory specimens in the laboratory diagnosis and monitoring the viral shedding of 2019-nCoV infections.
                                        </div>
                                    </div>
                                    <div style={{ paddingTop: '10px' }}>
                                        <strong>Abbreviations</strong>
                                    </div>
                                    <div>
                                        ICMR: Indian Council of Medical Research
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>

                </React.Fragment>
            )}

            {/* rectangle 6 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "S0559_ZM") &&
                <React.Fragment key={index}>

                    {/* tablix 11 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: '7.06254in' }}>
                                <div style={{ width: '7.02742in', color: '#000000' }}>
                                    <div>
                                        <div style={{ display: 'flex' }}>
                                            <div style={{ padding: '', border: 'none', flexGrow: 3 }}>
                                                <div style={{ fontWeight: 'bold' }}>
                                                    TEST PERFORMED ON MOH Approved Abbott Panbio™ COVID-19 Ag Rapid Test Device
                                                </div>
                                                <div style={{ marginTop: '4px' }} />
                                            </div>
                                            <div />
                                            <div />
                                        </div>
                                    </div>
                                    <div >
                                        <div style={{ display: 'flex' }}>
                                            <div style={{ padding: '', border: 'none', flexGrow: 3 }}>
                                                <div>
                                                    <span style={{ fontWeight: 'bold' }}>Test description : </span>
                                                    This test is a rapid immunochromatographic assay for qualitative detection of specific antigens to Severe Acute Respiratory Syndrome Coronavirus 2 (SARS-CoV-2) present in human nasopharynx.
                                                </div>
                                                <div style={{ marginTop: '4px' }} />
                                                <div>
                                                    <span style={{ fontWeight: 'bold' }}>Test interpretation : </span>
                                                    This COVID-19 antigen test provides only an initial screening test result. More specific alternative diagnostic methods should be used in order to obtain the confirmation of SARS-CoV-2 infection.
                                                </div>
                                                <div>
                                                    <span>A. For result which are reported as “DETECTED”:</span>
                                                </div>
                                                <div style={{paddingLeft:'5px'}}>
                                                    1. A detected result indicates the presence of SARS-CoV-2 in the given specimen.
                                                    <br />
                                                    2. This is considered a true positive result.
                                                    <br />
                                                    3. Detection of antigen does not rule out coinfection with other pathogens.
                                                </div>
                                                <div>
                                                    4. A repeat test of freshly collected specimen may give different result due to the following –
                                                </div>
                                                <div style={{ paddingLeft: '10px' }}>
                                                    a. Viral load reduces day by day, and one may clear virus as early as 4.3 days.
                                                    <sup>¹</sup>
                                                </div>
                                                <div style={{ paddingLeft: '10px' }}>
                                                    b. The new sample may have low viral load due to variable shedding of the virus.
                                                </div>
                                                <div style={{ paddingLeft: '10px' }}>
                                                    c. Inherent variability due to improper sample collection and inadequate storage
                                                    while due care is taken at Metropolis laboratories.
                                                </div>
                                                <div>
                                                    5. 80% of patients with “Detected” result may be asymptomatic.
                                                </div>
                                                <div>
                                                    6. A detected result does not distinguish between a viable/replicating organism and a non-viable organism.
                                                </div>
                                            </div>
                                            <div />
                                            <div />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 99 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06254in' }}>
                                <div style={{ width: '7.00061in', color: '#000000' }}>
                                    <p>
                                        B. For result which are reported as “NOT DETECTED”:
                                      
                                       
                                    </p>
                                    <p  style={{paddingLeft:'10px'}}>
                                    i. “Not Detected” result indicates the absence of antigens of SARS-CoV-2 in the given specimen.
                                        However, it does not rule out the infection with SARS-CoV-2 completely, and as the level
                                        of the antigen may be beyond the detection limit of this assay and/or the quality specimen
                                        submitted for testing.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06254in' }}>
                                <div style={{ width: '7.00061in', color: '#000000' }}>
                                    <p style={{paddingLeft:'10px'}}>
                                        ii. A single not detected test result by SARS-CoV-2 antigen test should not be used as the sole
                                        basis for making decisions related to treatment and other patient management decisions.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06254in' }}>
                                <div style={{ width: '7.00061in', color: '#000000' }}>
                                    <p style={{paddingLeft:'10px',fontWeight:'bold'}}>
                                        iii. In symptomatic individuals, Not detected (non-reactive / negative) antigen test results , should be confirmed by sequential testing for SARS-CoV-2 real-time RT PCR test.
                                      
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* tablix 12 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06254in' }}>
                                <div style={{ width: '7.02742in', color: '#000000' }}>
                                    <div>
                                        <div style={{ display: 'flex' }}>
                                            <div style={{ padding: '0', border: 'none', flexGrow: 3 }}>
                                                <div>
                                                    {` 2) “Not detected” result may be seen due to -`}
                                                </div>
                                                <ol style={{marginBottom:0,listStyle:'lower-roman'}}>
                                                    <li>
                                                    False negativity associated with the test.
                                                    </li>
                                                    <li>Test done too early or too late where the virus load is below detection limit.</li>
                                                    <li>Improperly collected and stored specimen.</li>
                                                    <li>Presence of viral mutations.</li>
                                                </ol>
                                              

                                            </div>
                                            <div />
                                            <div />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06254in' }}>
                                <div style={{ width: '7.02742in', color: '#000000' }}>
                                    <div>
                                        <div style={{ display: 'flex' }}>
                                            <div style={{ padding: '0', border: 'none', flexGrow: 3 }}>
                                                <div style={{ marginTop: '4px',lineHeight:1.2 }} />
                                                <div>
                                                    {`  3) If a subsequent Antigen test is tested positive (detected), it may indicate an infection acquired subsequently or  increase in viral load to detectable level after the first test.`}
                                                </div>
                                                
                                            </div>
                                            <div />
                                            <div />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06254in' }}>
                                <div style={{ width: '7.02742in', color: '#000000' }}>
                                    <div>
                                        <div style={{ display: 'flex' }}>
                                            <div style={{ padding: '0', border: 'none', flexGrow: 3 }}>
                                                <div style={{ marginTop: '4px',lineHeight:1.2 }} />
                                                <div>
                                                    {`  4) A careful consideration to combination of epidemiological factors, stage of infection, clinical history,
                                                    examination, other relevant investigation findings, and treatment history should be done when interpreting test results.`}

                                                </div>
                                                
                                                
                                                <div style={{ marginTop: '4px',lineHeight:1.2 }} />
                                                <div>
                                                    {` 5) Current knowledge about novel coronaviruses is evolving, and more studies may be required for further
                                                     evaluation and review of facts indicated in this report.
                                                    `}
                                                </div>
  
                                            </div>
                                            <div />
                                            <div />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 98 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06254in' }}>
                                <div style={{ width: '7.00061in', color: '#000000' }}>
                                    <div>
                                        <strong>{`6) Performance Characteristics:`}</strong>
                                    </div>
                                    <div />
                                    <div style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                        <div>Test Sensitivity: 91.4%</div>
                                        <div>Test Specificity: 99.8%</div>
                                        <div>Limit of Detection: 2.5 x 10<sup>1.8</sup> TCID50/mL</div>
                                    </div>
                                    <div />
                                    <div />
                                    <div>
                                        <strong>Patient Instructions:</strong>
                                    </div>
                                    <div />
                                    <div style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                        <div>Kindly consult referring Physician/ Authorized Govt. hospital for appropriate follow-up.</div>
                                        <div style={{lineHeight:'1.2'}}>Details of all the positive patients will be communicated to ZNPHI whom you are requested to cooperate with and support.</div>
                                        <div style={{lineHeight:'1.2'}}>“Detected” status needs to be notified to the appropriate authorities as per the existing rules/regulations,while we shall also be doing the same.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 97 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06254in' }}>
                                <div style={{ width: '7.00061in', color: '#000000' }}>
                                    <div>
                                        <strong>References:</strong>
                                    </div>
                                    <div>1. MOH Circular for new additional testing for COVID-19 dated 23.06.2020 pg1-6.</div>
                                    <div style={{lineHeight:'1.2'}}>2. Tao Ai et al. Correlation of Chest CT and RT-PCR Testing in Coronavirus Disease 2019 (COVID-19) in China: A Report of 1014 Cases</div>
                                 
                                    <div style={{lineHeight:'1.2'}}>3. Yang et al. Evaluating the accuracy of different respiratory specimens in the laboratory diagnosis and monitoring the viral shedding of 2019-nCoV infections.</div>
                                    
                                    <div />
                                    <div>
                                        <strong>Abbreviations</strong>
                                    </div>
                                    <div>MOH: Ministry of Health.</div>
                                    <div>ZNPHI: Zambia National Public Health Institute.</div>
                                </div>
                            </div>
                        </div>
                    </Tr>

                </React.Fragment>
            )}

            {/* rectangle 1 */}
            {/* changed */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "S0558_Guw") &&
                <React.Fragment key={index}>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: '7.06438in' }}>
                                {/* <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <tbody> */}
                                <div style={{ width: "7.02742in", color: "#000000" }}>
                                    <table>
                                        <tr>
                                            <td style={{ fontWeight: 'bold', padding: '0' }}>
                                                ICMR registration no. {item.Icrnumber}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style={{ padding: '0' }}>
                                                <p style={{ fontWeight: 'bold', margin: '0' }}>Interpretation guidelines</p>
                                                <p style={{ fontWeight: 'bold', margin: '0' }}>A. For result as “DETECTED”:</p>
                                                <p style={{ margin: '0', lineHeight: '1.2',paddingLeft:'5px' }}>1) Detected result indicates presence of SARS-CoV-2.</p>
                                                <p style={{ margin: '0', lineHeight: '1.2',paddingLeft:'5px' }}>2) Each “Detected” result has been verified using confirmatory test.</p>
                                                <p style={{ margin: '0', lineHeight: '1.2',paddingLeft:'5px' }}>3) False positive is rare globally.</p>
                                                <p style={{ margin: '0', lineHeight: '1.2',paddingLeft:'5px' }}>
                                                    4) A repeat test of freshly collected specimen may give different result due to the following:
                                                </p>
                                                <p style={{ paddingLeft: '15px', lineHeight: '1.2' }}>
                                                    a. From appearance of symptoms, Viral load reduces day by day and one may clear virus as early as 4.3
                                                    days. As viral load reduces during recovery/resolution, the result of repeat testing, even within hours or
                                                    day/s, can yield different results.
                                                </p>
                                                <p style={{ paddingLeft: '15px', lineHeight: '1.2' }}>b. The new sample may have low viral load due to varied shedding of the virus.</p>
                                                <p style={{ paddingLeft: '15px', lineHeight: '1.2' }}>c. Inherent variability due to improper sample collection and inadequate storage while due care is taken at Metropolis.</p>
                                                <p style={{ margin: '0', lineHeight: '1.2' }}>5) 80% of patients with “Detected” result may be asymptomatic.</p>
                                                <p style={{ margin: '0', lineHeight: '1.2' }}>6) A detected result does not distinguish between a viable/replicating organism and a non-viable organism.</p>
                                            </td>
                                        </tr>
                                    </table>
                                </div>
                                {/* </tbody>
                        </table> */}
                            </div>
                        </div>
                    </Tr>

                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06438in' }}>
                                <div style={{ width: "7.00061in", color: "#000000" }}>
                                    <div style={{ fontWeight: 'bold' }}>
                                        B. For result as “NOT DETECTED”:
                                    </div>
                                    <div style={{lineHeight:'1.2'}} >
                                        1) “Not Detected” result indicates absence of SARS-CoV-2 in the given specimen. However, it does not
                                        rule out the infection completely and should not be used as the sole basis for making decisions related to treatment and other patient management decisions.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06438in' }}>
                                <div style={{ width: "7.00061in", color: "#000000" }}>
                                    <div>
                                        2) “Not detected” result may be seen due to:
                                        <ul style={{ marginLeft: '15px', paddingLeft: '10px', marginBottom: '0', lineHeight: '1.2' }}>
                                            <li>RT PCR done on Nasopharyngeal swab having 44% false negativity.</li>
                                            <li>Test done too early or too late where the virus load is below detection limit.</li>
                                            <li>Improperly collected and stored specimen.</li>
                                            <li>Viral mutations.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06438in' }}>
                                <div style={{ width: "7.00061in", color: "#000000" }}>
                                    <div>
                                        3) If a subsequent test is tested positive (detected), it may indicate an infection acquired subsequently or an increase in viral load to detectable level after the first test.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>

                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06438in' }}>
                                <div style={{ width: "7.00061in", color: '#000000' }}>
                                    <div style={{ fontWeight: 'bold', color: '#000000' }}>
                                        Disclaimers:
                                    </div>
                                    <div style={{ lineHeight: '1.2' }}>
                                        1. RNA viruses like SARS-CoV-2 (COVID 19) have a lot of genetic variability and it’s possible that certain virus detection kits cannot detect some strains of the viruses. Although efforts were made by manufacturers of the diagnostic kits to design the test assays that target the parts of the viral genome which are shared by all the different circulating viral strains, there still might be some mismatch between the primers and the probes used in the test and the target regions within the viruses.
                                    </div>
                                    <div style={{ lineHeight: '1.2' }}>
                                        2. Sensitivity of this test result depends upon the quality of the sample submitted for testing, stage of infection, type of the specimen collected for testing, medical history and clinical presentation.
                                    </div>
                                    <div style={{ lineHeight: '1.2' }}>
                                        3. All approved kits being used also may have different positive and negative predictive values leading to mismatch of results.
                                    </div>
                                    <div style={{ lineHeight: '1.2' }}>
                                        4. A careful consideration of epidemiological factors, stage of infection, clinical history, examination, other relevant investigation findings, and treatment history should be done when interpreting test results.
                                    </div>
                                    <div style={{ lineHeight: '1.2' }}>
                                        5. Current knowledge about novel coronaviruses is evolving and more studies may be required for further evaluation and review of facts indicated in this report.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06438in' }}>
                                <div style={{ width: "7.00061in", color: '#000000' }}>
                                    <div style={{ fontWeight: 'bold', color: '#000000' }}>
                                        Patient Instructions:
                                    </div>
                                    <ul style={{ marginBottom: '0', lineHeight: '1.2' }}>
                                        <li>Kindly consult the referring physician/authorized Govt. hospital for appropriate follow-up.</li>
                                        <li>Details of all the positive patients will be communicated to the Epidemiology Cell, whom you are requested to support.</li>
                                        <li>“Detected” status needs to be notified to the appropriate authorities as per the existing rules/regulations, while we shall also be doing the same.</li>
                                    </ul>
                                    <div style={{ fontWeight: 'bold', color: '#000000' }}>
                                        Clinical Background:
                                    </div>
                                    <div style={{ lineHeight: '1.2' }}>
                                        COVID-19 is a new disease, caused by a novel (or new) coronavirus SARS-CoV-2. Reported illnesses have ranged from mild symptoms to severe illness and death for confirmed COVID-19 cases. Symptoms like Fever, Cough, and Shortness of breath may appear 2-14 days after exposure. The virus is thought to spread mainly from person-to-person, between people who are in close contact and through respiratory droplets. It can also spread from contact with infected surfaces or objects.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>

                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06438in' }}>
                                <div style={{ width: "7.00061in", color: "#000000" }}>
                                    <div style={{ fontWeight: 'bold' }}>
                                        References:
                                    </div>
                                    <div style={{ lineHeight: '1.2' }}>
                                        1. Veronica L. Fowler et al. A highly effective reverse transcription loop mediated isothermal amplification (RT LAMP) assay for rapid detection of SARS-CoV-2 infection: Journal of infection. Volume 82, Issue 1, January 2021, Pages 117-125.
                                    </div>
                                    <div style={{ fontWeight: 'bold' }}>
                                        Abbreviations:
                                    </div>
                                    <div>
                                        ICMR: Indian Council of Medical Research
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tr>
                </React.Fragment>
            )}

            {/* rectangle 5 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "S0558_RV") &&
                <React.Fragment key={index}>
                    {/* textbox 118 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '5px' }}>
                            <div style={{ width: '7.06438in' }}>
                                <div style={{ width: "7.00061in", color: '#000000' }}>
                                    <p >
                                        Instrument used for RTPCR: <strong>Applied Biosystems QuantStudio 5 Dx / Rotor-gene Q -QIAGEN</strong>
                                        <br />
                                        Kit used: <strong>CoviPath COVID-19 RT-PCR Kit</strong>
                                        <br />
                                        Kit sensitivity: <strong>100% (even at viral loads above 100,000 IU/ml)</strong>
                                        <br />
                                        Kit specificity: <strong>100% (even at viral loads above 100,000 IU/ml)</strong>
                                        <br />
                                        Limit of detection: <strong>&lt; 500 RNA copies/reaction</strong>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* tablix 10 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06438in' }}>
                                <div style={{ width: "7.02742in", color: '#000000' }}>
                                    <p ><strong>ICMR guidelines do not recommend sole dependence on Ct Value for patient management.</strong></p>
                                    <p><strong>ICMR Registration no: </strong><strong>={item.Icrnumber}</strong></p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06438in' }}>
                                <div style={{ width: "7.02742in", color: '#000000' }}>
                                    <p><strong>Interpretation guidelines:</strong></p>
                                    <p><strong>A. For result as “DETECTED”:</strong></p>
                                    <p style={{ lineHeight: '1.2' }}>{`1) Detected result indicates presence of SARS-CoV-2.`}</p>
                                    <p style={{ lineHeight: '1.2' }}>{`2) A repeat test of freshly collected specimen may give different result due to decrease in viral load/varied viral shedding/variability in sample collection.`}</p>
                                    <p style={{ lineHeight: '1.2' }}>{`3) Patients with “Detected” result may be asymptomatic.`}</p>
                                    <p style={{ lineHeight: '1.2' }}>{`4) A detected result does not distinguish between a viable/replicating organism and a non-viable organism.`}</p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 117 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06438in' }}>
                                <div style={{ width: "7.00061in", color: '#000000' }}>
                                    <p><strong>B. For result as “DETECTED”:</strong></p>
                                    <p style={{ lineHeight: '1.2' }}>
                                        {` 1) “Not Detected” result indicates absence of SARS-CoV-2 in the given specimen. However, it does not
                                rule out the infection completely.`}
                                    </p>

                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06438in' }}>
                                <div style={{ width: "7.00061in", color: '#000000' }}>
                                    <p style={{ lineHeight: '1.2' }}>
                                        {` 2) “Not detected” result may be seen due to: - Test done too early or too late where the virus load is below detection limit and due to viral mutations.`}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: '7.06438in' }}>
                                <div style={{ width: "7.00061in", color: '#000000' }}>
                                    <p style={{ lineHeight: '1.2' }}>
                                        {` 3) If a subsequent test is tested positive (detected), it may indicate an infection acquired subsequently or
                                increase in viral load to detectable level after the first test.`}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>

                </React.Fragment>
            )}

            {/* rectangle 9 */}
            {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "S0563") &&
                <React.Fragment key={index}>

                    {/* textbox 114 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px', paddingTop: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in", color: '#000000' }}>
                                    <p>
                                        <strong>Metropolis lab ICMR registration no.</strong>
                                        <strong>{item.Icrnumber}</strong>
                                    </p>
                                    <p>
                                        <strong></strong>
                                    </p>
                                    <p>
                                        <strong>Interpretation guidelines</strong><br />
                                        <strong>A. For result as &quot;DETECTED&quot;:</strong>
                                    </p>
                                    <p style={{ lineHeight: '1.2' }}>{`1) Detected result indicates presence of SARS-CoV-2.`}</p>
                                    <p style={{ lineHeight: '1.2' }}>{`2) Each Detected result has been verified using confirmatory test.`}</p>
                                    <p style={{ lineHeight: '1.2' }}>{`3) False positive is rare globally.`}</p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 144 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in", color: '#000000' }}>
                                    <p style={{ lineHeight: '1.2' }}>{`4) A repeat test of freshly collected specimen may give different results due to the following –`}</p>
                                    <ul style={{ lineHeight: '1.2', marginBottom: '0', listStyle:'lower-alpha' }}>
                                        <li> From appearance of symptoms, viral load reduces day by day and one may clear the virus as early as 4.3 days<sup>1</sup>. As viral load reduces during recovery/resolution, the result of repeat testing, even within hours or days, can yield different results.</li>
                                        <li> The new sample may have low viral load due to varied shedding of the virus.</li>
                                        <li> Inherent variability due to improper sample collection and inadequate storage while due care is taken at Metropolis.</li>
                                    </ul>
                                    <p style={{ lineHeight: '1.2' }}>{`5) 80% of patients with “Detected” result may be asymptomatic.`}</p>
                                    <p style={{ lineHeight: '1.2' }}>{`6) A detected result does not distinguish between a viable/replicating organism and a non-viable organism.`}</p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 146 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.02979in", color: '#000000' }}>
                                    <p><strong>B. For result as “NOT DETECTED”:</strong></p>
                                    <p style={{ lineHeight: '1.2' }}>
                                        {` 1)  “Not Detected” result indicates absence of SARS-CoV-2 in the given specimen. However, it does not rule out the infection completely and should not be used as the sole basis for making decisions related to treatment and other patient management decisions.`}
                                    </p>

                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.02979in", color: '#000000' }}>
                                    <p style={{ lineHeight: '1.2' }}>
                                        {` 2) “Not detected” result may be seen due to:`}
                                    </p>
                                    <ul style={{ lineHeight: '1.2', marginBottom: '0',listStyle:'lower-alpha' }}>
                                        <li>a. RT PCR done on Nasopharyngeal swab having 44% false negativity.</li>
                                        <li>b. Test done too early or too late where the virus load is below detection limit.</li>
                                        <li>c. Improperly collected and stored specimen.</li>
                                        <li>d. Viral mutations.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.02979in", color: '#000000' }}>
                                    <p style={{ lineHeight: '1.2' }}>
                                        {`3) If a subsequent test is tested positive (detected), it may indicate an infection acquired subsequently or an increase in viral load to detectable level after the first test.`}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 119 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in", color: '#000000' }}>
                                    <p><strong>Disclaimers:</strong></p>
                                    <p style={{ lineHeight: '1.2' }}>1. RNA viruses like SARS-CoV-2 (COVID-19) have a lot of genetic variability, and it’s possible that certain virus detection kits cannot detect some strains of the viruses. Although efforts were made by manufacturers of the diagnostic kits to design the test assays that target the parts of the viral genome which are shared by all the different circulating viral strains, there still might be some mismatch between the primers and the probes used in the test and the target regions within the viruses.</p>
                                    <p style={{ lineHeight: '1.2' }}>2. Sensitivity of this test result depends upon the quality of the sample submitted for testing, stage of infection, type of specimen collected for testing, medical history, and clinical presentation.</p>
                                    <p style={{ lineHeight: '1.2' }}>3. All approved kits being used may have different positive and negative predictive values, leading to a mismatch of results.</p>
                                    <p style={{ lineHeight: '1.2' }}>4. A careful consideration of a combination of epidemiological factors, stage of infection, clinical history, examination, other relevant investigation findings, and treatment history should be done when interpreting test results.</p>
                                    <p style={{ lineHeight: '1.2' }}>5. Current knowledge about novel coronaviruses is evolving, and more studies may be required for further evaluation and review of facts indicated in this report.</p>

                                </div>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in", color: '#000000' }}>
                                    <p><strong>Patient Instructions:</strong></p>
                                    <ul style={{ lineHeight: '1.2', marginBottom: '0' }}>
                                        <li>Kindly consult referring Physician/ Authorized Govt. hospital for appropriate follow-up.</li>
                                        <li>Details of all positive patients will be communicated to the Epidemiology Cell, whom you are requested to support.</li>
                                        <li>“Detected” status needs to be notified to the appropriate authorities as per the existing rules/regulations, while we shall also be doing the same.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 141 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in", color: '#000000' }}>
                                    <p style={{ lineHeight: '1.2' }}>
                                        <strong>Clinical Background:</strong>
                                        COVID-19 is a new disease, caused by a novel (or new) coronavirus SARS-CoV-2. Reported illnesses have ranged from mild symptoms to severe illness and death for confirmed COVID-19 cases. Symptoms like Fever, Cough, and Shortness of breath may appear 2-14 days after exposure. The virus is thought to spread mainly from person-to-person, between people who are in close contact and through respiratory droplets. It can also spread from contact with infected surfaces or objects.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>
                    {/* textbox 145 */}
                    <Tr colSpan={4}>
                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ width: "7.04048in" }}>
                                <div style={{ width: "7.00061in", color: '#000000' }}>
                                    <p style={{ lineHeight: '1.2' }}>
                                        <strong>References:</strong>
                                        <br />
                                        1. Tao Ai et al. Correlation of Chest CT and RT-PCR Testing in Coronavirus Disease 2019 (COVID-19) in China: A Report of 1014 Cases
                                        <br />
                                        2. Yang et al. Evaluating the accuracy of different respiratory specimens in the laboratory diagnosis and monitoring the viral shedding of 2019-nCoV infections.
                                    </p>
                                    <p style={{ lineHeight: '1.2' }}>
                                        <strong>Abbreviations:</strong>
                                        <br />
                                        ICMR: Indian Council of Medical Research
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Tr>

                </React.Fragment>
            )}
            {/* tablix 6 */}
            {/* {accessionDataItem?.mlecularBiologyValuesCodeName && accessionDataItem?.mlecularBiologyValuesCodeName.length > 0 && accessionDataItem?.mlecularBiologyValuesCodeName.map((item, index) => {
                !(item.CodeName === "H0797" && item.InterPretation !== "SINTER") &&
                    <React.Fragment key={index}>
                        <Tr colSpan={4}>
                            <div style={{ paddingLeft: '10px', paddingTop: "10px" }}>
                                <div style={{ width: '7.20938in' }}>
                                    <table>
                                        <tr>
                                            <td colSpan="3" style={{
                                                // border: '1px solid LightGrey',
                                                padding: '0',
                                                fontWeight: 'bold',
                                                // textAlign: 'center'
                                            }}>
                                                Result Interpretation:
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                fontWeight: 'bold',
                                                textAlign: 'center',
                                                width: '1.83202in',
                                                height: "0.03125in"
                                            }}>
                                                Result (copies/ml)
                                            </td>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                fontWeight: 'bold',
                                                textAlign: 'center',
                                                width: '1.4975in',
                                                height: "0.03125in"
                                            }}>
                                                Log Value
                                            </td>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                fontWeight: 'bold',
                                                textAlign: 'center',
                                                width: '3.67986in',
                                                height: "0.03125in"
                                            }}>
                                                Comments
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                textAlign: 'left',
                                                height: "0.03125in"
                                            }}>
                                                Target Not Detected
                                            </td>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                textAlign: 'center',
                                                height: "0.03125in"
                                            }}>
                                                Not Applicable
                                            </td>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                textAlign: 'left',
                                                height: "0.03125in"
                                            }}>
                                                Refer Note 1,2,3.
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                textAlign: 'left',
                                                height: "0.03125in"
                                            }}>
                                                Below 20 copies/ml
                                            </td>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                textAlign: 'center',
                                                height: "0.03125in"
                                            }}>
                                                Below 1.30
                                            </td>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                textAlign: 'left',
                                                height: "0.03125in"
                                            }}>
                                                HIV-1 RNA Detected, less than 20 HIV RNA copies/ml.
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                textAlign: 'left',
                                                height: "0.03125in"
                                            }}>
                                                Above 20 - 10000000
                                            </td>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                textAlign: 'center',
                                                height: "0.03125in"
                                            }}>
                                                Above 1.30 - 7.00
                                            </td>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                textAlign: 'left',
                                                height: "0.03125in"
                                            }}>
                                                HIV-1 RNA Detected within the linear range of the assay
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                textAlign: 'left',
                                                height: "0.03125in"
                                            }}>
                                                Above 10000000
                                            </td>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                textAlign: 'center',
                                                height: "0.03125in"
                                            }}>
                                                Above 7.00
                                            </td>
                                            <td style={{
                                                border: '1px solid ',
                                                padding: '2pt',
                                                textAlign: 'left',
                                                height: "0.03125in"
                                            }}>
                                                HIV-1 RNA Detected above the linear range of the assay
                                            </td>
                                        </tr>
                                    </table>
                                </div>
                            </div>
                        </Tr>
                    </React.Fragment>
            })} */}

        </Page>
        )}
        </>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes,templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),//dataset2
            getBarcode(pVisitId, orgId)//pGetReportBarcodeDetails
        ]);
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        //datset 6
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        let accessionData = []
        if (accession().length > 0) {
            const accessionValues = accession().split(",");
            for (let i = 0; i < accessionValues.length; i++) {
            let [groupNameFish, randDReportValues, methodNameAndSample, molecularBiologyValuesInoderableDataset3, mlecularBiologyValuesCodeName, resulttrends_covidtDataset1, ...imageSourceResponses] = await Promise.all([getCommonGroupNameForFish(pVisitId, orgId, 68, accessionValues[i]), getMolecularBiologyRandDReportValues(pVisitId, orgId, templateId, accessionValues[i]), getMethodNameAndSample(pVisitId, orgId, templateId, accessionValues[i]), getMolecularBiologyValuesInoderableDataset3(pVisitId, orgId, templateId, accessionValues[i]), getMolecularBiologyValuesCodeName(pVisitId, orgId, templateId, accessionValues[i]), getresulttrends_covidtDataset1(pVisitId, orgId), ...imageSourcePromises]);
            let accessionNumbers = accession();
            //pGetNablDetails
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            // const interpretation = randDReportValues.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.Groupid, "GRP")])).flat();
            const uniqueGroupIds = new Set();
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            //dataset 7, pending Investigation, pGetTemplateForOrgs
            const [draftStatus, orgs, pendingList,] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 68), getPendingListPendingItems(pVisitId, orgId),]);
            // .map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let image = handleImage(stationary, orgs)
            let grouped = randDReportValues.reduce((acc, item) => {
                const key = `${item.Groupid}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            randDReportValues = Object.values(grouped).flat().sort((a) => {
                if (a.Groupid) {
                    return a.Groupid;
                }
            })
            accessionData.push({ reportTemplate, pVisitId, orgId, patientDetails, barcode, groupNameFish, randDReportValues, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", methodNameAndSample, molecularBiologyValuesInoderableDataset3, mlecularBiologyValuesCodeName, resulttrends_covidtDataset1, stationary: stationary != undefined ? stationary : false })

            }
            return {
                props: {accessionData}
            }
        } else {
            return {
                props: { accessionData:[]}
            }
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { accessionData: [] }
        }
    }
}
