import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getMethodNameandSample } from "@/services/template31-services";
import { getRandDReportvaluesBRCA } from "@/services/template82-service";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 *
 * template No   : 82
 * template name : RandDBRCA1
 *
 */

const Template82 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, dataBRCAResults, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) => {

    return (
        <>
            {data && data.length > 0 && 
            <Page templateId={82} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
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
                    </tr>
                )}
                {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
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

                            <div style={{ zIndex: 12, left: '2.57325in', height: '0.19073in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                    {item.SampleDesc}

                                </p>
                            </div>
                        </td>
                    </tr>)}
                <tr style={{ height: '0.25971in', fontSize: "10pt" }} >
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

                        <div style={{ zIndex: 12, left: '2.57325in', height: '0.19073in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                            <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                BRCA2
                            </p>
                        </div>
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
                        </tr>
                )}

                <tr>
                    <td colSpan={4}>
                        <div style={{ width: "7.34618in", paddingLeft: "21px", paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                            <p>Sanger sequencing was performed to test for the presence of mutations in only exonic (coding region) variants and intronic variants up to 10bp on either side of the intron/exon boundary flanking splice sites of BRCA2 gene. Nomenclature for nucleotides is based on Human Genome Variation Society (HGVS).</p>
                            <p>Reference Sequence: NM_000059.3, NG_012772.3</p>
                            <p>Databases: Clinvar database (http://www.ncbi.nlm.nih.gov/clinvar) and BIC database (https://research.nhgri.nih.gov/bic)</p>
                        </div>
                    </td>
                </tr>
                {data && data.length > 0 && data.map((item, index) =>
                    (item.Name == 'Clinical Indication' || item.name == 'Results') &&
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
                                    {item.Name}
                                </p>
                            </div>

                            <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                    :
                                </p>
                            </div>

                            <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                                    {item.Value}

                                </p>
                            </div>

                        </td>
                    </tr>
                )}
                <tr>
                    <td style={{
                        padding: '2pt',
                        border: 'none',
                        fontWeight: 'bold',
                        fontSize: "10pt"
                    }} colSpan={4} className="d-flex">
                        <div style={{ width: "0.24447in" }}></div>
                        <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                            <p style={{ fontWeight: 'bold' }}>
                                Variant Identified
                            </p>
                        </div>

                    </td>
                </tr>
                {dataBRCAResults && dataBRCAResults.length > 0 && dataBRCAResults.map((item, index) =>
                    <tr key={index}>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: '10pt' }}>
                            <table style={{ width: '7.34618in', borderCollapse: 'collapse', marginTop: '5px' }}>
                                {/* <colgroup>
                                    <col style={{ width: '2.17622in' }} />
                                    <col style={{ width: '5.37566in' }} />
                                </colgroup> */}
                                <tbody>
                                    <tr style={{ height: '0.07275in' }}>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            <strong style={{ fontWeight: 'bold' }}>Location</strong>
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            <strong style={{ fontWeight: 'bold' }}>Nucleotide Change</strong>
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            <strong style={{ fontWeight: 'bold' }}>Protein Change</strong>
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            <strong style={{ fontWeight: 'bold' }}>Zygosity</strong>
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            <strong style={{ fontWeight: 'bold' }}>Disease </strong>
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            <strong style={{ fontWeight: 'bold' }}>Inheritance</strong>
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            <strong style={{ fontWeight: 'bold' }}>Variant  Classification</strong>
                                        </td>
                                    </tr>
                                    <tr style={{ height: '0.07275in' }}>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            {item.location}
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            {item.Nucleotidechange}
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            {item.Proteinchange}
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            {item.Zygosity}
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            {item.Disease}
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            {item.Inheritance}
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            {item.VariantClassification}
                                        </td>
                                    </tr>

                                </tbody>
                            </table>

                        </td>
                    </tr>
                )}
                {data && data.length > 0 && data.map((item, index) =>
                    (item.Name != 'Clinical Indication' || item.name != 'Results') &&
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                            <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '', padding: '2pt', border: 'none' }}>
                                <p style={{ fontWeight: 'bold' }}>
                                    {item.Name} :
                                </p>
                            </div>

                        </td>
                    </tr>
                )}
                {data && data.length > 0 && data.map((item, index) =>
                    (item.Name != 'Clinical Indication' || item.name != 'Results') &&
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}></div>
                            <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '', padding: '2pt', border: 'none' }}>
                                <p style={{ fontWeight: 'bold' }}>
                                    {item.Value}
                                </p>
                            </div>

                        </td>
                    </tr>
                )}

                <tr>
                    <td style={{
                        padding: '2pt',
                        border: 'none',
                        fontWeight: 'bold',
                        fontSize: "10pt"
                    }} colSpan={4} className="d-flex">
                        <div style={{ width: "0.24447in" }}></div>
                        <div style={{ width: '', padding: '2pt', paddingLeft: '8pt', border: 'none' }}>
                            <p style={{ fontWeight: 'bold' }}>
                                *Genetic test results are reported based on the recommendations of American College of Medical Genetics (Richards CS et al., Genet Med, 2015), as described below:
                            </p>
                        </div>

                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px', fontSize: '10pt' }}>
                        <table style={{ width: '7.34618in', borderCollapse: 'collapse', marginTop: '5px' }}>
                            <colgroup>
                                <col style={{ width: '1.5in' }} />
                                {/* <col style={{ width: '5.7566in' }} /> */}
                            </colgroup>
                            <tbody>
                                <tr style={{ height: '0.07275in' }}>
                                    <td style={{ border: '1px solid', padding: '2pt' }}>
                                        Variant
                                    </td>
                                    <td style={{ border: '1px solid', padding: '2pt' }}>
                                        A change in a gene. This could be disease causing (pathogenic) or not disease causing (benign).
                                    </td>
                                </tr>
                                <tr style={{ height: '0.07275in' }}>
                                    <td style={{ border: '1px solid', padding: '2pt' }}>
                                        Pathogenic
                                    </td>
                                    <td style={{ border: '1px solid', padding: '2pt' }}>
                                        A disease causing variation in a gene which can explain the patient’s symptoms has been detected. This usually means that a suspected disorder for which testing had been requested has been confirmed.                                        </td>
                                </tr>
                                <tr style={{ height: '0.07275in' }}>
                                    <td style={{ border: '1px solid', padding: '2pt' }}>
                                        Likely Pathogenic
                                    </td>
                                    <td style={{ border: '1px solid', padding: '2pt' }}>
                                        A variant which is very likely to contribute to the development of disease however, the scientific evidence is currently insufficient to prove this conclusively. Additional evidence is expected to confirm this assertion of pathogenicity.                                        </td>
                                </tr>
                                <tr style={{ height: '0.07275in' }}>
                                    <td style={{ border: '1px solid', padding: '2pt' }}>
                                        Benign
                                    </td>
                                    <td style={{ border: '1px solid', padding: '2pt' }}>
                                        A variant which is known not to be responsible for disease has been detected. Generally no further action is warranted on such variants when detected.                                        </td>
                                </tr>
                                <tr style={{ height: '0.07275in' }}>
                                    <td style={{ border: '1px solid', padding: '2pt' }}>
                                        Likely Benign
                                    </td>
                                    <td style={{ border: '1px solid', padding: '2pt' }}>
                                        A variant is not expected to have a major effect on disease however; the scientific evidence is currently insufficient to prove this conclusively. Additional evidence is expected to confirm this assertion.                                        </td>
                                </tr>
                                <tr style={{ height: '0.07275in' }}>
                                    <td style={{ border: '1px solid', padding: '2pt' }}>
                                        Uncertain Significance
                                    </td>
                                    <td style={{ border: '1px solid', padding: '2pt' }}>
                                        A variant has been detected, but it is difficult to classify it as either pathogenic (disease causing) or benign (nondisease causing) based on current available scientific evidence. Further testing of the patient or family members as recommended by your clinician may be needed. We recommend periodic review of this report on an annual basis, to determine change in pathogenicity status of
                                        reported mutation in the future as new research comes to light and availability of scientific evidence.                                        </td>
                                </tr>
                            </tbody>
                        </table>

                    </td>
                </tr>
                <tr>
                    <td style={{
                        padding: '2pt',
                        border: 'none',
                        fontWeight: 'bold',
                        fontSize: "10pt"
                    }} colSpan={4} className="d-flex">
                        <div style={{ width: "0.24447in" }}></div>
                        <div style={{ width: '', padding: '2pt', paddingLeft: '12pt', border: 'none' }}>
                            <p style={{ fontWeight: 'bold' }}>
                            Pre and Post Test Genetic Counseling are recommended for the patient and family members. Appropriate genetic counseling helps members to make informed decisions, can improve their knowledge and perception of their risk for breast and ovarian cancer and reduce anxiety.
                            </p>
                        </div>

                    </td>
                </tr>
                <tr>
                    <td colSpan={4}>
                        <div style={{ width: "7.34618in", paddingLeft: "21px", paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>

                            <p>
                                <strong>Clinical Background and Significance:</strong>
                            </p>
                            <ul>
                                <li>In 5% to 10% of breast cancer cases, there is a strong family history which includes multiple affected family members, multiple primary breast cancers in the same individual or prevalence of both breast and ovarian cancer in the same individual or family.</li>
                                <li>Predisposition to breast cancer and ovarian cancer has been related to mutations found in the BRCA1 (Breast Cancer 1, early onset) and BRCA 2 (Breast Cancer 2, early onset) genes. </li>
                                <li>A woman with a BRCA1 gene mutation has a 50-85% lifetime chance of developing breast cancer, and a 20-40% chance of developing ovarian cancer in her lifetime. There may also be a slightly increased chance of developing other cancers. In comparison, women in the general population have a 10-12% lifetime risk for breast cancer and 1-2% lifetime risk for ovarian cancer.</li>
                                <li>Men who carry a BRCA1 gene mutation may have a slightly increased risk for breast and prostate cancers, although these risks are not well defined.</li>
                                <li>Both men and women with a BRCA1 or BRCA2 gene mutation have a 50% (1 in 2) chance of passing it on to each of their children. There is no evidence that being born with a BRCA1 or BRCA2 gene mutation increases the risk for childhood cancers.</li>
                                <li>Testing was performed because of a family history of cancer; it is often useful to first test an affected family member. Identification of a specific gene mutation in this family would lead to more direct testing of at risk individuals.</li>
                                <li>Genetic testing for mutations in BRCA1 and BRCA2 is used to determine if an asymptomatic individual has an increased susceptibility for breast and ovarian cancer, or whether the cancer in an affected individual is due to a strong genetic factor. </li>
                                <li>It is strongly recommended by the National Comprehensive Care Network (NCCN) that it is best to consider testing of an affected family member first, especially a family member with early-onset, bilateral disease or multiple primaries because that individual is likely to test positive. </li>
                                <li>Genetic testing for BRCA1 and BRCA2 mutations is used to assist clinicians in determining whether a patient is at risk for developing primary or recurrent breast or ovarian cancer and can aid in the medical or surgical management or ongoing surveillance (e.g., more frequent mammography, prophylactic mastectomy, and/or oophorectomy, tamoxifen therapy).</li>
                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4}>
                        <div style={{ width: "7.34618in", paddingLeft: "21px", paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>

                            <p>
                                <strong>Limitation of the Assay:</strong>
                            </p>
                            <p>
                            Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due selection of inappropriate specimens and contamination during specimen collection.
                            </p>
                            <p>
                            The assay does not detect for presence of Large Rearrangements in BRCA1 gene.
                            </p>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4}>
                        <div style={{ width: "7.34618in", paddingLeft: "21px", paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>

                            <p>
                                <strong>References:</strong>
                            </p>
                            <ul>
                                <li>Sue Richards et al; Genetics in Medicine (2015) 17, 405–423</li>
                                <li>Lindor et al; Oncologist. 2013 May; 18(5): 518–524.</li>
                                <li>Juwle et al., 2012, Med Oncol, Vol. 29, pp 3272-3281</li>
                                <li>Hansa et al., 2012,  Asian Pacific J Cancer Prev, 13 (11), 5871-5874</li>
                                <li>Lowry et al., 2012, Cancer; 118:2021-30</li>
                                <li>Hall et al., 2010, Cancer Prev Res; 3: </li>
                            </ul>
                        </div>
                    </td>
                </tr>


            </Page >
            }


        </>
    );
};

export default Template82;

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes,templateId } = context.query
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [groupNameForFish, methodNameAndSample, dataBRCAResults, data, ...imageSourceResponses] = await Promise.all([getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getMethodNameandSample(pVisitId, orgId, templateId, accession()), getResultsBRCA(pVisitId, orgId, templateId, accession()), getRandDReportvaluesBRCA(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);


            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const uniqueIds = new Set();
            const interpretation = data.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.Groupid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.Groupid, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 49), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, methodNameAndSample, groupNameForFish, orgId, patientDetails, barcode, dataBRCAResults, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };

        } else {
            return {
                props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], dataBRCAResults: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
            }
        }
    } catch (e) {
        return {
            props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], dataBRCAResults: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
        };
    }
}
