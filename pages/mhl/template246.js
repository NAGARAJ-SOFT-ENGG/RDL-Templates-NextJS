import { PageWithoutTable } from "@/components/mhl/pageWithoutTable"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getMethodNameandSample, getCommonGroupNameForFish } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getValuesforNonPathology, getmolecularbiologyvaluesforinoderable_NIPT } from "@/services/template246-service";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { handleImage } from "@/utils/utils"
import { Nabl } from "@/components/mhl/Nabl"
import React from "react"
import { Page } from "@/components/mhl/page";



/**
 * 
 * template No   : 246
 * template name : InvestigationValuesNonPathology_Histo
 * 
 */

let TEMPLATE_ID = 246;

export default function template246({ pVisitId, patientDetails, barcode, imageSource, draftStatus, orgs, nablData, image, stationary, groupNameForFish, nonPathology, biologyValues }) {

    return (
        <>
            <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                <tr>
                    <td colSpan={4}>
                        <table>
                            {groupNameForFish && groupNameForFish?.length > 0 && groupNameForFish.map((item, index) => (
                                <tr key={index} style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '2pt', width: '0.24447in', fontSize: '11pt' }}>
                                        {item?.IsNabl == 1 ?<Nabl item={item} /> : <div style={{width: '0.24447in'}}/>}
                                    </td>
                                    <td
                                        style={{
                                            padding: '2pt',
                                            verticalAlign: 'middle', 
                                            fontSize: '11pt', 
                                            width: '100%' 
                                        }}
                                        colSpan={5}
                                    >
                                        <strong>
                                            <div
                                                className="top-header"
                                                dangerouslySetInnerHTML={{ __html: `${item.NAME}` }}
                                            />
                                        </strong>
                                    </td>
                                </tr>
                            ))}
                        </table>
                    </td>
                </tr>

                <tr>
                    <td colSpan={12} style={{ paddingLeft: '60px' }}>
                        <table style={{ border: '1px solid', width: '90%' }} >
                            {biologyValues && biologyValues.length > 0 && biologyValues
                                .filter(item => item.Type == "A" && !item.Name.includes("MICROSCOPY"))
                                .map((item, index) => (
                                    <tr key={index} style={{ height: '0.23489in', fontSize: '10pt' }}>
                                        <td style={{ padding: '2pt', width: '0.14447in' }} colSpan={1}>
                                            <Nabl item={item} />
                                        </td>
                                        <td style={{ padding: '2pt', paddingTop: '5pt', width: '17rem', paddingLeft: '15px' }} colSpan={1}>
                                            <strong>
                                                <div className="" dangerouslySetInnerHTML={{ __html: `${item.Name}` }} />
                                            </strong>
                                        </td>
                                        <td style={{ padding: '2pt', paddingTop: '5pt' }} colSpan={1}>
                                            <div className="" dangerouslySetInnerHTML={{ __html: `: &nbsp; ${item.Value}` }} />
                                        </td>
                                    </tr>
                                ))}
                        </table>
                    </td>
                </tr>

                <tr>
                    <td colSpan={12} style={{ paddingLeft: '60px' }}>
                        <table style={{ width: '90%' }} >
                            {biologyValues && biologyValues.length > 0 && biologyValues
                                .filter(item => item.Type == "B" && !item.Name.includes("MICROSCOPY"))
                                .map((item, index) => (
                                    <tr key={index} style={{ height: '0.23489in', fontSize: '10pt' }}>
                                        <td style={{ padding: '2pt', verticalAlign: 'top', paddingLeft: '28px' }} colSpan={1}>
                                            <strong>
                                                <div
                                                    style={{ width: '16rem' }}
                                                    dangerouslySetInnerHTML={{ __html: `${item.Name}` }}
                                                />
                                            </strong>
                                        </td>
                                        <td style={{ padding: '2pt', paddingTop: '5pt', verticalAlign: 'top' }} colSpan={1}>
                                            :&nbsp;
                                        </td>
                                        <td style={{ padding: '2pt', paddingTop: '5pt' }} colSpan={1}>
                                            <div
                                                dangerouslySetInnerHTML={{ __html: `${item.Value}` }}
                                            />
                                        </td>
                                    </tr>
                                ))}
                        </table>
                    </td>
                </tr>


                <tr>
                    <td colSpan={5}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td style={{ padding: '2pt', width: '0.24447in' }}></td>
                                    <td style={{ padding: '2pt', paddingTop: '10pt' }} colSpan={5}>
                                        <strong>
                                            <u>GEBOES SCORING SYSTEM</u>
                                        </strong>
                                    </td>
                                </tr>
                                <tr style={{ height: "0.03125in", fontSize: '10pt' }}>
                                    <td style={{ padding: '2pt', width: '0.24447in', fontSize: '10pt' }}></td>
                                    <td style={{ border: "1px solid black", fontWeight: 'bold', backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '10pt' }}>
                                        Geboes Scoring System
                                    </td>
                                    <td style={{ border: "1px solid black", fontWeight: 'bold', backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '10pt' }}>
                                        Histopathologist<br /> Interpretation
                                    </td>
                                    <td style={{ border: "1px solid black", fontWeight: 'bold', backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '10pt' }}>
                                        Categorical <br />Geboes
                                    </td>
                                    <td style={{ border: "1px solid black", fontWeight: 'bold', backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '10pt' }}>
                                        Continuous<br /> Geboes
                                    </td>
                                </tr>
                            </thead>
                            <tbody>
                                {nonPathology && nonPathology.length > 0 && nonPathology.map((item, index) => (
                                    item.NAME && !item.NAME.includes("GEBOES SCORING SYSTEM") ? null : (
                                        <tr key={index} style={{ height: '0.03125in', fontSize: '10pt' }}>
                                            <td style={{ padding: '2pt', width: '0.24447in', fontSize: '10pt' }}></td>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'left', fontSize: '10pt' }}>
                                                <div dangerouslySetInnerHTML={{ __html: item.Attribute }} />
                                            </td>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center', fontSize: '10pt' }}>
                                                <div dangerouslySetInnerHTML={{ __html: item.Component }} />
                                            </td>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center', fontSize: '10pt' }}>
                                                <div dangerouslySetInnerHTML={{ __html: item.Component1 }} />
                                            </td>
                                            <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center', fontSize: '10pt' }}>
                                                <div dangerouslySetInnerHTML={{ __html: item.Component2 }} />
                                            </td>
                                        </tr>
                                    )
                                ))}
                            </tbody>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px' }}>
                        <table>
                            <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                <td style={{ padding: '2pt', width: '0.24447in', fontSize: '10pt' }}>
                                </td>
                                <td style={{ padding: '2pt', fontSize: '10pt', paddingTop: '10pt', fontSize: '10pt' }} colSpan={5} >
                                    <strong>
                                        <u>
                                            Robarts Histopathology Index (Final Regression model)
                                        </u>
                                    </strong>
                                </td>
                            </tr>


                            <tr style={{ paddingLeft: "36px", fontSize: '10pt' }}>
                                <td style={{ padding: '2pt', width: '0.24447in', fontSize: '10pt' }}></td>
                                <td style={{ border: "1px solid black", fontWeight: 'bold', backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '10pt', width: '30%' }} >
                                    RHI Parameters
                                </td>
                                <td style={{ border: "1px solid black", fontWeight: 'bold', backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '10pt', width: '30%' }} >
                                    Histopathologist Opinion
                                </td>
                            </tr>

                            {nonPathology && nonPathology.length > 0 && nonPathology.map((item, index) => (
                                item.NAME && !item.NAME.includes("ROBERTS HISTOPATHOLOGY INDEX") ? null : (
                                    <tr key={index} style={{ height: "0.03125in", fontSize: '10pt' }}>
                                        <td style={{ padding: '2pt', width: '0.24447in', fontSize: '10pt' }}></td>
                                        <td style={{ border: "1px solid black", padding: "2pt", textAlign: "left", fontSize: '10pt', whiteSpace: 'nowrap', width: '50%' }} >
                                            <div dangerouslySetInnerHTML={{ __html: item.Attribute }} />
                                        </td>
                                        <td style={{ border: "1px solid black", padding: "2pt", textAlign: "center", fontSize: '10pt', width: '50%' }} >
                                            <div style={{ fontWeight: "normal" }}>
                                                <span dangerouslySetInnerHTML={{ __html: item.Component }} />
                                            </div>
                                        </td>
                                    </tr>
                                )
                            ))}
                        </table>
                    </td>
                </tr>


                <tr>
                    <td colSpan={5}>
                        <table>
                            {biologyValues && biologyValues.length > 0 && biologyValues
                                .filter(item => item.Type === "C")
                                .map((item, index) => (
                                    <React.Fragment key={index}>
                                        <tr
                                            style={{
                                                height: '0.23489in',
                                                fontSize: '10pt',
                                                marginLeft: '20px',
                                            }}
                                        >
                                            <td style={{ padding: '2pt', paddingTop: '5pt' }} colSpan={2}>
                                                <strong>
                                                    <u>
                                                        <div
                                                            style={{ width: '19.7rem', marginLeft: '20px' }}
                                                            dangerouslySetInnerHTML={{ __html: `${item.Name}` }}
                                                        />
                                                    </u>
                                                </strong>

                                            </td>
                                        </tr>
                                        <tr
                                            style={{
                                                height: '0.23489in',
                                                fontSize: '10pt',
                                                marginLeft: '20px',
                                            }}
                                        >
                                            <td style={{ padding: '2pt', paddingTop: '5pt' }} colSpan={2}>
                                                <div
                                                    style={{ marginLeft: '20px' }}
                                                    dangerouslySetInnerHTML={{ __html: `${item.Value}` }}
                                                />
                                            </td>
                                        </tr>
                                    </React.Fragment>
                                ))}
                        </table>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4}>
                        <table>

                            <tr style={{ height: '0.23489in', fontSize: '10pt' }}>
                                <td style={{ padding: '2pt', width: '0.24447in', fontSize: '10pt' }}>
                                </td>
                                <td style={{ padding: '2pt' }} colSpan={5} >
                                    <strong>

                                        References

                                    </strong>
                                </td>
                            </tr>
                            <tr style={{ fontSize: '10pt' }}>
                                <td></td>
                                <td colSpan={5}>
                                    <ul>
                                        <li>
                                            RHI (Robarts Histopathology index) = 1 x chronic inflammatory cell infiltrate + 2 x Lamina
                                            propria neutrophils +3 x neutrophils in epithelium +5 x erosions or ulceration
                                        </li>
                                        <li>
                                            Marchal-Bressenot A, Salleron J, Boulagnon-Rombi C, et al. Develoopment  and validation of the Nancy histological index for UC. Gut.2017;66:43-49.
                                        </li>
                                        <li>
                                            Pai RK, Jairath V, Vanse Casteele N, et al. The emerging role of histologic disease activity assessment in ulcerative colitis.Gastrointerest Endosc. 2018:88:887-898.
                                        </li>
                                        <li>
                                            Mosli MH, et al. Gut 2015 ; 0:1-9, doi 10.1136/gutinl– 2015-310393
                                        </li>
                                        <li>https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8880199/pdf/jcm-11-00939.pdf

                                        </li>
                                    </ul>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>

            </Page>
        </>
    )
}
export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId),
        ]);
        let reportTemplate = []
        let accession = () => accessionNumber
        TEMPLATE_ID = templateId
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [groupNameForFish, methodName, nonPathology, biologyValues, ...imageSourceResponses] = await Promise.all([
                getCommonGroupNameForFish(pVisitId, orgId, TEMPLATE_ID, accession()),
                getMethodNameandSample(pVisitId, orgId, TEMPLATE_ID, accession()),
                getValuesforNonPathology(pVisitId, orgId, TEMPLATE_ID, accession()),
                getmolecularbiologyvaluesforinoderable_NIPT(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = nonPathology.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, 4),
                getPendingListPendingItems(pVisitId, orgId),
                ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = []
            let image = handleImage(stationary, orgs)

            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, groupNameForFish, methodName, nonPathology, biologyValues, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}