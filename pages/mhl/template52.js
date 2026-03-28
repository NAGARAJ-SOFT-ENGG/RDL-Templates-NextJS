import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getRandDReportvalues } from "@/services/template49-services";
import { getMethodNameandSample } from "@/services/template83-services";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 * 
 * template No   : 52
 * template name : T1608
 * 
 */

const Template52 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image, stationary }) => {

    return (
        <>
        {data && data.length > 0 &&
            <Page templateId={52} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}>{item.IsNabl == 1 && <Nabl item={item} />}</div>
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
                    <td colSpan={4} style={{ paddingLeft: "30px" }}>
                        <div className="fw-bold py-2" style={{ fontSize: "10pt" }}> Results</div>
                    </td>
                </tr>

                <tr>
                    <td style={{ paddingLeft: "30px" }}>
                        <table style={{ width: '100%', border: 'none', height: '0.26in' }}>
                            {data && data.length > 0 && (
                                <>
                                    <thead>
                                        <tr style={{ height: '0.26in', fontSize: "10pt" }}>
                                            {data.map((item, index) => (
                                                <th
                                                    key={index}
                                                    style={{ width: '50%', border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}
                                                >
                                                    {item.NAME}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            {data.map((item, index) => (
                                                <td
                                                    key={index}
                                                    style={{ width: '50%', border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}
                                                >
                                                    {item.Value}
                                                </td>
                                            ))}
                                        </tr>
                                    </tbody>
                                </>
                            )}
                        </table>
                    </td>
                </tr>
                {data && data.length > 0 && data.map((item, index) =>
                    item.MedicalRemarks && item.MedicalRemarks.trim() != "" &&
                    <tr key={index} style={{ fontSize: "10pt" }}>
                        <td style={{ paddingLeft: '30px' }} className="pt-1">
                            <div dangerouslySetInnerHTML={{ __html: `<b>Comments :</b> ${item.MedicalRemarks}` }} />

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
                                <li className="py-1">
                                    A “Not Detected” report indicates presence of all the screened exons.                                  </li>
                                <li className="pt-1">
                                    A “Detected” report indicates deletion of one or more exons of Dystrophin gene.
                                </li>
                            </ul>

                        </div>
                        <p style={{ fontSize: "10pt" }}>The assay detects deletions in 18 exons of the dystrophin gene using two sets of primers (Begg’s and Chamberlain’s set) flanking exons pm-3-4-6-8-12-13-16-17-19-43-44-45-46-47-50-51-52-60 that include the major hot spot of the dystrophin gene and comprises of 60-65% of all DMD cases.</p>
                        <p style={{ fontSize: "10pt" }}>
                            This test does not detect large duplications, small deletions or insertions, point mutations, or splicing mutations. A negative test result therefore does not rule out a diagnosis of Duchenne or Becker muscular dystrophy.</p>
                    </td>
                </tr>

                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt" }} className="w-100" >
                        <div
                            className="w-100"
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
                                    Duchenne and Becker muscular dystrophy (DMD and BMD) is the most frequent neuromuscular disease in humans (1/3500 male newborn).  It results due to defects in the dystrophin gene located on Xp21.                                </li>
                                <li>
                                    DMD and BMD are characterized by an X-linked pattern of inheritance, thus affecting mainly males. However, they have also been occasionally reported in females, in cases of skewed X-inactivation or X chromosome abnormalities.                                </li>
                                <li>
                                    Affected males have difficulty walking, an abnormal gait and severe limb weakness. Most are wheelchair-bound by age 7 or 8 and die by their early twenties due to respiratory or cardiac complications.
                                </li>
                                <li>
                                    Large deletions are the most common type of mutations in the DMD gene, accounting for up to ~65% of DMD cases, while duplications contribute to around 6-10% of the cases. Small insertions, deletions, point mutations and splicing defects, account for the remaining 25-30% of DMD cases.                                </li>
                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt" }} colSpan={4}  >
                        <div
                            className="w-100"
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <strong>Indications for Testing :</strong>
                            <p className="py-2">This test is indicated for males with a clinical diagnosis or symptoms of Duchenne or Becker muscular dystrophy.</p>

                        </div>
                    </td>
                </tr>
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt" }} colSpan={4}>
                        <div
                            className="w-100"
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <strong>Note:</strong>
                            <p className="py-2">This test has been developed and its performance is validated at Metropolis Healthcare Ltd.</p>

                        </div>
                    </td>
                </tr>
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt" }} colSpan={4}>
                        <div
                            className="w-100"
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <strong>Limitation of the Assay:</strong>
                            <p className="py-2">Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due selection of inappropriate specimens and contamination during specimen collection.</p>

                        </div>
                    </td>
                </tr>
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt" }} colSpan={4}>
                        <div
                            className="w-100"
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong>Reference:</strong></p>
                            <ul>
                                <li>Dastur et al., 2011, Neurology India, Vol.59, Issue64, pp 803-809</li>
                                <li>Sherif et al.,  2007; Acta Myologica XXVI; p. 147-152</li>
                                <li>Verma et al., 2012, Indian J Hum Genet., 18(1): 91–94</li>
                            </ul>
                        </div>

                    </td>
                </tr>


            </Page>}


        </>
    );
};

export default Template52;

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query
        const [ patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];

        if (accession().length > 0) {

            let [data, groupNameForFish, methodNameAndSample, ...imageSourceResponses] = await Promise.all([getRandDReportvalues(pVisitId, orgId, templateId, accession()), getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getMethodNameandSample(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
           
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const uniqueIds = new Set();
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 52), getPendingListPendingItems(pVisitId, orgId),])
            let image = handleImage(stationary, orgs)
            let grouped = data.reduce((acc, item) => {
                const key = `${item.Name}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            data = Object.values(grouped).flat().sort((a) => {
                if (a.Name) {
                    return a.Name ;
                }
            })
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
