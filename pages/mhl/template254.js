import { Page } from "@/components/mhl/page"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import {  handleImage } from "@/utils/utils"
import { getmolecularbiologyvaluesforinoderable_NIPT, getinvestigationvaluesRNAFusion, getinvestigationvaluesMyeloid } from "@/services/template254-service"
import React from "react"
import { getCommonGroupNameForFish } from "@/services/common"
import { Nabl } from "@/components/mhl/Nabl"

/**
 *
 * template No   : 254
 * template name : InvestigationValuesNonPathology_dynamic_Myeloid
 *
 */
const TEMPLATE_ID = 254;
export default function Template254({ molecularBiologyValuesForInoderable_NIPT, InvestigationValuesRNAFusion, InvestigationValuesMyeloid,groupNameForFish, pVisitId, orgId, requiredData, patientDetails, barcode, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary, methodNameAndSample }) {
    return (
        <>
            <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>

                {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) => (
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td
                            style={{ padding: '2pt', border: 'none', fontWeight: 'bold', fontSize: "10pt", textAlign: 'center' }} colSpan={4} >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
                                <div style={{ width: "0.24447in" }}>
                                    <Nabl item={item} />
                                </div>
                                <div style={{ zIndex: 12, padding: '2pt', border: 'none', textAlign: 'center', width: '100%' }}>
                                    <p className="top-header" style={{ fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none', textAlign: 'center', margin: 0 }} colSpan={4}>
                                        {item.NAME}
                                    </p>
                                </div>
                            </div>
                        </td>
                    </tr>
                ))}
                {molecularBiologyValuesForInoderable_NIPT && molecularBiologyValuesForInoderable_NIPT.length > 0 && molecularBiologyValuesForInoderable_NIPT.map((item, index) => {
                    item.Name.includes("Clinical") && item.Name.includes("CLINICAL") &&
                        <tr>
                            <td colSpan={12} style={{ height: '0.23489in', paddingLeft: '26px' }}>
                                <strong >Clinical Indication/History  </strong>
                                <p>{item.Value}</p>
                            </td>
                        </tr>
                }
                )}

                {molecularBiologyValuesForInoderable_NIPT && molecularBiologyValuesForInoderable_NIPT.length > 0 && molecularBiologyValuesForInoderable_NIPT.map((item, index) => {
                    item.Name.includes("Sample") && item.Name.includes("SAMPLE") &&
                        <tr>
                            <td colSpan={12} style={{ height: '0.03489in', paddingLeft: '26px' }}>
                                <p>
                                    <br />
                                    <strong>Sample :</strong>
                                    {item.Value}
                                </p>
                            </td>
                        </tr>
                }
                )}



                {molecularBiologyValuesForInoderable_NIPT && molecularBiologyValuesForInoderable_NIPT.length > 0 && molecularBiologyValuesForInoderable_NIPT.map((item, index) => {
                    item.Name.includes("Summary") && item.Name.includes("SUMMARY") &&
                        <tr>
                            <td colSpan={12} style={{ height: '0.23489in', paddingLeft: '26px' }}>
                                <strong >Summary of the Findings </strong>
                                <p>{item.Value}</p>
                            </td>
                        </tr>
                }
                )}


                {molecularBiologyValuesForInoderable_NIPT && molecularBiologyValuesForInoderable_NIPT.length > 0 && molecularBiologyValuesForInoderable_NIPT.map((item, index) => {
                    item.Name.includes("Result") && item.Name.includes("RESULT") &&
                        <tr>
                            <td colSpan={12} style={{ height: '0.03489in', paddingLeft: '26px' }}>
                                <p>
                                    <br />
                                    <strong>Result :</strong>
                                    {item.Value}
                                </p>
                            </td>
                        </tr>
                }
                )}




                {InvestigationValuesMyeloid && InvestigationValuesMyeloid.length > 0 && InvestigationValuesMyeloid.map((item, index) =>
                    <tr>
                        <td colSpan={4}>
                            <p><strong>SNV/INDELs </strong></p>
                            <table style={{ borderCollapse: "collapse", width: "100%" }}>
                                <tbody>
                                    {item.rows.length < 1 &&
                                        // =IIF(CountRows("PgetinvestigationvaluesRNAFusion") < 1,True, False)
                                        <tr style={{ height: "0.03125in" }}>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                <div>Gene</div>
                                                <div>(Transcript </div>
                                                <div>ID)</div>
                                            </td>

                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                Locus
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                Variant Details
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                <div>Variant</div>
                                                <div>Classification</div>
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                <div> Targeted </div>
                                                <div> Therapies</div>
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                <div>Therapeutic</div>
                                                <div>Response</div>

                                            </td>
                                        </tr>
                                    }
                                    {item.rows.length < 1 &&

                                        <tr style={{ height: "0.03125in" }}>

                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                {item.GeneTranscript}
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                {item.Locus}
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                {item.VariantDescription}
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                {item.VariantClassification}
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                {item.TargetedTherapies}
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                {item.TherapeuticResponse}
                                            </td>
                                        </tr>
                                    }
                                </tbody>
                            </table>
                        </td>
                    </tr>
                )}


                {molecularBiologyValuesForInoderable_NIPT && molecularBiologyValuesForInoderable_NIPT.length > 0 && molecularBiologyValuesForInoderable_NIPT.map((item, index) => {
                    (item.Name.includes("Note") && item.Name.includes("NOTE") && item.INVID.includes(29253)) &&
                        //    =IIf(Fields!Name.Value.IndexOf("Note") >= 0 AND Fields!INVID.Value=29253,False,IIf(Fields!Name.Value.IndexOf("NOTE") >= 0 AND Fields!INVID.Value=29253,False,True))
                        <tr>
                            <td colSpan={12} style={{ height: '0.23489in', paddingLeft: '26px' }}>
                                <strong >NOTE: </strong>
                                <p>{item.Value}</p>
                            </td>
                        </tr>
                }

                )}

                {InvestigationValuesRNAFusion && InvestigationValuesRNAFusion.length > 0 && InvestigationValuesRNAFusion.map((item, index) =>
                    <tr>
                        <td colSpan={4}>
                            <p><strong>FUSIONS</strong></p>
                            <table style={{ borderCollapse: "collapse", width: "100%" }}>
                                <tbody>
                                    {item.rows.length < 1 &&
                                        // =IIF(CountRows("PgetinvestigationvaluesRNAFusion") < 1,True, False)
                                        <tr style={{ height: "0.03125in" }}>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                Fusion Biomarker
                                            </td>

                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                Fusion Gene A
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                Fusion Gene B
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                <div>Fusion Biomarker</div>
                                                <div>Classification</div>
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                <div> Targeted </div>
                                                <div> Therapies</div>
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                <div>Therapeutic</div>
                                                <div>Response</div>

                                            </td>
                                        </tr>
                                    }
                                    {item.rows.length < 1 &&

                                        <tr style={{ height: "0.03125in" }}>

                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                {item.FusionBiomarker}
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                {item.FusionGeneA}
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                {item.FusionGeneB}
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                {item.FusionEffect}
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                {item.TargetedTherapies}
                                            </td>
                                            <td style={{ padding: "2pt", textAlign: "center", border: "1px solid" }}>
                                                {item.TherapeuticResponse}
                                            </td>
                                        </tr>
                                    }
                                </tbody>
                            </table>
                        </td>
                    </tr>
                )}

                {molecularBiologyValuesForInoderable_NIPT && molecularBiologyValuesForInoderable_NIPT.length > 0 && molecularBiologyValuesForInoderable_NIPT.map((item, index) => {
                    (item.Name.includes("Note") && item.Name.includes("NOTE") && item.INVID.includes(29255)) &&
                        // =IIf(Fields!Name.Value.IndexOf("Note") >= 0 AND Fields!INVID.Value=29255,False,IIf(Fields!Name.Value.IndexOf("NOTE") >= 0 AND Fields!INVID.Value=29255,False,True))
                        <tr>
                            <td colSpan={12} style={{ height: '0.23489in', paddingLeft: '26px' }}>
                                <strong >NOTE: </strong>
                                <p>{item.Value}</p>
                            </td>
                        </tr>
                }

                )}


                {molecularBiologyValuesForInoderable_NIPT && molecularBiologyValuesForInoderable_NIPT.length > 0 && molecularBiologyValuesForInoderable_NIPT.map((item, index) => {
                    item.Name.includes("Biomarker") && item.Name.includes("BIOMARKER") &&
                        // =IIf(Fields!Name.Value.IndexOf("Biomarker") >= 0,False,IIf(Fields!Name.Value.IndexOf("BIOMARKER") >= 0,False,True))
                        <tr>
                            <td colSpan={12} style={{ height: '0.23489in', paddingLeft: '26px' }}>
                                <strong >Biomarker Description: </strong>
                                <p>{item.Value}</p>
                            </td>
                        </tr>
                }

                )}

                {molecularBiologyValuesForInoderable_NIPT && molecularBiologyValuesForInoderable_NIPT.length > 0 && molecularBiologyValuesForInoderable_NIPT.map((item, index) => {
                    item.Name.includes("additional") && item.Name.includes("ADDITIONAL") &&
                        // =IIf(Fields!Name.Value.IndexOf("Additional") >= 0,False,IIf(Fields!Name.Value.IndexOf("ADDITIONAL") >= 0,False,True))
                        <tr>
                            <td colSpan={12} style={{ height: '0.23489in', paddingLeft: '26px' }}>
                                <strong >GENE/VARIANT/PHENOTYPE REFERENCES</strong>
                                <p>{item.Value}</p>
                            </td>
                        </tr>
                }

                )}

                <tr>
                    <td colSpan={12} style={{ height: '0.23489in', paddingLeft: '26px' }}>
                        <strong >Genetic Test Description</strong>
                        <p>
                            The Ion Torrent™ Oncomine Myeloid Research Assay* is a comprehensive NGS test designed to unravel
                            genetic alterations in the targeted genes. This test allows screening of SNV/InDels at DNA level in 40 targeted genes and gene fusions at RNA level in 29 targeted genes that are clinically associated with all the major
                            myeloid disorders: acute myeloid leukemia (AML), myeloid dysplastic syndrome (MDS), myeloproliferative neoplasms (MPN), chronic myeloid leukemia (CML), chronic myelomonocytic leukemia (CMML), and juvenile myelomonocytic leukemia (JMML).
                        </p>
                    </td>
                </tr>
                <tr>
                    <td colSpan={12} style={{ height: '0.03489in', paddingLeft: '26px' }}>
                        <p>
                            <br />
                            <strong>Specimen :</strong>
                            Blood / Bone marrow
                        </p>
                        <p>
                            <br />
                            <strong>Methodology :</strong>
                            DNA and RNA are extracted separately from whole blood or bone marrow followed by standard protocols using commercially available kits from Qiagen QiaAMP DNA and QiaAMP RNA MINI KITs. Oncomine Myeloid Research Assay Kit is used to prepare DNA and RNA templates that includes target specific PCR, ligation and barcoding followed by purification and exponential amplification followed by an additional purification
                            of libraries. The purified libraries were quantified and pooled and clonal amplification was performed in Ion Chef
                            and subjected to high depth sequencing on Ion S5 plus Sequencer. Processing and annotation of single end
                            raw sequence reads including quality screening of raw reads - pre and post quality trimming, alignment to human GRCh37/hg19 reference sequence, coverage metrics, BAM file generation followed by variant calling and annotation collectively on Torrent Suite™ Server (ver. 5.18) and Ion Reporter™ (ver. 5.20) that includes the Oncomine™ Variant Annotation Tool (ver. 2.2) and Oncomine® Knowledgebase and Integrative Genomics
                            Viewer (IGV).                        </p>

                    </td>
                </tr>

                <tr>
                    <td colSpan={12} style={{ height: '0.23489in', paddingLeft: '26px' }}>
                        <strong style={{}}>Performance Characteristics</strong>
                        <p>The Oncomine Myeloid Research Assay has high sensitivity and specificity in detecting a range of hotspot and
                            de novo SNV/InDels and fusions.</p>
                    </td>
                </tr>

                <tr style={{ fontSize: "10pt" }}>
                    <td colSpan={12} style={{ height: '0.03489in', textAlign: 'center', paddingLeft: '26px' }}>
                        <table>
                            <tr style={{ fontSize: "10pt" }} ></tr>
                            <tr>
                                <td colSpan={4} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px', fontWeight: 'bold' }}>
                                    Oncomine Myeloid Research Assay - Analytics
                                </td>

                            </tr>
                            <tr>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                                    Limit of Detection of SNV/INDEL
                                </td>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                                    Lower Limit of ≥5 Alternate Allele Frequency
                                </td>

                            </tr>
                            <tr>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                                    Analytical Sensitivity
                                </td>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                                    86% (Fusion);
                                    100%(SNV,indel,CNV)
                                </td>

                            </tr>
                            <tr>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                                    Specificity
                                </td>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                                    98% (SNV);
                                    100% (Indel, CNV, Fusion)
                                </td>

                            </tr>
                            <tr>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                                    Accuracy
                                </td>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>
                                    98%(Fusion);
                                    99% (SNV);
                                    100% (Indel, CNV)
                                </td>

                            </tr>
                        </table>
                    </td>
                </tr>

                <tr>
                    <td colSpan={12} style={{ height: '0.23489in', paddingLeft: '26px' }}>
                        <strong style={{}}>VARIANT ANALYSIS</strong>
                        <p>Variant analysis, identification and classification were performed based on AMP/ASCO/CAP guidelines in Ion Torrent Reporter™ software (ver. 5.0) and the quality of the variants visualized on the Integrative Genomics
                            Viewer (IGV). FDA approved targeted therapies for clinically significant variants were extracted from Oncomine knowledge base that includes other guidelines devised by NCCN and ongoing clinical trials.</p>
                    </td>
                </tr>

                <tr style={{ fontSize: "10pt" }}>
                    <td colSpan={18} style={{ height: '0.23489in', paddingLeft: '20pt' }}>
                        <strong style={{ paddingLeft: '20px' }}>Evidence-based Somatic Variant Classification </strong>
                        <p>(AMP/ASCO/CAP Standards and Guidelines of Somatic Variant Interpretation and Reporting)</p>
                        <table >
                            <tr>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '20px', textAlign: 'center' }}>
                                    Tier
                                </td>
                                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Category
                                </td>
                                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Description
                                </td>
                                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Significance
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Tier I
                                </td>
                                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Level A
                                </td>
                                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Variants that predict response or resistance in a specific tumor type to therapies approved by US
                                    FDA or have been included in professional guidelines as therapeutic, diagnostic, and/or prognostic
                                    biomarkers for specific types of tumors
                                </td>
                                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Variants of Strong Clinical Significance
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px' }}>

                                </td>
                                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Level B
                                </td>
                                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Variants that predict response or resistance to a therapy based on well-powered studies with consensus from experts in the field,
                                    or have diagnostic and/or prognostic significance of certain diseases based on well-powered studies with expert consensus
                                </td>
                                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Tier II
                                </td>
                                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Level C
                                </td>
                                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Variants that predict response or resistance to therapies approved by FDA or professional societies for a different tumor type (ie, off-label use of a drug), serve as inclusion criteria for clinical trials, or have diagnostic and/or
                                    prognostic significance based on the results of multiple small studies
                                </td>
                                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Variants of Potential Clinical Significance
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px', textAlign: 'center' }}>

                                </td>
                                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Level D
                                </td>
                                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Variants that show plausible therapeutic significance based on preclinical studies, or may assist disease diagnosis and/or prognosis
                                    themselves or along with other biomarkers based on small studies or multiple case reports with no consensus
                                </td>
                                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Tier III
                                </td>
                                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                </td>
                                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Variants of unknown biological/oncological function that are found to be rare or novel in
                                    population based minor allele frequency databases and other Cancer genomics databases.
                                </td>
                                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Variants of Uncertain Clinical Significance
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={1} style={{ height: '0.23489in', textAlign: 'center', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Tier IV
                                </td>
                                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                </td>
                                <td colSpan={3} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Variants are known or presumed to not disrupt normal gene function, and/or are found at a
                                    significant higher allele frequency within the population.
                                </td>
                                <td colSpan={2} style={{ height: '0.23489in', border: '1px solid', padding: '10px', textAlign: 'center' }}>
                                    Benign Variants
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>


                <tr>
                    <td colSpan={12} style={{ height: '0.23489in', paddingLeft: '26px', marginTop: '20px' }}>
                        <strong style={{ paddingLeft: '20px' }}>Gene List: Oncomine Myeloid Research Assay</strong>

                        <table
                            style={{
                                borderCollapse: "collapse",
                                width: "100%",
                                border: "1px solid black",
                            }}
                        >
                            <tr>
                                <td
                                    colSpan="9"
                                    style={{
                                        border: "1px solid black",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    <strong>Hotspot genes</strong>
                                    <br></br>
                                    <span>(23)</span>
                                </td>
                            </tr>
                            <tr>

                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    ABL1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    BRAF
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    CBL
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    CSF3R
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    DNMT3A
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    FLT3
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    GATA2
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    HRAS
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    IDH1
                                </td>

                            </tr>
                            <tr>

                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    IDH2
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    JAK2
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    KIT
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    KRAS
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    MPL
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    MYD88
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    NPM1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    NRAS
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    PTPN11
                                </td>

                            </tr>
                            <tr>

                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    SETBP1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    SF3B1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    SRSF2
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    U2AF1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    WT1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>

                            </tr>
                            {/* table 2 */}
                            <tr>
                                <td
                                    colSpan="9"
                                    style={{
                                        border: "1px solid black",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    <strong>Full genes</strong>
                                    <br></br>
                                    <span>(17)</span>
                                </td>
                            </tr>
                            <tr>

                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    ASXL1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    BCOR
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    CALR
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    CEBPA
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    ETV6
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    EZH2
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    IKZF1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    NF1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    PHF6
                                </td>

                            </tr>
                            <tr>

                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    PRPF8
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    RB1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    RUNX1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    SH2B3
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    STAG2
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    TET2
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    TP53
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    ZRSR2
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>

                            </tr>

                            {/* Table -3 */}
                            <tr>
                                <td
                                    colSpan="9"
                                    style={{
                                        border: "1px solid black",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    <strong>RNA Fusion Driver Genes</strong>
                                    <br></br>
                                    <span>(29)</span>
                                </td>
                            </tr>
                            <tr>

                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    ABL1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    ALK
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    BCL2
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    BRAF
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    CCND1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    CREBBP
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    EGFR
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    ETV6
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    FGFR1
                                </td>

                            </tr>
                            <tr>

                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    FGFR2
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    FUS
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    HMGA2
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    JAK2
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    KMT2A (MLL)
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    MET
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    MECOM
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    MLLT10
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    MLLT3
                                </td>

                            </tr>
                            <tr>

                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    MYBL1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    MYH11
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    NTRK3
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    NUP214
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    PDGFRA
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    PDGFRB
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }} >
                                    RARA
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    RBM15
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    RUNX1
                                </td>

                            </tr>

                            <tr>

                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    TCF3
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    TFE3
                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }} >

                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>

                            </tr>
                            {/* TABLE-4 */}
                            <tr>
                                <td
                                    colSpan="9"
                                    style={{
                                        border: "1px solid black",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    <strong>RNA Expression Genes</strong>
                                    <br></br>
                                    <span>(5)</span>
                                </td>
                            </tr>

                            <tr>

                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    BAALC
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    MECOM
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    MYC
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    SMC1A
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    WT1
                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>

                            </tr>

                            {/* TABLE-5 */}
                            <tr>
                                <td
                                    colSpan="9"
                                    style={{
                                        border: "1px solid black",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    <strong>RNA Expression Control Genes</strong>
                                    <br></br>
                                    <span>(5)</span>
                                </td>
                            </tr>

                            <tr>

                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    EIF2B1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    FBXW2
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    PSMB2
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    PUM1
                                </td>
                                <td
                                    style={{
                                        border: "1px solid black",
                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >
                                    TRIM27
                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>
                                <td
                                    style={{

                                        borderTop: "none",
                                        padding: "2px",
                                        textAlign: "center",
                                    }}
                                >

                                </td>

                            </tr>



                        </table>
                    </td>
                </tr>
                <tr style={{ fontSize: "10pt", height: '0.23489in' }}></tr>
                <tr>
                    <td colSpan={12} style={{ height: '0.23489in' }}>
                        <strong style={{ paddingLeft: '20px' }}>DISCLAIMER</strong>
                        <ul>
                            <li>
                                The report is based on the sample(s) received in the laboratory and based on the assumption that the sample(s) received are representative of patient mentioned in the Test requisition form. Additionally, it is presumed that the patient details are verified, when samples are received from referral centers.
                            </li>
                            <li>
                                Insufficient or suboptimal quality of DNA/RNA from the sample may affect the next generation sequencing and lead to assay failure or compromised results.
                            </li>
                            <li>
                                This test allows to detect SNV/InDels in the targeted Gene regions that spans exons and exon/intron boundaries and exon / multi exon Deletions.
                            </li>
                            <li>
                                The test does not cover genetic alterations in promoter and deep intronic regions and contiguous deletions and/or duplications.
                            </li>
                            <li>
                                Variants detected in the long repeat regions cannot be reported based on NGS assay
                            </li>
                            <li>
                                Variants are reported based on scientific references that describe the association of the genetic variants with the cancer. The variant annotations are constantly updated in view of medical and scientific findings.
                            </li>
                            <li>
                                Clinical reports should be interpreted in context of laboratory findings and all other pathological investigations supporting the diagnosis and prognosis, prior to management of the patient. Choice of treatment should not be solely made based on test findings.
                            </li>
                        </ul>
                    </td>
                </tr>


                <tr>
                    <td colSpan={12} style={{ height: '0.23489in' }}>
                        <strong style={{ paddingLeft: '20px' }}>REFERENCES</strong>
                        <ol>
                            <li>
                                Rehm HL et al. 2013. ACMG clinical laboratory standards for next-generation sequencing. Genet. Med. 15 (9):733-47 [PMID: 23887774].
                            </li>
                            <li>
                                Richards S, Aziz N, Bale S, et al. Standards and guidelines for the interpretation of sequence variants: a joint consensus recommendation of the American College of Medical Genetics and Genomics and the Association for Molecular Pathology. Genet Med. 2015; 17(5):405-24. [PMID: 25741868].
                            </li>
                            <li>
                                Li MM, Datto M, Duncavage EJ et al. Standards and Guidelines for the Interpretation and Reporting of Sequence Variants in Cancer: A Joint Consensus Recommendation of the Association for Molecular Pathology, American Society of Clinical Oncology, and College of American Pathologists. J Mol Diagn. 2017; 19(1):4-23. PMID: 27993330.
                            </li>
                            <li>
                                Weinstein et al. The Cancer Genome Atlas Pan-Cancer analysis project. Nat. Genet. 2013; 45(10):1113-20. PMID: 24071849
                            </li>
                            <li>
                                Cerami et al. The cBio cancer genomics portal: an open platform for exploring multidimensional cancer genomics data. Cancer Discov. 2012; 2(5):401-4. PMID: 22588877
                            </li>
                            <li>
                                NCCN Clinical Practice Guidelines in Oncology (NCCN Guidelines®) - Myelodysplastic Syndromes. Version 2.2023 — October 17, 2023
                            </li>
                            <li>
                                NCCN Clinical Practice Guidelines in Oncology (NCCN Guidelines®) - Acute Myeloid Leukemia. Version 6.2023 — October 24, 2023.NCCN Clinical Practice Guidelines in Oncology (NCCN Guidelines®) - Myeloproliferative Neoplasms. Version 2.2023 — August 29, 2023.
                            </li>
                            <li>
                                NCCN Clinical Practice Guidelines in Oncology (NCCN Guidelines®) - Myeloproliferative Neoplasms. Version 2.2023 — August 29, 2023.
                            </li>
                            <li>
                                https://oncotree.mskcc.org/#/home
                            </li>
                            <li>
                                https://www.mycancergenome.org
                            </li>
                            <li>
                                https://www.cbioportal.org/
                            </li>
                            <li>
                                Park J, Kim HS, Lee JM, et al. Analytical and Potential Clinical Performance of Oncomine Myeloid Research Assay for Myeloid Neoplasms. Mol Diagn Ther. 2020; 24(5):579-592. PMID: 32676933.
                            </li>
                            <li>
                                Jeon MJ, Yu ES, Kim DS, et al. Performance evaluation and clinical impact of the Oncomine Myeloid Research Assay for gene expression analysis in myeloid haematologic malignancies. J Clin Pathol. 2023; 76(11):778-783. PMID: 35999034.
                            </li>
                            <li>
                                Jeon MJ, Yu ES, Kim DS, Choi CW, Kim HN, Ah Kwon J, Yoon SY, Yoon J. Performance evaluation and clinical impact of the Oncomine Myeloid Research Assay for gene expression analysis in myeloid haematologic malignancies. J Clin Pathol. 2023; 76(11):778-783. PMID: 35999034.
                            </li>
                            <li>
                                Ferrone CK, Wong H, Semenuk L, Werunga B, Snetsinger B, Zhang X, Zhang G, Lui J, Richard Carpentier G, Crocker S, Good D, Hay AE, Quest G, Carson N, Feilotter HE, Rauh MJ. Validation, Implementation, and Clinical Impact of the Oncomine Myeloid Targeted-Amplicon DNA and RNA Ion Semiconductor Sequencing Assay. J Mol Diagn. 2021; 23(10):1292-1305. PMID: 34365012.
                            </li>
                            <li>
                                Bhai P, Chin-Yee B, Pope V, Cheong I, Matyashin M, Levy MA, Foroutan A, Stuart A, Hsia CC, Lin H, Sadikovic B, Chin-Yee I. Mutational Landscape of Patients Referred for Elevated Hemoglobin Level. Curr Oncol. 2022; 29(10):7209-7217. PMID: 36290845.
                            </li>
                            <li>
                                Suehnholz SP, Nissan MH, Zhang H, et al. Quantifying the Expanding Landscape of Clinical Actionability for Patients with Cancer. Cancer Discov. 2023 Oct 18. PMID: 37849038.
                            </li>
                            <li>
                                Tyner JW, Tognon CE, Bottomly D et al. Functional genomic landscape of acute myeloid leukaemia. Nature. 2018; 562(7728):526-531. PMID: 30333627.
                            </li>
                        </ol>
                    </td>
                </tr>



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
        let reportTemplate = []
        let TEMPLATE_ID = templateId;
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [molecularBiologyValuesForInoderable_NIPT, InvestigationValuesRNAFusion, InvestigationValuesMyeloid,groupNameForFish, ...imageSourceResponses] = await Promise.all([
                getmolecularbiologyvaluesforinoderable_NIPT(pVisitId, orgId, TEMPLATE_ID, accession()),
                getinvestigationvaluesRNAFusion(pVisitId, orgId, accession()),
                getinvestigationvaluesMyeloid(pVisitId, orgId, accession()), 
                getCommonGroupNameForFish(pVisitId, orgId, TEMPLATE_ID, accession()),
                ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = molecularBiologyValuesForInoderable_NIPT.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") }, { id: e.Groupid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.Groupid, "GRP") }]).flat().filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            const nablList = invIdArray.length > 0 ? invIdArray.map(element => (getCommonNablDetails(pVisitId, orgId, TEMPLATE_ID, element))) : []
            const [...nablRes] = await Promise.all(nablList)
            const nablData = nablRes.flat().map(src => src ?? null).filter(src => src !== null);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, 4),
                getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = []
            let image = handleImage(stationary, orgs)

            return {
                props: { molecularBiologyValuesForInoderable_NIPT, InvestigationValuesRNAFusion, InvestigationValuesMyeloid,groupNameForFish, reportTemplate, pVisitId, orgId, patientDetails, barcode, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}
