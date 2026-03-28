import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import { getAnalyticalChemistryPatientDetails } from "@/services/analytical-chemistry";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";

// template No   : 98
// template name : Analyticalchemistry

export default function Template98({ pVisitId, orgId, requiredData, groupNameForFish, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) {

    return (
        <>
            <Page templateId={98} noHeader data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary}>
                {/* Group Name Section */}
                <tr style={{ fontSize: "10pt" }}>
                    <td colSpan={4}>
                        {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                            <div key={index} className="d-flex">
                                <div className="">
                                    <Nabl item={item} />
                                </div>
                                <div key={index} className="d-flex top-header ps-1  col" style={{ fontFamily: "Arial", fontSize: "10pt" }}>
                                    <div className={`fw-bold ps-2`} style={{ fontFamily: "Arial", fontSize: '10pt' }} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                </div></div>
                        )}
                    </td>
                </tr>

                {data && data.length > 0 &&
                    <tr style={{ fontSize: "10pt" }}>
                        <td colSpan={4}>
                            <div style={{ width: '7.48313in', border: 'none' }} >
                                <table style={{ }}>
                                    <colgroup>
                                        <col style={{ width: '0.24447in' }} />
                                        <col style={{ width: '1.11567in' }} />
                                        <col style={{ width: '1.34673in' }} />
                                        <col style={{ width: '1.26636in' }} />
                                        <col style={{ width: '3.5099in' }} />
                                    </colgroup>
                                    <tbody>
                                        <tr className="top-header" style={{ height: '0.03125in' }}>
                                        <td style={{ padding: '0.00363in', width: '0.24447in', border: 'none' }}>
                                                  
                                                </td>
                                            <td style={{ border: 'solid 1pt black', padding: '2pt' }}>
                                                <strong></strong>
                                            </td>
                                            <td style={{ textAlign: 'center', fontWeight: 'bold', border: 'solid 1pt black', padding: '2pt' }}>
                                                Observed Value
                                            </td>
                                            <td style={{ textAlign: 'center', fontWeight: 'bold', border: 'solid 1pt black', padding: '2pt' }}>
                                                Reference Range
                                            </td>
                                            <td style={{ textAlign: 'center', fontWeight: 'bold', border: 'solid 1pt black', padding: '2pt' }}>
                                                Disease association
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                        </td>
                    </tr>}
                {/* {data && data.length > 0 && 
                <tr>
                    <td >
                        <div className="py-2" style={{ width: '7.48313in', border: 'none' }} >
                            <table>
                                <colgroup>
                                    <col style={{ width: '0.24447in' }} />
                                    <col style={{ width: '1.11567in' }} />
                                    <col style={{ width: '1.34673in' }} />
                                    <col style={{ width: '1.26636in' }} />
                                    <col style={{ width: '3.5099in' }} />
                                </colgroup>
                                <tbody>
                                    {data && data.length > 0 && data.map((item, index) =>
                                        <React.Fragment key={index}>
                                            {((item.PatientvisiId != 0 && item.PatientvisiId != null) && item?.OutputInvestigationCode != "CD") ?
                                                <tr style={{ height: '0.23577in' }}>
                                                    <td style={{ padding: '0.00363in', height: '0.23214in', width: '0.24447in', border: 'none' }}>
                                                        {item.IsNabl == 1 &&
                                                            <img
                                                                src={item.Paths}
                                                                alt=""
                                                                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                                            />}
                                                    </td>
                                                    <td style={{ border: 'solid 1pt black', padding: '2pt', verticalAlign: 'middle', textAlign: 'left' }}>
                                                        <div dangerouslySetInnerHTML={{ __html: item.Name }} />
                                                    </td>
                                                    <td style={{ border: 'solid 1pt black', padding: '2pt', verticalAlign: 'middle', textAlign: 'left' }}>
                                                        <div
                                                            dangerouslySetInnerHTML={{
                                                                __html:
                                                                    item.IsAbnormal === 'A' ||
                                                                        item.IsAbnormal === 'L' ||
                                                                        item.IsAbnormal === 'P'
                                                                        ? item.RetestRecheck
                                                                            ? `<b><u>${item.Result} ${item.RetestRecheck}</u></b>`
                                                                            : `<b><u>${item.Result}</u></b>`
                                                                        : item.RetestRecheck
                                                                            ? `${item.Result} ${item.RetestRecheck}`
                                                                            : item.Result
                                                            }}
                                                        />
                                                    </td>
                                                    <td style={{ border: 'solid 1pt black', padding: '2pt', verticalAlign: 'middle', textAlign: 'center' }}>
                                                        <div
                                                            dangerouslySetInnerHTML={{
                                                                __html: item.ReferenceRange?.trim() || item.InvestigationID ? item.ReferenceRange : ''
                                                            }}
                                                        />
                                                    </td>
                                                    <td style={{ border: 'solid 1pt black', padding: '2pt', verticalAlign: 'middle', textAlign: 'left' }}>
                                                        <div dangerouslySetInnerHTML={{ __html: item.Notes }} />
                                                    </td>
                                                </tr> : null}

                                        </React.Fragment>)}
                                </tbody>
                            </table>
                        </div>

                    </td>
                </tr>} */}
                {data && data.length > 0 && data.map((item, index) =>
                    (item.PatientvisiId && item.PatientvisiId !== 0 && item.OutputInvestigationCode !== "CD") ? (
                        <tr key={index} style={{ fontSize: "10pt" }}>
                            <td colSpan={4}>
                                <div style={{ width: '7.48313in', border: 'none' }} >
                                    <table style={{ marginTop: '-1px', lineHeight:'1.2' }}>
                                        <colgroup>
                                            <col style={{ width: '0.24447in' }} />
                                            <col style={{ width: '1.11567in' }} />
                                            <col style={{ width: '1.34673in' }} />
                                            <col style={{ width: '1.26636in' }} />
                                            <col style={{ width: '3.5099in' }} />
                                        </colgroup>
                                        <tbody>
                                            <tr key={index} style={{ height: '0.23577in' }}>
                                                <td style={{ padding: '0.00363in', height: '0.23214in', width: '0.24447in', border: 'none' }}>
                                                    {item.IsNabl === 1 && (
                                                        <img
                                                            src={item.Paths}
                                                            alt=""
                                                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                                        />
                                                    )}
                                                </td>
                                                <td style={{ border: 'solid 1pt black', padding: '2pt', verticalAlign: 'middle', textAlign: 'left' }}>
                                                    <div dangerouslySetInnerHTML={{ __html: item.Name }} />
                                                </td>
                                                <td style={{ border: 'solid 1pt black', padding: '2pt', verticalAlign: 'middle', textAlign: 'left' }}>
                                                    <div
                                                        dangerouslySetInnerHTML={{
                                                            __html:
                                                                (["A", "L", "P"].includes(item.IsAbnormal) ?
                                                                    `<b><u>${item.Result} ${item.RetestRecheck || ''}</u></b>` :
                                                                    `${item.Result} ${item.RetestRecheck || ''}`
                                                                )
                                                        }}
                                                    />
                                                </td>
                                                <td style={{ border: 'solid 1pt black', padding: '2pt', verticalAlign: 'middle', textAlign: 'center' }}>
                                                    <div
                                                        dangerouslySetInnerHTML={{
                                                            __html: item.ReferenceRange?.trim() || item.InvestigationID ? item.ReferenceRange : ''
                                                        }}
                                                    />
                                                </td>
                                                <td style={{ border: 'solid 1pt black', padding: '2pt', verticalAlign: 'middle', textAlign: 'left' }}>
                                                    <div dangerouslySetInnerHTML={{ __html: item.Notes }} />
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </td>
                        </tr>
                    ) : null
                )}


                {data && data.length > 0 && data.map((item, index) =>
                ((item.MedicalRemarks && item.MedicalRemarks.trim() != "") &&
                    <tr key={index} style={{ fontSize: "10pt" }}>
                        <td colSpan={4} style={{ border: 'none', padding: '5pt 2pt', verticalAlign: 'middle', textAlign: 'left' }}>
                            <div style={{paddingTop:'8px', paddingLeft:'26px'}}
                                dangerouslySetInnerHTML={{
                                    __html:
                                        item.OutputGroupingCode === 'Electro' ||
                                            item.OutputInvestigationCode === 'MicroBio'
                                            ? `<b>Comments: </b><b>${item.MedicalRemarks}</b>`
                                            : `Medical Remarks: ${item.MedicalRemarks}`
                                }}
                            />
                        </td>
                    </tr>)
                )}


                {data && data.length > 0 && data.reduce((acc, current) => {
                    if (!acc.some(item => item.GrpID == current.GrpID)) {
                        acc.push(current);
                    }
                    return acc;
                }, []).map((item, index) =>
                    <TabluarInterpretationMultiColumnNew tableStyle={{width: '7.25313in'}} style={{width:'7.25313in',paddingLeft:'30px'}} colSpan={4} key={index} object={convertInterpretationTo(interpretationList.filter(t => t.grpId === item.GrpID))} />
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
            getBarcode(pVisitId, orgId)
        ]);
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        let accessionNumbers
        if (accession().length > 0) {
            let [data, groupNameForFish, ...imageSourceResponses] = await Promise.all([getAnalyticalChemistryPatientDetails(pVisitId, orgId, templateId, accession()), getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            accessionNumbers = accession();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), ...interpretation]);
            let interpretationList = interpretationRes.flat()
            let image = handleImage(stationary, orgs)
            let grouped = data.reduce((acc, item) => {
                const key = `${item.ParentPageNumber}-${item.ChildPageNumber}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            data = Object.values(grouped).flat().sort((a, b) => {
                if (a.ParentPageNumber === b.ParentPageNumber) {
                    return a.ChildPageNumber - b.ChildPageNumber;
                }
            })
            let groupe2 = groupNameForFish.reduce((acc, item) => {
                const key = `${item.ParentPageNumber}-${item.ChildPageNumber}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            groupNameForFish = Object.values(groupe2).flat().sort((a, b) => {
                if (a.ParentPageNumber === b.ParentPageNumber) {
                    return a.ChildPageNumber - b.ChildPageNumber;
                }
            })
            return {
                props: { reportTemplate, pVisitId, groupNameForFish, orgId, patientDetails, barcode, data, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, groupNameForFish: [], orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, groupNameForFish: [], orgId: null, patientDetails: [], barcode: [], data: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', stationary: false },
        };
    }
}
