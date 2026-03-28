import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getFlowCytoPanelDataset1 } from "@/services/flow-cyto-panel";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getCulturePendingInv, getInvestigationValuesReportForMicroScopy, getSensitivityReportV2, getStatinReportV2, getSubDataset1 } from "@/services/sub-microbiology1";
import { getDataset3 } from "@/services/sub-molbiotest2";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 *
 * template No   : 97
 * template name : FlowCytoPNH
 *
 */

export default function Template97({ pVisitId, orgId, requiredData, patientDetails, barcode, flowCytoDataset1, commonGroupNameForFish, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, dataset1, dataset3, stain, culture, sensitivity, microscopy, stationary }) {




    return (
        <Page noHeader stationary={stationary} templateId={97} data={patientDetails[0]} imageData={orgs} orgs={orgs} nablData={nablData} barcode={barcode} image={""} pVisitId={pVisitId} inv={imageSource} draftStatus={draftStatus} bgImage={image}>

            {/* table */}

            {commonGroupNameForFish && commonGroupNameForFish.length > 0 && <tr style={{ fontSize: '10pt' }}>
                <td colSpan={4}>
                    <table>
                        <thead>
                            <tr>
                                <th></th>
                                <th style={{ width: '4.77969in' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {commonGroupNameForFish && commonGroupNameForFish.length > 0 && commonGroupNameForFish.map((item, index) =>
                                <React.Fragment key={index}>
                                    <tr style={{ height: '0.23941in' }}>
                                        <td style={{ border: 'none', }}>
                                            {item.IsNabl == 1 ?
                                                <Nabl item={item} />:<div style={{width:'0.24447in'}}></div>}

                                        </td>
                                        <td style={{ border: 'none', padding: '2pt' }}>
                                            {/* Textbox with centered bold text */}
                                            <span
                                            className="top-header"
                                                style={{
                                                    fontWeight: 'bold',
                                                    display: 'block',
                                                }}
                                                dangerouslySetInnerHTML={{ __html: item?.NAME }}
                                            />
                                        </td>
                                    </tr>
                                </React.Fragment>)}

                        </tbody>
                    </table>
                </td>
            </tr>}

            {/* table */}
            {flowCytoDataset1 && flowCytoDataset1.length > 0 && <tr style={{ fontSize: '10pt' }}>
                <td colSpan={4}>
                    <table>
                        <thead>
                            <tr>
                                <th style={{ width: '0.24447in' }}></th>
                                <th style={{ width: '2.19534in' }}></th>
                                <th style={{ width: '2.53479in' }}></th>
                                <th style={{ width: '2.05413in' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            <>
                                <tr style={{ height: '0.03125in' }}>
                                    <td style={{ border: '1px solid ', backgroundColor: 'white', borderTop: 'none', borderLeft: 'none', borderBottom: 'none' }}>
                                        {/* <span style={{ fontWeight: 'bold' }} dangerouslySetInnerHTML={{ __html: item?.Textbox15 }} /> */}
                                    </td>
                                    <td style={{ border: '1px solid', textAlign: 'center', }}>
                                        <div style={{ fontWeight: 'bold', padding: '4pt 2pt', }} dangerouslySetInnerHTML={{ __html: 'Cell Type' }} />
                                    </td>
                                    <td style={{ border: '1px solid', textAlign: 'center' }}>
                                        <div style={{ fontWeight: 'bold', padding: '4pt 2pt' }} dangerouslySetInnerHTML={{ __html: 'Type of Deficiency' }} />
                                    </td>
                                    <td style={{ border: '1px solid', textAlign: 'center' }}>
                                        <div style={{ fontWeight: 'bold', padding: '4pt 2pt' }} dangerouslySetInnerHTML={{ __html: 'Result' }} />
                                    </td>
                                </tr>

                                {flowCytoDataset1 && flowCytoDataset1.length > 0 && flowCytoDataset1.map((item, index) =>
                                    <React.Fragment key={index}>
                                        {item?.OutputInvestigationCode == 'PNH' ? null :
                                            <>{!item.Name.includes("<B>") &&
                                                <tr style={{ height: '0.23577in' }}>
                                                    <td style={{ border: 'none' }}>
                                                        {(item.IsNabl != 1 || item.IsNabl == null) ? <span></span> :
                                                            <img
                                                                src={item?.Paths}
                                                                alt=""
                                                                style={{ width: '0.24447in', height: '0.23214in', marginTop: '0.00363in', objectFit: 'scale-down' }}
                                                            />}
                                                    </td>
                                                    <td style={{ border: 'solid 1px', borderLeft: '1pt solid black', verticalAlign: 'middle', padding: '5pt 2pt' }}>
                                                        <span style={{ textAlign: 'left' }} dangerouslySetInnerHTML={{ __html: item?.Name }} />
                                                    </td>
                                                    <td style={{ border: 'solid 1px', verticalAlign: 'middle', padding: '5pt 2pt' }}>
                                                    <span style={{ textAlign: 'left' }} dangerouslySetInnerHTML={{ __html: item?.Notes }} />
                                                    </td>
                                                    <td style={{ border: 'solid 1px', verticalAlign: 'middle', padding: '5pt 2pt', textAlign: 'center', }}>
                                                        <div dangerouslySetInnerHTML={{ __html: `${item?.Result} ${item?.Units}` }} />
                                                    </td>
                                                </tr>
                                            }
                                            </>
                                        }
                                    </React.Fragment>)}

                            </>
                        </tbody>
                    </table>
                </td>
            </tr>}

            {/* table */}
            {flowCytoDataset1 && flowCytoDataset1.length > 0 && <tr style={{ fontSize: '10pt' }}>
                <td colSpan={4} style={{paddingLeft:"22px", paddingTop:"8px"}}>
                    <table >
                        {/* <thead>
                            <tr>
                                <th style={{ width: '0.24447in' }}></th>
                                <th style={{ width: '2.4223in' }}></th>
                                <th style={{ width: '2.4223in' }}></th>
                                <th style={{ width: '0.9848in' }}></th>
                            </tr>
                        </thead> */}
                        <tbody>
                            {flowCytoDataset1 && flowCytoDataset1.length > 0 && flowCytoDataset1.map((item, index) =>
                                <React.Fragment key={index}>
                                    {item?.OutputInvestigationCode == 'PNH' &&
                                        <tr style={{ height: '0.23577in' }}>
                                            <td style={{ border: 'none' }}>
                                                {(item.IsNabl != 1 || item.IsNabl == null) ? <span></span> :
                                                    <img
                                                        src={item?.Paths}
                                                        alt=""
                                                        style={{ width: '0.24447in', height: '0.23214in', marginTop: '0.00363in', objectFit: 'scale-down' }}
                                                    />}
                                            </td>
                                            <td colSpan="3" style={{ border: 'none', padding: '2pt' }}>
                                                <span
                                                    style={{ fontWeight: 'bold' }}
                                                    dangerouslySetInnerHTML={{ __html: `${(item?.Name)}` }}
                                                />
                                            </td>

                                        </tr>}

                                    {item?.OutputInvestigationCode == 'PNH' &&
                                        <tr style={{ height: '0.03125in' }}>
                                            <td style={{ border: 'none', padding: '2pt' }}>
                                                {/* <span dangerouslySetInnerHTML={{ __html: item?.Textbox9 }} /> */}
                                            </td>
                                            <td colSpan="4" style={{ border: 'none', padding: '2pt' }}>
                                                <span dangerouslySetInnerHTML={{ __html: item?.Result }} />
                                            </td>

                                        </tr>}
                                </React.Fragment>)}
                        </tbody>
                    </table>
                </td>
            </tr>}

            {/* tabularmulticolumn */}
            {flowCytoDataset1 && flowCytoDataset1.length > 0 && flowCytoDataset1.reduce((acc, current) => {
                if (!acc.some(item => item.RootGroupID === current.RootGroupID)) {
                    acc.push(current);
                }
                return acc;
            }, []).map((item, index) =>
                <TabluarInterpretationMultiColumnNew  key={index} colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.grpId == item.RootGroupID))} />
            )}
        </Page>
    )
}


export async function getServerSideProps(context) {

    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        const [ patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ]);
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [commonGroupNameForFish, flowCytoDataset1, ...imageSourceResponses] = await Promise.all([getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getFlowCytoPanelDataset1(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            const groupIds = commonGroupNameForFish.map(i => i.GrpID).filter((value, index, self) => self.indexOf(value) === index)
            const grp = groupIds.map(element => getInvestigationValuesReportForMicroScopy(pVisitId, orgId, element))
            const [dataset1, dataset3, stain, culture, sensitivity, ...finalGrpRes] = await Promise.all([getSubDataset1(pVisitId, orgId, templateId, accession()), getDataset3(pVisitId, orgId), getStatinReportV2(pVisitId, orgId, templateId, accession()), getCulturePendingInv(pVisitId, orgId, templateId, accession()), getSensitivityReportV2(pVisitId, orgId, templateId, accession()), ...grp])
            const grpRes = finalGrpRes.flat();
            let accessionNumbers = accession();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = flowCytoDataset1.map(e => [{ id: e.RootGroupID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.RootGroupID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), ...interpretation]);
            let interpretationList = interpretationRes.flat()
            // .map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let image = handleImage(stationary, orgs)
            return {
                props: { commonGroupNameForFish, flowCytoDataset1, reportTemplate, pVisitId, orgId, patientDetails, barcode, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", dataset1, dataset3, stain, culture, sensitivity, microscopy: '', stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { commonGroupNameForFish: [], flowCytoDataset1: [], reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', dataset1: [], dataset3: [], stain: [], culture: [], sensitivity: [], microscopy: [], stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { commonGroupNameForFish: [], flowCytoDataset1: [], reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', dataset1: [], dataset3: [], stain: [], culture: [], sensitivity: [], microscopy: [], stationary: false },
        };
    }
}