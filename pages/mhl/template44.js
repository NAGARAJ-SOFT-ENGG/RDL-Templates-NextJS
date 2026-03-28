import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonMethodNameAndSample, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getMethodNameandSample, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";

import { getPendingListPendingItems } from "@/services/pending-list";

import { getRandDReportValuesP2694 } from "@/services/template44-services";

import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 * 
 * template No   : 44
 * template name : P2694
 * 
 */

const Template44 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image, stationary }) => {



    return (
        <>
            <Page templateId={44} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                            <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontWeight: 'bold' }}>
                                    Test Name
                                </p>
                            </div>

                            <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                    :
                                </p>
                            </div>

                            <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                                    {item.NAME}

                                </p>
                            </div>

                        </td>
                    </tr>)}
                {data && data.length > 0 && data.map((item, index) =>
                    item.Name == "Specimen" &&
                    <tr style={{ height: '0.25971in', fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}></div>
                            <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontWeight: 'bold' }}>
                                    Specimen
                                </p>
                            </div>

                            <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                    :
                                </p>
                            </div>

                            <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }} className="fw-normal">
                                <p
                                    style={{ textAlign: 'left', color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }} className="pb-0"
                                    dangerouslySetInnerHTML={{ __html: item.Value }}
                                ></p>
                            </div>

                        </td>
                    </tr>)}

                <tr>
                    <td style={{
                        padding: '2pt',
                        border: 'none',
                        fontWeight: 'bold',
                        fontSize: "10pt"
                    }} colSpan={4} className="d-flex py-1">
                        <div style={{ width: "0.24447in" }}></div>
                        <div style={{ zIndex: 10, left: '0.33325in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                            <p style={{ fontWeight: 'bold' }}>
                                Results
                            </p>
                        </div>

                    </td>
                </tr>


                <tr>
                    <td style={{ paddingLeft: "26px", fontSize: '10pt' }}>
                        <table style={{ width: '100%' }}>
                            <thead>
                                <tr>
                                    <th style={{ width: '2.18382in' }}></th>
                                    <th style={{ width: '5.34862in' }}></th>
                                </tr>
                            </thead>
                            <tbody>
                                {data && data.length > 0 && data.filter(t => t.Name != "Specimen").map((item, index) =>
                                    <React.Fragment key={index}>
                                        <tr style={{ height: '0.22535in' }}>
                                            <td
                                                style={{
                                                    border: ' 1px solid',
                                                    paddingLeft: '2pt',
                                                    paddingRight: '2pt',
                                                    paddingTop: '2pt',
                                                    paddingBottom: '2pt',
                                                    textAlign: 'center',
                                                }}
                                            >
                                                <span
                                                    style={{ fontWeight: 'bold' }}
                                                    dangerouslySetInnerHTML={{ __html: item?.Name }}
                                                />
                                            </td>
                                            <td
                                                style={{
                                                    border: ' 1px solid',
                                                    paddingLeft: '2pt',
                                                    paddingRight: '2pt',
                                                    paddingTop: '2pt',
                                                    paddingBottom: '2pt',
                                                    textAlign: 'center',
                                                }}
                                            >
                                                <span
                                                    style={{ fontWeight: 'bold' }}
                                                    dangerouslySetInnerHTML={{ __html: ' ' }}
                                                />
                                                <span
                                                    style={{ fontWeight: 'bold' }}
                                                    dangerouslySetInnerHTML={{ __html: item?.Value }}
                                                />
                                            </td>
                                        </tr>
                                    </React.Fragment>)}


                            </tbody>
                        </table>

                    </td>
                </tr>


                {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                    item.MethodName.trim() == "" ? null :
                        <tr style={{ height: '0.25971in', fontSize: "10pt" }} key={index}>
                            <td style={{
                                padding: '2pt',
                                border: 'none',
                                fontWeight: 'bold',
                                fontSize: "10pt"
                            }} colSpan={4} className="d-flex">
                                <div style={{ width: "0.24447in" }}></div>
                                <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                    <p style={{ fontWeight: 'bold' }}>
                                        Method
                                    </p>
                                </div>

                                <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                    <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                        :
                                    </p>
                                </div>

                                <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                    <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                        {item.MethodName}

                                    </p>
                                </div>

                            </td>
                        </tr>)}

                <tr>
                    <td colSpan={4} style={{ paddingLeft: "26px", fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p style={{ fontWeight: 'normal', fontStyle: 'normal', color: '#000000', textDecoration: 'none' }}>
                                The assay detects BRAF V600E (nucleotide 1799 T&gt;A; codon GTG&gt;GAG), BRAFV600K (GTG&gt;AAG), BRAFV600R (GTG&gt;AGG), BRAF V600E2 (GTG&gt;GAA), and BRAF V600D (GTG&gt;GAT).
                            </p>
                        </div>

                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ paddingLeft: "26px", fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none' }}>
                                Interpretation
                            </p>
                        </div>

                    </td>
                </tr>

                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                            className="w-100"
                        >
                            <ul >
                                <li>
                                    A “Not Detected” report indicates absence of BRAF V600 mutation.

                                </li>
                                <li>
                                    A “Detected” report indicates presence of BRAF V600 mutation.
                                </li>
                                <li style={{ listStyle: 'none' }}>
                                    Fragmentation of DNA due to formalin fixation of tissue may lead to amplification failure and invalid results.
                                </li>
                            </ul>

                        </div>
                    </td>
                </tr>
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <strong>Clinical Significance and Utility:</strong>
                            <ul className="py-2">
                                <li>
                                    BRAF V600E mutation has been identified in 40% to 60% of malignant melanomas. The majority of BRAF mutations seen in melanoma occur in codon 600; the predominant mutation in this codon is V600E (GTG to GAG). BRAF V600E mutation test can be used to help select melanoma patients who are more likely to respond to treatment with vemurafenib. Vemurafenib is not recommended for use in patients with wild type BRAF.
                                </li>
                                <li>
                                    In Metastatic Colorectal Cancer (mCRC), the occurrence of BRAF V600E mutation is predictive of resistance and poor survival in patients treated by anti-epidermal growth factor receptor (EGFR) antibody. Therefore, the National Comprehensive Cancer Network (NCCN) recommends analysis of BRAF V600E mutation status on tumors negative for KRAS mutations prior to initiating anti-EGFR therapy. BRAF V600E mutation can be detected in approximately 8-12% of CRC patients.
                                </li>
                                <li>
                                    BRAF V600E mutation was recently described as a molecular marker of hairy cell leukemia (HCL). It is absent in HCL variants and other B-cell malignancies and can be used to confirm differential diagnosis of HCL.
                                </li>
                                <li>
                                    Among the BRAF mutations observed BRAFV600E (nucleotide 1799 T&gt;A; codon GTG&gt;GAG) is the most common mutation. The second most common mutation is BRAFV600K substituting lysine for valine, followed by BRAFV600R (GTG&gt;AGG), an infrequent two-nucleotide variation of the predominant mutation, BRAF V600E2 (GTG&gt;GAA), and BRAF V600D (GTG&gt;GAT).
                                </li>

                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt" }} colSpan={4}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <strong>Note:</strong>
                            <p className="py-2">This  has been developed and its performance is validated at Metropolis care Ltd.</p>

                        </div>
                    </td>
                </tr>



                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <strong >Limitation of the Assay:</strong>

                            <p className="py-2">Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due selection of inappropriate specimens and contamination during specimen collection.</p>


                        </div>
                    </td>
                </tr>

                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong>References:</strong></p>
                            <ul>
                                <li>Ascierto et al, 2012, Journal of Translational Medicine, 10:85</li>
                                <li>Arcila et al, 2011, J Mol Diagn, 13:64–73</li>
                                <li>Tiacci et al, 2011, N Engl J Med 2011; 364:2305-2315</li>
                            </ul>
                        </div>

                    </td>
                </tr>


            </Page>


        </>
    );
};

export default Template44;

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes , templateId} = context.query

        const [patientDetails, barcode] = await Promise.all([ 
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [data, groupNameForFish, methodNameAndSample, ...imageSourceResponses] = await Promise.all([getRandDReportValuesP2694(pVisitId, orgId, templateId, accession()), getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getMethodNameandSample(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const uniqueIds = new Set();
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), getPendingListPendingItems(pVisitId, orgId),])
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, methodNameAndSample, groupNameForFish, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };

        } else {
            return {
                props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
            }
        }
    } catch (e) {
        return {
            props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
        };
    }
}
