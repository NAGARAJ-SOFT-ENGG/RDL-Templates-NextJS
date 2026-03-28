import { Page } from "@/components/mhl/page"
import { Nabl } from "@/components/mhl/Nabl"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getCommonGroupNameForFish } from "@/services/common"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { getmolecularbiologyvaluesforinoderable_NIPT } from "@/services/template244-service"
import { getinvestigationvaluesBRCA } from "@/services/template247-service"
import React from "react"
/**
 *
 * template No   : 247
 * template name : InvestigationValuesNonPathology_dynamic_BRCA
 *
 */
//67260645
const TEMPLATE_ID = 247;
export default function template247({ pVisitId, patientDetails, barcode, imageSource, draftStatus, orgs, nablData, image, stationary, groupNameForFish, biologyValues, investigationValuesBRCA }) {
    return (
        <>
            <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
               
                {groupNameForFish && groupNameForFish?.length > 0 && groupNameForFish.map((item, index) =>
                    <tr style={{ height: '0.23489in', fontSize: "9pt" }} key={index}>
                        <td style={{ padding: '2pt', paddingLeft: '20pt', textAlign: 'center' }} colSpan={12}>
                            <strong><div className="" dangerouslySetInnerHTML={{ __html: ` ${item.NAME}` }} /></strong>
                        </td>
                    </tr>)}
                   

                {biologyValues && biologyValues.length > 0 && biologyValues.map((item, index) => {
                    if (item.Name && (item.Name.includes("Clinical") || item.Name.includes("CLINICAL"))) {

                        return (
                            <tr style={{ fontSize: "9pt" }} key={index}>
                                <td
                                    style={{  padding: '2pt',  border: 'none',  paddingLeft: '26px',  fontSize: "9pt"
                                    }}
                                    colSpan={4}
                                >
                                    <div style={{ display: 'inline-block', padding: '0 7px' }}>
                                        <p
                                            className={'m-0'}
                                            style={{ fontWeight: 'bold', margin: '0 !important', float: 'left' }}                                        >
                                            Clinical Indication: </p>{'  '}
                                        <p
                                            style={{ textAlign: 'justify' }}
                                            className={'m-0'}
                                            dangerouslySetInnerHTML={{ __html: item.Value }}
                                        />
                                    </div>
                                </td>
                            </tr>
                        );
                    }

                    return null;
                })}
                <tr>
                    <td colSpan={4} style={{ paddingLeft:'26px' }} >
                        {biologyValues && biologyValues.length > 0 && biologyValues.map((item, index) => {
                            if (item.Name && (item.Name.includes("Summary") || item.Name.includes("SUMMARY"))) {
                                return (
                                    <div
                                        key={index}
                                        style={{ padding: '0', margin: '0', border: '1px solid #000', }} >
                                        <p style={{     textAlign: 'left',     color: '#000000',     fontStyle: 'normal',     textDecoration: 'none',     margin: '0', }}
                                        > <span style={{ fontWeight: 'bold' }}>&nbsp;RESULT SUMMARY:</span>
                                        </p>
                                        <div className="" style={{     margin: '0',     padding: '0',     whiteSpace: 'nowrap',     width: '7.5 in',     paddingLeft: '3px' }}
                                            dangerouslySetInnerHTML={{ __html: item.Value }} />
                                    </div>
                                );
                            }
                            return null;
                        })}
                    </td>
                </tr>
                
                
                <tr>
                    <td colSpan={4} style={{ marginLeft: "18px", fontSize: "9pt", paddingLeft: '26px' }}>
                        <div
                            style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none' }} >
                            <p style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none' }}>
                                Results
                            </p>
                        </div>
                    </td>
                </tr>
                <tr >
                    <td colSpan={12} style={{ paddingLeft: '26px' }}>
                        <table style={{ borderCollapse: "collapse", width: '100%' }}>

                            <tr style={{ paddingLeft: "36px", fontSize: '9pt' }}>
                                <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '9pt' }}>
                                    Gene
                                </td>
                                <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '9pt' }}>
                                    LOCATION
                                </td>
                                <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '9pt' }}>
                                    Variant Coordinates
                                </td>
                                <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '9pt' }}>
                                    Zygosity
                                </td>
                                <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '9pt' }}>
                                    Variant Classification
                                </td>

                            </tr>
                            {investigationValuesBRCA && investigationValuesBRCA.length > 0 && investigationValuesBRCA.map((item, index) => (
                                (item.Gene && (item.Gene.includes("BRCA") || item.Gene.includes("brca"))) && (
                                    <tr key={index} style={{ height: "0.03125in", fontSize: '9pt' }}>
                                        <td style={{ border: "1px solid black", padding: "2pt", textAlign: "center", fontSize: '9pt', width: '12rem' }}>
                                            <div>
                                                <span dangerouslySetInnerHTML={{ __html: item.Gene }} />
                                            </div>
                                        </td>
                                        <td style={{ border: "1px solid black", padding: "2pt", textAlign: "center", fontSize: '9pt', width: '12rem' }}>
                                            <div style={{ color: "black" }}>
                                                <span dangerouslySetInnerHTML={{ __html: item.Location }} />
                                            </div>
                                        </td>
                                        <td style={{ border: "1px solid black", padding: "2pt", textAlign: "center", fontSize: '9pt', width: '12rem' }}>
                                            <div style={{ fontWeight: "normal" }}>
                                                <span dangerouslySetInnerHTML={{ __html: item.VariantCoordinates }} />
                                            </div>
                                        </td>
                                        <td style={{ border: "1px solid black", padding: "2pt", textAlign: "center", fontSize: '9pt', width: '12rem' }}>
                                            <div style={{ color: "#000000" }}>
                                                {item.Zygosity}
                                            </div>
                                        </td>
                                        <td style={{ border: "1px solid black", padding: "2pt", textAlign: "center", fontSize: '9pt', width: '12rem' }}>
                                            <div style={{  color: item.VariantClassifications === "Pathogenic" ? "red" : "#000000" }} >
                                                {item.VariantClassifications}
                                            </div>
                                        </td>

                                        {/* <td style={{ border: "1px solid black", padding: "2pt", textAlign: "center", fontSize: '9pt', width: '12rem' }}>
                                            <div style={{ color: "#000000" }}>
                                                {item.VariantClassifications}
                                            </div>
                                        </td> */}
                                    </tr>
                                )
                            ))}

                        </table>
                    </td>
                </tr>
                <tr>
                    <td colSpan={5} style={{ fontSize: "9pt", width: '1500%' }}>

                        {biologyValues && biologyValues.length > 0 && biologyValues.map((item, index) => {
                            if (item.Name && (item.Name.includes("INTERPRE") || item.Name.includes("Interpre"))) {
                                return (
                                    <tr style={{ fontSize: "9pt", width: '150%' }} key={index}>
                                        <td
                                            style={{ padding: '2pt', border: 'none', fontSize: "9pt", paddingLeft: '26px'
                                            }}
                                        >
                                            <div
                                                style={{ zIndex: 12, left: '6.57325in', width: '5.3068in', padding: '2pt', border: 'none'  }} >
                                                <p  style={{ textAlign: 'left', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }} >
                                                    <span style={{ fontWeight: 'bold' }}>INTERPRETATION:</span>{' '}
                                                    <div  className=""  style={{ width: '7.5in' }}  dangerouslySetInnerHTML={{ __html: item.Value }} />
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            }
                            return null;
                        })}

                    </td>
                </tr>
                <tr>
                    <td colSpan={6} style={{ paddingLeft: '26px', fontSize: "9pt" }}>
                        <div style={{paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none',  }} >
                            <p><strong>Test Description and Methodology</strong></p>
                            Germline mutations in BRCA1 and BRCA2 genes are identified by the Oncomine BRCA assay, which integrates Ion Ampliseq technology into a gene-specific, primer-based target enrichment process, enabling
                            sensitive variant detection of targeted sensitive variant detection of targeted genomic regions by Next Generation Sequencing *NGS). The assay detects
                            variants in BRCA1 and BRCA2  genes, including single nucleotide variants (SNVs), multi nucleotide variants (MNVs), short insertions and deletions (INDELS) and whole exon, multiple exon or entire gene aberrations. The test provides 100% exonic coverage within the entire coding sequence (average of 64 bases of flanking intronic regions into the introns upstream and downstream of each exon), superior uniformity, high reads and detects
                            5% and below minor-allele frequencies. The assay is based on targeted amplification by multiplex PCR of DNA ligated with barcode and adapters. The targeted amplified product is then amplified clonally with the help of emulsion PCR and sequenced using Ion S5 Sequencer.
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={6} style={{ paddingLeft: '26px', fontSize: '9pt' }}>
                        <div
                            style={{  paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none',  }}>
                            <p>
                                <strong>Analysis</strong>
                            </p>
                            <p>
                                Sequence data analysis with an alignment to the hg19 human reference genome (Genome Reference Consortium GRCh37) and variant annotation is performed using Ion Torrent Suite™ Software. Based on pathogenicity and causative effect, the variants are categorized as pathogenic, likely pathogenic, likely benign, benign, and Variant of uncertain significance. The classification of the variations is done based on American College of Medical Genetics guidelines for standard interpretation and reporting of sequence variations. Clinically significant mutations were identified by ClinVar database. Novel, unclassified variants or VUS were assessed using in silico pathogenicity prediction tools.
                            </p>
                            <p>
                                <strong>Disease / About BRCA</strong>
                            </p>
                            <p>
                                The BRCA1 and BRCA2 genes encode for proteins involved in tumor suppression. BRCA1- and BRCA2-associated hereditary breast and ovarian cancer (HBOC) is characterized by an increased risk for female and male breast cancer, ovarian cancer (including fallopian tube and primary peritoneal cancers), and to a lesser extent other cancers such as prostate cancer, pancreatic cancer, and melanoma primarily in individuals with a BRCA2 Pathogenic or likely pathogenic variants (P/LP). The risk of developing an associated cancer varies depending on whether HBOC is caused by a BRCA1 or BRCA2 pathogenic variant. BRCA1- and BRCA2-associated HBOC is inherited in an autosomal dominant manner in individuals with a BRCA1 or BRCA2 P/LP variants. BRCA1/2 P/LP variants can be highly penetrant, although the probability of cancer development in carriers of BRCA1/2 P/LP variants is variable and may depend on additional factors like epigenetic, environmental, or ethnicity.
                            </p>
                            <p>
                                BRCA gene testing is clinically recommended for breast cancer individuals diagnosed at &lt;50 years of age; to aid in systemic treatment decisions using PARP inhibitors for breast cancer in the metastatic setting; to aid in adjuvant treatment decisions with olaparib for high-risk HER2-negative breast cancer; histological findings of triple-negative breast cancer; synchronous or metachronous multiple primary breast cancers, lobular breast cancer with personal or family history of diffuse gastric cancer; any male individual affected with breast cancer; any individual having a first-degree relative tested positive for pathogenic or likely pathogenic variants in BRCA1/2 genes. To screen for founder pathogenic/likely pathogenic variants in BRCA1/2 may be offered to Ashkenazi Jewish ancestry individuals as early as age 18–25 years (NCCN Clinical Practice Guidelines in Oncology (NCCN Guidelines®: Genetic/Familial High-Risk Assessment: Breast, Ovarian, and Pancreatic, Version 2.2024 — September 27, 2023).
                            </p>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={6} style={{ paddingLeft: '26px', fontSize: "9pt" }}>
                        <div style={{paddingLeft: '2pt',paddingRight: '2pt',paddingTop: '2pt',paddingBottom: '2pt',border: 'none' }} >
                            <p><strong>Test Limitations :</strong></p>
                            <ul>
                                <li>
                                    The assay does not detect the presence of Large Deletions/Duplications, repeat expansions,Large Rearrangements/translocation in BRCA1 and BRCA2 gene.
                                </li>
                                <li>
                                    CNV’s (deletion/duplication) variants should be confirmed by Sanger sequencing to avoid false positive results.
                                </li>
                                <li>
                                    The assay does not detect the presence of Large Deletions/Duplications, repeat expansions,Large Rearrangements/translocation in BRCA1 and BRCA2 gene.
                                </li>
                                <li>
                                    CNV’s (deletion/duplication) variants should be confirmed by Sanger sequencing to avoid false positive results.
                                </li>
                                <li>
                                    CNV’s (deletion/duplication) variants should be confirmed by Sanger sequencing to avoid false positive results.
                                </li>
                                <li>
                                    Variants of unknown significance (VUS) are variants whose association with disease risk is unclear, due to paucity of the scientific information or evidence of the functionality and impact of the identified variant as underlying cause of the breast cancer.
                                </li>
                                <li>
                                    The reclassification of the VUS as pathogenic or benign needs extensive population genetic testing and family segregation studies to ascertain the role of the variants in cancer predisposition.
                                </li>
                                <li>
                                    Rare single nucleotide variant and large deletions may lead to false positive/false negative result
                                </li>
                                <li>
                                    Certain genetic variants may not be identified due to limitations in the NGS technology as certain genomic regions (GC rich regions, repeat sequences or sequence homology) affect the quality of sequencing.
                                </li>
                                <li>
                                    Despite all precautions taken during sample process, there is a small possibility that the results may be inaccurate due to preanalytical or technical error. Currently available data indicates that technical error rate for analysis involving DNA tests is between 1-3%.
                                </li>
                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={6} style={{ paddingLeft: '26px', fontSize: "9pt" }}>
                        <div style={{paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none' }} >
                            <p><strong>References:</strong></p>
                            <ul>
                                <li>
                                    Rehm HL et al. 2013. ACMG clinical laboratory standards for next-generation sequencing. Genet.Med. 15 (9):733-47 [PMID: 23887774].
                                </li>
                                <li>
                                    Carvalho MA, Marsillac SM, Karchin R, et al. (2007) Determination of cancer risk associated with germ line BRCA1 missense variants by functional analysis. Cancer Res. 2007 Feb 15;67(4):1494- 501 (PMID:17308087)
                                </li>
                                <li>
                                    Walsh T, Casadei S, Coats KH, et al. (2006) Spectrum of mutations in BRCA1, BRCA2, CHEK2, and TP53 in families at high risk of breast cancer. JAMA. 2006 Mar 22;295(12):1379-88 (PMID: 16551709)
                                </li>
                                <li>
                                    Wooster R, Bignell G, Lancaster J, et al. (1995) Identification of the breast cancer susceptibility gene BRCA2. Nature. 1995 Dec 21-28;378(6559):789-92 (PMID: 8524414)
                                </li>
                                <li>
                                    ClinVar: RCV000637552.1
                                </li>
                                <li>
                                    Richards S, Aziz N, Bale S et al. (2015) Standards and guidelines for the interpretation of sequence variants:a joint consensus recommendation of the American College of Medical Genetics and Genomics and the Association for Molecular Pathology. Genet Med. 2015;17(5):405-24.
                                </li>
                                <li>
                                    Singh J, Thota N, Singh S et al. (2018). Screening of over 1000 Indian patients with breast and/or ovarian cancer with a multi-gene panel: prevalence of BRCA1/2 and non-BRCA mutations. Breast Cancer Res Treat 2018;170(1):189-196.
                                </li>
                                <li>
                                    Mittal, A., Deo, S.V.S., Gogia, A. et al. Profile of Pathogenic Mutations and Evaluation of Germline Genetic Testing Criteria in Consecutive Breast Cancer Patients Treated at a North Indian Tertiary Care Center.Ann Surg Oncol 29, 1423–1432 (2022).
                                </li>
                                <li>
                                    Rajagopal, T., Seshachalam, A., Jothi, A. et al. Analysis of pathogenic variants in BRCA1 and BRCA2 genes using next-generation sequencing in women with triple negative breast cancer from South India. Mol Biol Rep 49, 3025–3032 (2022).
                                </li>

                            </ul>
                        </div>
                    </td>
                </tr>

                <tr>
                    <td colSpan={6} style={{ paddingLeft: '26px', fontSize: "9pt" }}>
                        <div style={{paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none' }}  >
                            <ul>

                                <li>
                                    LaDuca H, Polley EC, Yussuf A, Hoang L, Gutierrez S, Hart SN, Yadav S, Hu C, Na J, Goldgar DE, Fulk K,Smith LP, Horton C, Profato J, Pesaran T, Gau CL, Pronold M, Davis BT, Chao EC, Couch FJ, Dolinsky JS.A clinical guide to hereditary cancer panel testing: evaluation of gene-specific cancer associations and sensitivity of genetic testing criteria in a cohort of 165,000 high-risk patients.
                                </li>
                                <li>
                                    Sean, L.J.H., Funke, B., Carlston, C.M. et al. Diagnostic gene sequencing panels: from design to report—a technical standard of the American College of Medical Genetics and Genomics (ACMG).Genet Med 22, 453–461 (2020). https://doi.org/10.1038/s41436-019-0666-z
                                </li>
                                <li>
                                    NCCN Clinical Practice Guidelines in Oncology (NCCN Guidelines®: Genetic/Familial High-Risk Assessment: Breast, Ovarian, and Pancreatic, Version 2.2024 — September 27, 2023.
                                </li>

                            </ul>
                        </div>
                    </td>
                </tr>


            </Page >
        </>
    )
}
export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId),
        ]);
        let reportTemplate = []
        let TEMPLATE_ID = templateId
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [groupNameForFish, biologyValues, investigationValuesBRCA, ...imageSourceResponses] = await Promise.all([
                getCommonGroupNameForFish(pVisitId, orgId, TEMPLATE_ID, accession()),
                getmolecularbiologyvaluesforinoderable_NIPT(pVisitId, orgId, TEMPLATE_ID, accession()),
                getinvestigationvaluesBRCA(pVisitId, orgId, TEMPLATE_ID, accession()),
                ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = biologyValues.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, 4),
                getPendingListPendingItems(pVisitId, orgId),
                ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = [];

            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, groupNameForFish, biologyValues, investigationValuesBRCA, accessionNumbers, imageSourceResponses,departments, interpretationList, draftStatus, orgs, pendingList, nablData, stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], stationary: false } };
        }
        
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], stationary: false } };
        
    }
}