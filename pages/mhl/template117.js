import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiography, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getMethodNameandSample } from "@/services/template83-services";
import { getInvestigationValuesElectro } from "@/services/template99-services";
import { convertInterpretationTo, handleAccession, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 * 
 * template No   : 117
 * template name : RandDMolBio
 * 
 */

const Template117 = ({ pVisitId, orgId, requiredData, methodNameAndSample, patientDetails, groupNameForFish, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) => {


    return (
        <>
            <Page templateId={117} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {/* Test Name - row 1 */}
                {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                    <tr style={{ height: '0.25971in', fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }}>
                            <div className="d-flex">
                                <div style={{ width: "0.24447in" }}>{item.IsNabl == 1 && <Nabl item={item} />}</div>
                                <div>Test Name</div></div>
                        </td>

                        <td colSpan={3} style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                        }}>
                            : {item.NAME}
                        </td>
                    </tr>)}

                {/* Specimen - row 2 */}
                {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                    <tr style={{ height: '0.25971in', fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                        }}>
                            <div className="d-flex">
                                <div style={{ width: "0.24447in" }} />
                                <div>Specimen</div> </div>
                        </td>
                        <td style={{
                            padding: '2pt',
                            border: 'none',

                        }}>
                            : {item.SampleDesc}
                        </td>
                    </tr>)}

                {/* Method Name */}
                {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                    item.MethodName.trim() == "" ? null :
                        <tr key={index} style={{ height: '0.19073in', }}>
                            <td
                                colSpan={1}
                                style={{

                                    zIndex: 3,
                                    paddingLeft: '2pt',
                                    paddingRight: '2pt',
                                    paddingTop: '2pt',
                                    paddingBottom: '2pt',
                                    border: 'none',
                                }}
                            >
                                <div className="d-flex">
                                    <div style={{ width: "0.24447in" }} />
                                    <p style={{ margin: 0, fontWeight: 'bold' }}>Method</p></div>

                            </td>

                            <td
                                style={{

                                    zIndex: 1,
                                    paddingLeft: '2pt',
                                    paddingRight: '2pt',
                                    paddingTop: '2pt',
                                    paddingBottom: '2pt',
                                    border: 'none',
                                    textAlign: 'left',
                                }}
                                colSpan={3}
                            >
                                <p style={{ margin: 0, fontWeight: 'normal', color: '#000000' }}>
                                    : {item?.MethodName} {/* Replace with actual dynamic content */}
                                </p>
                            </td>
                        </tr>)}

                {/* Notes section */}
                {data && data.length > 0 && data.map((item, index) =>
                    (item.Notes == null || item.Notes.trim() == "") ? null :
                        <tr key={index} style={{ fontFamily: "Arial", fontSize: "10pt" }}>
                            <td colSpan={3} style={{ padding: "2pt", border: "none", paddingLeft:'26px'  }}>
                                <div
                                    style={{ fontSize: "inherit" }}
                                    dangerouslySetInnerHTML={{ __html: item.Notes }}
                                />
                            </td>
                        </tr>)}

                {/* table section 2 - header */}
                {data && data.length > 0 && <tr className="top-header" style={{ fontFamily: "Arial", fontSize: "10pt" , display:'none'}}>
                    <td className="px-2 py-1 border-0">
                        <div>
                            <span className="fw-bold text-decoration-underline">Investigation</span>
                        </div>
                    </td>
                    <td className="px-2 py-1 border-0">
                        <div>
                            <span className="fw-bold text-decoration-underline">Observed Value</span>
                        </div>
                    </td>
                    <td className="px-2 py-1 border-0">
                        <div>
                            <span className="fw-bold text-decoration-underline">Unit</span>
                        </div>
                    </td>
                    <td className="px-2 py-1 border-0">
                        <div>
                            <span className="fw-bold text-decoration-underline">Biological Reference Interval</span>
                        </div>
                    </td>
                </tr>}

                {data && data.length > 0 && data.map((item, index) =>
                    <React.Fragment key={index}>
                        {/* table row 1 */}
                        {
                            (!(!item.InvestigationID || item.InvestigationID <= 0) && item.Name.includes("<B><I><U>")) ?

                                <tr style={{ fontSize: "10pt" }} key={index} >
                                    <td colSpan={4} className="px-2 py-1 border-0" style={{paddingLeft:'26px'}}>
                                        <div className="fw-bold" dangerouslySetInnerHTML={{ __html: `<br />${item.Name}<br />` }} />
                                    </td>

                                </tr> : null}

                        {/* table row 2 */}

                        {!(!item.InvestigationID || item.InvestigationID <= 0) && ((!item.ReferenceRange?.trim() || item.ReferenceRange.trim() == "") && (!item.Units?.trim() || item.Units.trim() == "")) ?
                            <tr>
                                <td colSpan={4} style={{paddingLeft:'26px'}}>
                                    <table style={{width:'100%'}}>
                            <tr style={{ fontSize: "10pt" }}>
                                <td className=" py-1.5 border-0 fw-bold" style={{width:'50%'}} dangerouslySetInnerHTML={{ __html: item.Name }} ></td>
                                <td className=" py-1.5 border-0" style={{width:'50%'}}>
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html:
                                                item.IsAbnormal === "A" || item.IsAbnormal === "L" || item.IsAbnormal === "P"
                                                    ? (item.RetestRecheck === null || item.RetestRecheck === "")
                                                        ? `<b><u>${item.Result}</u></b>`
                                                        : `<b><u>${item.Result} ${item.RetestRecheck}</u></b>`
                                                    : (item.RetestRecheck === null || item.RetestRecheck === "")
                                                        ? item.Result
                                                        : `${item.Result} ${item.RetestRecheck}`
                                        }}
                                    />
                                </td>
                            </tr> 
                            </table>
                            </td>
                            </tr>
                            : null}


                        {/* Hided in rdl */}
                        {/* table row 3 */}
                        {/* <tr style={{ fontSize: "10pt" }}>
                            <td className="px-2 py-1.5 border-0 fw-bold" dangerouslySetInnerHTML={{ __html: `${item.Name}<br />` }} />
                            <td className="px-2 py-1.5 border-0" dangerouslySetInnerHTML={{
                                __html:
                                    item.IsAbnormal === "A" || item.IsAbnormal === "L" || item.IsAbnormal === "P"
                                        ? (item.RetestRecheck === null || item.RetestRecheck === "")
                                            ? `<b><u>${item.Result}</u></b>`
                                            : `<b><u>${item.Result} ${item.RetestRecheck}</u></b>`
                                        : (item.RetestRecheck === null || item.RetestRecheck === "")
                                            ? item.Result
                                            : `${item.Result} ${item.RetestRecheck}`
                            }} />
                            <td className="px-2 py-1.5 border-0" dangerouslySetInnerHTML={{
                                __html:
                                    !item.Units.trim()
                                        ? !item.InvestigationID
                                            ? ""
                                            : ""
                                        : item.Units
                            }} />
                            <td className="px-2 py-1.5 border-0" dangerouslySetInnerHTML={{
                                __html:
                                    !item.ReferenceRange?.trim()
                                        ? !item.InvestigationID
                                            ? ""
                                            : ""
                                        : item.ReferenceRange
                            }} />
                        </tr> */}

                        {/* medical remarks */}
                        {!item.MedicalRemarks || item.MedicalRemarks.trim() == "" ? null :
                            <tr style={{ fontSize: '9pt' }}>
                                <td
                                    className="py-1 border-0"
                                    colSpan={4}
                                    style={{ fontSize: "9pt", paddingLeft:'26px' }}
                                >
                                     <div className="fw-bold" dangerouslySetInnerHTML={{ __html: `<b>Comments:</b> ${item.MedicalRemarks}` }} />
                                </td>

                            </tr>}

                    </React.Fragment>
                )}

                {/* Tabular Interpretation Multi column Row -GRP */}
                {data && data.length > 0 && data.map((item, index) =>
                    (item?.SubGroupInterpretation == null || item?.SubGroupInterpretation.trim() == "") ? null : (
                        <TabluarInterpretationMultiColumnNew style={{paddingLeft:'26px'}} key={index} colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t?.grpId == item.GrpID))} />
                    ))}

            </Page>


        </>
    );
};

export default Template117;

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query
        const [patientDetails, barcode,] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];

        if (accession().length > 0) {
            const [
                data,
                groupNameForFish,
                methodNameAndSample,
                ...imageSourceResponses
            ] = await Promise.all([
                getInvestigationValuesElectro(pVisitId, orgId, templateId, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()),
                getMethodNameandSample(pVisitId, orgId, templateId, accession()),
                ...imageSourcePromises
            ]);
            let reportTemplate =[]
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat()
            let stationaryValue = stationary !== undefined && stationary != null ? stationary : false
            let image = stationaryValue == "true" && draftStatus && draftStatus.length > 0 && draftStatus[0].Stationary == "True" ? orgs && orgs.length > 0 && orgs[0]?.WithStationary : orgs[0]?.WithOutStationary
            image = stationaryValue == "false" ? "" : image


            return {
                props: { reportTemplate, methodNameAndSample, pVisitId, groupNameForFish, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            }
        } else {
            return {
                props: { reportTemplate: [], methodNameAndSample: [], pVisitId: [], groupNameForFish: [], orgId: [], patientDetails, barcode, data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], image: "", stationary: false },

            }
        }
    } catch (e) {
        return {
            props: { reportTemplate: [], methodNameAndSample: [], pVisitId: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], image: "", stationary: false },

        };
    }
}

