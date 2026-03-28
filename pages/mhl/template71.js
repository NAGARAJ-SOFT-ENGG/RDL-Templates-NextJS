import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import { PageWithoutTable } from "@/components/mhl/pageWithoutTable"
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column"
import Tr from "@/components/mhl/table-row"
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getMethodNameAndSample } from "@/services/p2694"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getDataset3, getMolecularBiologyRandDReportValues, getMolecularBiologyValuesCodeName } from "@/services/sub-molbiotest2"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"
// template No   : 71
// template name : molbiotest2

export default function Template71(
    { pVisitId, orgId, requiredData, patientDetails, barcode, groupNameFish, randDReportValues, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, probeResultSNew, methodNameAndSample, molecularBiologyValuesInoderableDataset3, mlecularBiologyValuesCodeName, stationary }
) {

    // const tdStyle = (solidBorders = false) => ({
    //     border: solidBorders ? '1.5pt solid' : 'none',
    //     padding: '2pt',
    //     fontWeight: 'bold',
    //     textAlign: 'center',
    // });

    // const emptyTdStyle = {
    //     border: 'none',
    //     padding: '2pt',
    // };
    return (
        <Page templateId={71} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
            {/* <Tr colSpan={4}>
            <div style={{display:'flex', justifyContent:'center'}}>
            <div style={{ width:'7.17013in' }}> */}
            {groupNameFish && groupNameFish.length > 0 && groupNameFish.map((item, index) =>
        <Tr colSpan={4}>
        <div style={{ display: 'flex', width: '6.92133in', height: '0.23941in', position: '', zIndex: 26, borderStyle: 'none', paddingLeft: '', marginBottom: '5px', verticalAlign: 'middle' }}>


            <div style={{ width: '0.24447in', borderStyle: 'none' }}>
                <Nabl item={item} />
            </div>


            <div style={{ padding: '2pt', border: 'none', width: '6.67686in', textAlign: '' }}>

                <div style={{paddingLeft:'15px', fontSize: '11pt', fontWeight: 'bold', textAlign: '', verticalAlign: 'middle' }} className="fw-bold top-header" dangerouslySetInnerHTML={{ __html: `${item.NAME}` }} />


            </div>
        </div>

    </Tr>
            )}
            {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                !(item?.MethodName === "") &&
                <>
                    <tr key={index} >
                        <td colSpan={4}>
                            <div style={{ display: 'flex' }}>
                                <div
                                    style={{
                                        width: '6.64096in', // Total width
                                        padding: '2pt',
                                        fontWeight: 'bold',
                                        border: 'none',
                                    }}
                                >
                                    {/* Empty for now */}
                                </div>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td colSpan={4}>
                            <div style={{ display: 'flex', justifyContent: 'center' }}>
                                <div style={{ width: '7.17013in', display: 'flex' }}>
                                    {/* Test Principle */}
                                    <div
                                        style={{
                                            // position: 'absolute',
                                            // top: '0.36853in',
                                            // left: '0.05064in',
                                            width: '2.78307in',
                                            // height: '0.01042in',
                                            zIndex: 5,
                                            padding: '2pt',
                                            border: 'none',
                                            fontWeight: 'bold',
                                        }}
                                    >
                                        <span>Test Principle</span>
                                    </div>
                                    {/* </td>
                        <td> */}
                                    <div
                                        style={{
                                            // position: 'absolute',
                                            // top: '0.36853in',
                                            // left: '2.83704in',
                                            width: '0.24039in',
                                            // height: '0.01042in',
                                            zIndex: 6,
                                            padding: '2pt',
                                            textAlign: 'left',
                                            fontFamily: 'Trebuchet MS',
                                            fontSize: '9pt',
                                            fontWeight: 'bold',
                                        }}
                                    >
                                        <span>: </span>
                                    </div>
                                    {/* </td>
                        <td > */}
                                    {/* <div className="d-flex gap-1">
                            <div> :</div>
                            <div>{item?.MethodName}</div>
                        </div> */}
                                    <div
                                        style={{
                                            // position: 'absolute',
                                            // top: '0.36807in',
                                            // left: '3.07015in',
                                            width: '4.02917in',
                                            // height: '0.03564in',
                                            zIndex: 4,
                                            padding: '2pt',
                                            border: 'none',
                                            textAlign: 'left',
                                            lineHeight: '1.2'
                                        }}
                                    >
                                        <span>{item?.MethodName}</span>
                                    </div>
                                </div>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td colSpan={4}>
                            <div style={{ display: 'flex' }}>
                                <div
                                    style={{
                                        width: '6.64096in', // Total width
                                        padding: '2pt',
                                        fontWeight: 'bold',
                                        border: 'none',
                                    }}
                                >
                                    {/* Empty for now */}
                                </div>
                            </div>
                        </td>
                    </tr>
                </>
            )}
            {molecularBiologyValuesInoderableDataset3 && molecularBiologyValuesInoderableDataset3.length > 0 && molecularBiologyValuesInoderableDataset3.map((item, index) =>

                <tr key={index} >
                    <td colSpan={4}>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{ width: '7.17013in', display: 'flex' }}>
                                <div
                                    style={{
                                        // position: 'absolute',
                                        // top: '0.47374in',
                                        // left: '0.05538in',
                                        width: '6.64096in',
                                        // height: '0.131in',
                                        zIndex: 9,
                                        border: 'none',
                                    }}
                                >
                                    {/* First Row */}
                                    <div style={{ display: 'flex' }}>
                                        <div
                                            style={{
                                                width: '2.78307in',
                                                padding: '2pt',
                                                fontWeight: 'bold',
                                                border: 'none',
                                            }}
                                        >
                                            {item?.Name}
                                        </div>
                                        <div
                                            style={{
                                                width: '0.24039in',
                                                padding: '2pt',
                                                fontWeight: 'bold',
                                                border: 'none',
                                            }}
                                        >
                                            :
                                        </div>
                                        <div
                                            style={{
                                                // width: '2.20979in',
                                                padding: '2pt',
                                                border: 'none',
                                                display: 'flex',
                                                flexDirection: 'row',
                                            }}
                                        >
                                            <div>{item?.Value}</div>
                                        </div>
                                        {/* <div style={{ width: '1.40771in' }} /> */}
                                    </div>

                                    {/* Second Row */}
                                    <div style={{ display: 'flex' }}>
                                        <div
                                            style={{
                                                width: '6.64096in', // Total width
                                                padding: '2pt',
                                                fontWeight: 'bold',
                                                border: 'none',
                                            }}
                                        >
                                            {/* Empty for now */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </td>
                </tr>
            )}
            {randDReportValues && randDReportValues.length > 0 &&
                <tr>
                    <td colSpan={4}>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{ width: '7.17013in', display: 'flex' }}>
                                {/* Result : */}
                                <div
                                    style={{
                                        // position: "absolute",
                                        // top: "0.65509in",
                                        // left: "0.06013in",
                                        // height: "0.06573in",
                                        width: "0.56719in",
                                        zIndex: 7,
                                        paddingLeft: "2pt",
                                        paddingRight: "2pt",
                                        paddingTop: "2pt",
                                        paddingBottom: "2pt",
                                        borderStyle: "none",
                                    }}
                                >
                                    <p style={{ margin: 0 }}>
                                        <strong>Result</strong>
                                    </p>
                                </div>
                                <div
                                    style={{
                                        // position: "absolute",
                                        // top: "0.64641in",
                                        // left: "0.65926in",
                                        // height: "0.07979in",
                                        width: "0.10115in",
                                        zIndex: 8,
                                        paddingLeft: "2pt",
                                        paddingRight: "2pt",
                                        paddingTop: "2pt",
                                        paddingBottom: "2pt",
                                        borderStyle: "none",
                                        textAlign: "left",
                                    }}
                                >
                                    <p style={{ margin: 0, fontFamily: "Trebuchet MS", fontSize: "9pt", fontWeight: "bold" }}>
                                        :
                                    </p>
                                </div>
                            </div>
                        </div>

                    </td>
                </tr>}
            {randDReportValues && randDReportValues.length > 0 && <Tr colSpan={4}>
                <div style={{ padding: '2pt' }}>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <div style={{ width: '7.17013in', display: 'flex', justifyContent: 'center' }}>
                            <table>
                                <thead>
                                    <tr>
                                        <th></th>
                                        <th></th>
                                        <th></th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {randDReportValues && randDReportValues.length > 0 && randDReportValues.map((item, index) =>
                                        <React.Fragment key={index}>
                                            {(item.UOMCode === "") &&
                                                <tr style={{}}>
                                                    <td style={{ width: "2.81643in", fontWeight: "bold", verticalAlign: "middle", border: "solid 1.5pt" }}>
                                                        {item.Name}
                                                    </td>
                                                    <td colSpan={2} style={{ width: "4.2329in", fontWeight: "bold", textAlign: "center", verticalAlign: "middle", border: "solid 1.5pt" }}>
                                                        {item.Value}
                                                    </td>
                                                </tr>
                                            }
                                            {!(item.MedicalRemarks == "" || item.MedicalRemarks == null || item.MedicalRemarks == undefined) &&
                                                <tr style={{}}>
                                                    <td colSpan={3} style={{ paddingTop: "2pt", paddingBottom: "2pt", paddingLeft: "2pt" }}>
                                                        <span dangerouslySetInnerHTML={{ __html: `Comments: ${item.MedicalRemarks}` }} />
                                                    </td>
                                                </tr>
                                            }
                                            {!(item.UOMCode === "") &&
                                                <tr style={{}}>
                                                    <td style={{ width: "2.81643in", fontWeight: "bold", verticalAlign: "middle", border: "solid 1.5pt" }}>
                                                        {item.Name}
                                                    </td>
                                                    <td colSpan={2} style={{ width: "4.2329in", fontWeight: "bold", textAlign: "center", verticalAlign: "middle", border: "solid 1.5pt" }}>
                                                        {item.Value + " " + item.UOMCode}
                                                    </td>
                                                </tr>
                                            }
                                        </React.Fragment>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </Tr>}

            {mlecularBiologyValuesCodeName && mlecularBiologyValuesCodeName.length > 0 && mlecularBiologyValuesCodeName.map((item, index) =>
                item.CodeName === "G0018" &&
                <Tr key={index} colSpan={4}>
                    <div style={{ padding: '2pt' }}>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{ width: '7.17013in' }}>
                                <tr >
                                    <td style={{ width: '2.35946in', padding: '2pt', border: '1px solid LightGrey' }}>
                                        <p style={{ fontWeight: 'bold' }}>Triple Repeats</p>
                                    </td>
                                    <td style={{ width: '2.35946in', padding: '2pt', border: '1px solid LightGrey' }}>
                                        <p style={{ fontWeight: 'bold' }}>Not associated with Androgen Alopecia</p>
                                    </td>
                                    <td style={{ width: '2.35946in', padding: '2pt', border: '1px solid LightGrey' }}>
                                        <p style={{ fontWeight: 'bold' }}>Associated with Androgen Alopecia</p>
                                    </td>
                                </tr>
                                <tr >
                                    <td style={{ width: '2.35946in', padding: '2pt', border: '1px solid LightGrey' }}>
                                        <p>CAG triple repeats</p>
                                        <p>GGC triple repeats</p>
                                    </td>
                                    <td style={{ width: '2.35946in', padding: '2pt', textAlign: 'center', border: '1px solid LightGrey' }}>
                                        <p>&gt;22</p>
                                        <p>&gt;17</p>
                                    </td>
                                    <td style={{ width: '2.35946in', padding: '2pt', textAlign: 'center', border: '1px solid LightGrey' }}>
                                        <p>&lt;21</p>
                                        <p>&lt;16</p>
                                    </td>
                                </tr>
                            </div>
                        </div>
                    </div>
                </Tr>
            )}
            {mlecularBiologyValuesCodeName && mlecularBiologyValuesCodeName.length > 0 && mlecularBiologyValuesCodeName.map((item, index) =>
                item.CodeName === "G0018" &&
                <React.Fragment key={index}>
                    <Tr colSpan={4}>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{ width: '7.17013in' }}>
                                <ul>
                                    <li>A positive test result is at least 70% likely to experience hair loss.</li>
                                    <li>A negative test result would rule out this particular causative factor for hair loss.</li>
                                    <li>In normal individuals, the CAG repeats can range from 6 to 39 and GGC repeats range from 4 to 24.</li>
                                    <li>Up to 22 repeats (CAG) and 17 repeats (GGC), one is considered to belong to the short repeat group, while &gt;22 repeats (CAG) and &gt;17 repeats (GGC) belong to the long repeat group.</li>
                                    <li>Individuals with short repeats are the most sensitive to the androgenic actions of testosterone leading to hair loss,whereas people having the longest repeats are less sensitive to the androgenic actions of testosterone leading to hair loss.</li>
                                </ul>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{ width: '7.17013in' }}>
                                <p><strong>Test Indications:</strong></p>
                                <p>
                                    This test is most appropriate for men & women 18 years of age or older who are concerned about hair loss or for asymptomatic men & women who have family history of hair loss, as familial inheritance is difficult to predict by observation alone.                </p>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{ width: '7.17013in' }}>
                                <div className="col fw-bold">Clinical Significance & Utility:</div>
                                <ul>
                                    <li>Androgenic alopecia or Male pattern baldness (MPB) is the most common heritable loss of scalp hair.</li>
                                    <li>Current diagnosis of hair loss depends only on visual observation of hair thinning. When hair thinning is visible one has probably lost about 50% of the hair on the scalp. This test helps the doctor to assess the risk for hair loss & can provide one with an early medical intervention prior to visible signs of hair loss.</li>
                                    <li>The probable genetic cause for the hair loss has been found to be high levels of the potent androgen dihydrotestosterone & increased expression of the androgen receptor (AR) gene (Chromosome Xq11-q12). The polymorphic exon 1 CAG (polyglutamine) & GGC(polyglycine) triplet repeat variants in the AR gene have been shown to be associated functionally with MPB.</li>
                                </ul>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{ width: '7.17013in' }}>
                                <p><strong>Disclaimer:</strong></p>
                                <p>
                                    There could be other genes or factors which could also contribute to Alopecia or MPB.
                                </p>
                            </div>
                        </div>
                    </Tr>
                    <Tr colSpan={4}>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{ width: '7.17013in' }}>
                                <p><strong>Reference:</strong></p>
                                <p>
                                    1. Nakao et al.,1993. J Clin Endocrinol Metab 77:103-107.
                                </p>
                                <p>
                                    2. Ellis et al., 2001.J Invest Dermatol 116:452-455.
                                </p>
                            </div>
                        </div>
                    </Tr>
                </React.Fragment>
            )}
            {mlecularBiologyValuesCodeName && mlecularBiologyValuesCodeName.length > 0 && mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "A0080" || item.CodeName === "A0081" || item.CodeName === "A0082" || item.CodeName === "A0083" || item.CodeName === "A0084" || item.CodeName === "A0085" || item.CodeName === "A0086") &&
                <Tr key={index} colSpan={4}>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <div style={{ width: '7.17013in' }}>
                            <div
                                style={{
                                    // position: "absolute",
                                    // top: "1.17619in",
                                    // left: "0.08715in",
                                    // height: "0.01042in",
                                    width: "6.97797in",
                                    paddingLeft: "2pt",
                                    paddingRight: "2pt",
                                    paddingTop: "2pt",
                                    paddingBottom: "2pt",
                                    borderStyle: "none",
                                }}
                            >
                                <p style={{ marginTop: '1em', fontWeight: "bold" }}>Interpretation :</p>
                                {/* <p style={{ margin: 0, fontWeight: "bold" }}></p> */}
                                <ul style={{ margin: 0, listStyleType: "disc" }}>
                                    <li style={{ margin: 0, padding: '0.7em', lineHeight: 1.2 }}>
                                        A Positive result indicates presence of active mycobacterium tuberculosis
                                        complex/mycobacteria other than m.tb complex (MOTT).
                                    </li>
                                    {/* <li style={{ margin: 0 }}></li> */}
                                </ul>
                                <p style={{ marginTop: '4px', fontWeight: "bold" }}>Remark:</p>
                                <ul style={{ margin: 0, listStyleType: "disc" }}>
                                    <li style={{ margin: 0, padding: '0.7em', lineHeight: 1.2 }}>
                                        For accurate diagnosis site specific specimens are preferable. Please refer
                                        to the chart below of recommended specimens for diagnosis of TB.
                                    </li>
                                    {/* <li style={{ margin: 0 }}></li> */}
                                    <li style={{ margin: 0, padding: '0.7em', lineHeight: 1.2 }}>
                                        As per standard guidelines, Culture is recommended in conjunction with any
                                        molecular method for better reliability of results.
                                    </li>
                                </ul>
                                <p style={{ margin: 0 }}></p>
                                <p style={{ margin: 0, fontWeight: "bold" }}></p>
                            </div>
                        </div>
                    </div>
                </Tr>
            )}
            {mlecularBiologyValuesCodeName && mlecularBiologyValuesCodeName.length > 0 && mlecularBiologyValuesCodeName.map((item, index) =>
                (item.CodeName === "A0095" || item.CodeName === "A0096" || item.CodeName === "A0097" || item.CodeName === "A0098" || item.CodeName === "A0099" || item.CodeName === "A0100" || item.CodeName === "A0101") &&
                <Tr key={index} colSpan={4}>
                    <div style={{ padding: "2pt" }}>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{ width: '7.17013in' }}>
                                <p style={{ marginTop: '1em', fontWeight: "bold" }}>Interpretation :</p>
                                <ul style={{ margin: 0, listStyleType: "disc" }}>
                                    <li style={{ margin: 0, padding: '0.7em', lineHeight: 1.2 }}>A positive result indicates presence of active TB</li>
                                    <li style={{ margin: 0, padding: '0.7em', lineHeight: 1.2 }}>A Negative result may not exclude the possibility of MOTT (Mycobacteria other than tuberculosis) infection.</li>
                                </ul>
                                <p style={{ marginTop: '4px', fontWeight: "bold" }}>Remark:</p>
                                <ul style={{ margin: 0, listStyleType: "disc" }}>
                                    <li style={{ margin: 0, padding: '0.7em', lineHeight: 1.2 }}>For accurate diagnosis site specific specimens are preferable. Please refer to the chart below of recommended specimens for diagnosis of TB.</li>
                                    <li style={{ margin: 0, padding: '0.7em', lineHeight: 1.2 }}>As per standard guidelines,Culture is recommended in conjunction with any molecular method for better reliability of results.</li>
                                    <li style={{ margin: 0, padding: '0.7em', lineHeight: 1.2 }}>TMA is a FDA approved method for detection of M. Tuberculosis complex pulmonary samples like Sputum,Bronchial specimens,Tracheal aspirates etc.</li>
                                    <li style={{ margin: 0, padding: '0.7em', lineHeight: 1.2 }}>Inhouse validation has been done for extra-pulmonary samples.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </Tr>
            )}
            {mlecularBiologyValuesCodeName && mlecularBiologyValuesCodeName.length > 0 &&
                <Tr colSpan={4}>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <div style={{ width: "5.81997in", zIndex: 12, margin: '2pt' }}>
                            <table style={{ width: '5.81997in', height: "4.64423in", borderCollapse: 'collapse', border: "1.5px solid" }}>
                                {/* <thead>
                            <tr>
                                <th style={{ width: '1.42371in', border: '1px solid lightgrey' }}>Column 1</th>
                                <th style={{ width: '1.19806in', border: '1px solid lightgrey' }}>Column 2</th>
                                <th style={{ width: '1.19806in', border: '1px solid lightgrey' }}>Column 3</th>
                                <th style={{ width: '2.00014in', border: '1px solid lightgrey' }}>Column 4</th>
                            </tr>
                        </thead> */}
                                <tbody>
                                    <tr style={{ height: '0.27647in' }}>
                                        <td colSpan="4" style={{ padding: '2pt', border: '1px solid lightgrey' }}>
                                            <b>Enclosed : Sample collection guidelines.</b>
                                        </td>
                                    </tr>
                                    <tr style={{ height: '0.34907in' }}>
                                        <td style={{ padding: '2pt', border: '1px solid lightgrey', width: '1.42371in' }}>
                                            <b>Disease</b>
                                        </td>
                                        <td colSpan="3" style={{ padding: '2pt', border: '1px solid lightgrey' }}>
                                            <b>Specimens</b>
                                        </td>
                                    </tr>
                                    <tr style={{ height: '0.35948in' }}>
                                        <td style={{ padding: '2pt', border: '1px solid lightgrey' }}>Pulmonary</td>
                                        <td colSpan="3" style={{ padding: '2pt', border: '1px solid lightgrey' }}>
                                            Sputum (early morning, deep cough, on 3 consecutive days), BAL, gastric contents, lung tissue, pleural fluid.
                                        </td>
                                    </tr>
                                    <tr style={{ height: '0.3699in' }}>
                                        <td style={{ padding: '2pt', border: '1px solid lightgrey' }}>Disseminated</td>
                                        <td colSpan="3" style={{ padding: '2pt', border: '1px solid lightgrey' }}>
                                            Bone marrow, involved tissue.
                                        </td>
                                    </tr>
                                    <tr style={{ height: '0.42893in' }}>
                                        <td style={{ padding: '2pt', border: '1px solid lightgrey' }}>Lymphadenitis</td>
                                        <td colSpan="3" style={{ padding: '2pt', border: '1px solid lightgrey' }}>
                                            Lymph node aspirate or biopsy.
                                        </td>
                                    </tr>
                                    <tr style={{ height: '0.44839in' }}>
                                        <td style={{ padding: '2pt', border: '1px solid lightgrey' }}>Skin, soft tissue</td>
                                        <td colSpan="3" style={{ padding: '2pt', border: '1px solid lightgrey' }}>
                                            Aspirate or biopsy of lesion (swab should be discouraged) Smears of nasal secretions and skin slits, biopsy of lesion
                                        </td>
                                    </tr>
                                    <tr style={{ height: '0.31782in' }}>
                                        <td style={{ padding: '2pt', border: '1px solid lightgrey' }}>Musculoskeletal</td>
                                        <td colSpan="3" style={{ padding: '2pt', border: '1px solid lightgrey' }}>Joint fluid, synovium, bone</td>
                                    </tr>
                                    <tr style={{ height: '0.31782in' }}>
                                        <td style={{ padding: '2pt', border: '1px solid lightgrey' }}>Nervous system</td>
                                        <td colSpan="3" style={{ padding: '2pt', border: '1px solid lightgrey' }}>CSF, brain tissue, Peripheral nerve biopsy</td>
                                    </tr>
                                    <tr style={{ height: '0.50507in' }}>
                                        <td style={{ padding: '2pt', border: '1px solid lightgrey' }}>Genitourinary</td>
                                        <td colSpan="3" style={{ padding: '2pt', border: '1px solid lightgrey' }}>
                                            Urine (early morning-voided specimens on 3 consecutive days), involved tissue-kidney,endometrium, fallopian tubes, prostate, seminal vesicles,epididymis.
                                        </td>
                                    </tr>
                                    <tr style={{ height: '0.31782in' }}>
                                        <td style={{ padding: '2pt', border: '1px solid lightgrey' }}>Gastrointestinal</td>
                                        <td colSpan="3" style={{ padding: '2pt', border: '1px solid lightgrey' }}>Tissue, feces</td>
                                    </tr>
                                    <tr style={{ height: '0.31782in' }}>
                                        <td style={{ padding: '2pt', border: '1px solid lightgrey' }}>Peritonitis</td>
                                        <td colSpan="3" style={{ padding: '2pt', border: '1px solid lightgrey' }}>Peritoneal biopsy, Peritoneal fluid</td>
                                    </tr>
                                    <tr style={{ height: '0.31782in' }}>
                                        <td style={{ padding: '2pt', border: '1px solid lightgrey' }}>Hepatitis</td>
                                        <td colSpan="3" style={{ padding: '2pt', border: '1px solid lightgrey' }}>Liver tissue</td>
                                    </tr>
                                    <tr style={{ height: '0.31782in' }}>
                                        <td style={{ padding: '2pt', border: '1px solid lightgrey' }}>Pericarditis</td>
                                        <td colSpan="3" style={{ padding: '2pt', border: '1px solid lightgrey' }}>Pericardium, pericardial fluid</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </Tr>
            }


            {/* <Tr colSpan={4}>
                <div style={{ margin: '2pt' }}>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <div style={{ width: '7.17013in' }}>
                    <p><strong>References:</strong></p>
                    <p>
                        Modified from Woods GL:Mycobacteria. In Woods GL, Gutierrez Y: Diagnostic Pathology Of Infectious Diseases. Philadelphia, Lea & Febiger, 1993, p 378.
                    </p>
                </div>
                </div>
                </div>
            </Tr> */}
            {/* </div>
            </div>
            </Tr> */}
        </Page>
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
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            let [groupNameFish, randDReportValues, methodNameAndSample, molecularBiologyValuesInoderableDataset3, mlecularBiologyValuesCodeName, ...imageSourceResponses] = await Promise.all([getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getMolecularBiologyRandDReportValues(pVisitId, orgId, templateId, accession()), getMethodNameAndSample(pVisitId, orgId, templateId, accession()), getDataset3(pVisitId, orgId, templateId, accession()), getMolecularBiologyValuesCodeName(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            let accessionNumbers = accession();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = randDReportValues.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.Groupid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.Groupid, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 71), getPendingListPendingItems(pVisitId, orgId), ...interpretation]);
            let interpretationList = interpretationRes.flat()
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
            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, groupNameFish, randDReportValues, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", methodNameAndSample, molecularBiologyValuesInoderableDataset3, mlecularBiologyValuesCodeName, stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], groupNameFish: [], randDReportValues: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: '', probeResultSNew: [], methodNameAndSample: [], molecularBiologyValuesInoderableDataset3: [], mlecularBiologyValuesCodeName: [], stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], groupNameFish: [], randDReportValues: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: '', probeResultSNew: [], methodNameAndSample: [], molecularBiologyValuesInoderableDataset3: [], mlecularBiologyValuesCodeName: [], stationary: false },
        };
    }
}