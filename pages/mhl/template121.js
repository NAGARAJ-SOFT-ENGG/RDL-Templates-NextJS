import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getImagesforIMMULITE } from "@/services/template99-services";
import { getMethodNameandSample } from "@/services/template83-services";
import React from "react";
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import { Nabl } from "@/components/mhl/Nabl";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import { getInvestigationValuesElectroConvensionalNabl } from "@/services/template121-service";
/**
 * 
 * template No   : 121
 * template name : InvestigationValuesCommonTabular_UrineRoutine
 * 
 */


const Template121 = ({ pVisitId, methodNameAndSample, imagesForImmulite, orgId, requiredData, patientDetails, groupNameForFish, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) => {




    return (
        <>
            <Page templateId={121} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>

                {/* Group Name Section */}
                <tr style={{ fontSize: "10pt" }}>
                    <td colSpan={4}>
                        {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                            <div key={index} className="d-flex">
                                <div style={{width:'0.24447in'}} className="">
                                    <Nabl item={item} />
                                </div>
                                <div key={index} className="d-flex  ps-1  col" style={{ fontFamily: "Arial", fontSize: "10pt" }}>
                                    <div className={`fw-bold ps-2 top-header`} style={{ fontFamily: "Arial", fontSize: '10pt' }} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                </div></div>
                        )}
                    </td>
                </tr>


                {data && data.length > 0 && data.slice(1, data.length).map((item, index) =>
                    <React.Fragment key={index}>

                        {index == 0 && <tr style={{ fontFamily: 'Arial', fontSize: "10pt" }} className="fw-bold top-header">
                            <td className=" text-decoration-underline" scope="col"><u>Investigation</u></td>
                            <td className=" text-decoration-underline" scope="col"><u>Observed Value</u></td>
                            <td className=" text-decoration-underline" ><u>Unit</u></td>
                            <td className=" text-decoration-underline" ><u>Biological Reference Interval</u></td>
                        </tr>}
                        {(!item.InvestigationID || item.InvestigationID <= 0) && (item.Name.includes("<B><U>")) &&
                            <tr style={{ fontFamily: 'Arial', fontSize: "10pt" }} className="py-1">

                                {item.Name ? (
                                    <td colSpan={4} style={{ paddingBottom: '1pt', border: 'none', verticalAlign: "top" }}>
                                        <div className="d-flex">

                                            <div className="" style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                                            <div
                                                style={{ fontWeight: item.boldName ? 'bold' : 'normal' }}
                                                dangerouslySetInnerHTML={{ __html: item.Name }}
                                            /></div>
                                    </td>
                                ) : (
                                    <td colSpan={4} />
                                )}


                                {/* Empty cells to match the original structure */}
                                <td />
                                <td />
                                <td />
                            </tr>}
                        {(!item.InvestigationID || item.InvestigationID <= 0)
                            ||
                            (!item.ReferenceRange && !item.Units) &&

                            <tr style={{ fontFamily: 'Arial', fontSize: "10pt" }}>

                                {/* TablixCell 2: Name and Sample/Method details */}
                                <td style={{ verticalAlign: "top" }} className="py-1">
                                    <div style={{ border: 'none' }}>
                                        <div className="d-flex">

                                            <div className="" style={{ width: "0.24447in" }}><Nabl item={item} /></div>

                                            <div style={{ fontWeight: 'bold' }} dangerouslySetInnerHTML={{ __html: `${item.Name}<br/>${!item.SampleName ? (!item.MethodName ? "" : "<br/>") : "<br/>"}${item.MethodName ? `(${item.MethodName})` : ""}${!item.MethodName ? (!item.SampleName ? '' : '') : '(' + item?.MethodName + ')'}` }} />


                                        </div></div>
                                </td>

                                {/* TablixCell 3: Result */}
                                <td colSpan="3" style={{ verticalAlign: "top" }}>
                                    <div style={{ border: 'none' }}>
                                        <div
                                            dangerouslySetInnerHTML={{
                                                __html: (item.IsAbnormal == "A" || item.IsAbnormal == "L" || item.IsAbnormal == "P")
                                                    ? `<b><u>${item.Result}${item.RetestRecheck ? ` ${item.RetestRecheck}` : ""}</u></b>`
                                                    : item.Result + (item.RetestRecheck ? ` ${item.RetestRecheck}` : ""),
                                            }}
                                        />
                                    </div>
                                </td>

                                {/* TablixCell 4 & 5: Empty cells */}
                                <td></td>
                                <td></td>
                            </tr>}

                        {!item.InvestigationID ||
                            item.InvestigationID <= 0 ||
                            ((item.ReferenceRange?.trim()) && (item.Units?.trim())) &&
                            <tr style={{ fontFamily: 'Arial', fontSize: "10pt" }}>


                                {/* Name Cell */}
                                <td style={{ verticalAlign: "top" }} className="py-1">
                                    <div className="d-flex">
                                        <div className="" style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                                        <div style={{ border: 'none' }}>
                                            <div
                                                style={{ fontWeight: 'bold' }}
                                                dangerouslySetInnerHTML={{ __html: `${item.Name}${!item.SampleName ? (!item.MethodName ? "" : "<br/>") : "<br/>"}${item.MethodName ? `(${item.MethodName})` : ""}${!item.MethodName ? (!item.SampleName ? '' : '') : '(' + item?.MethodName + ')'}` }}
                                            />

                                        </div>
                                    </div>
                                </td>

                                {/* Result Cell */}
                                <td style={{ verticalAlign: "top" }}>
                                    <div style={{ border: 'none' }}>
                                        <div
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    item.IsAbnormal === 'A' ||
                                                        item.IsAbnormal === 'L' ||
                                                        item.IsAbnormal === 'P'
                                                        ? `<b><u>${item.Result}${item.RetestRecheck
                                                            ? ` ${item.RetestRecheck}`
                                                            : ''
                                                        }</u></b>`
                                                        : `${item.Result}${item.RetestRecheck
                                                            ? ` ${item.RetestRecheck}`
                                                            : ''
                                                        }`,
                                            }}
                                        />
                                    </div>
                                </td>

                                {/* Units Cell */}
                                <td style={{ verticalAlign: "top" }}>
                                    <div style={{ border: 'none' }}>
                                        <div
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    item.Units &&
                                                        (item.InvestigationID
                                                            ? item.Units
                                                            : item.InvestigationID)
                                                        ? item.Units
                                                        : '',
                                            }}
                                        />
                                    </div>
                                </td>

                                {/* Reference Range Cell */}
                                <td style={{ verticalAlign: "top" }}>
                                    <div style={{ border: 'none' }}>
                                        <div
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    item.ReferenceRange &&
                                                        (item.InvestigationID
                                                            ? item.ReferenceRange
                                                            : item.InvestigationID)
                                                        ? item.ReferenceRange
                                                        : '',
                                            }}
                                        />
                                    </div>
                                </td>
                            </tr>}
                        {/* <RowContent item={item} /> */}
                        {/* <Notes item={item} /> */}
                        {item.ConvUOMCode != "" &&
                        <tr>
                            <td></td>
                            <td>
                            <div style={{ border: 'none' }}>
                                        <div
                                            dangerouslySetInnerHTML={{
                                                __html: (item.IsAbnormal == "A" || item.IsAbnormal == "L" || item.IsAbnormal == "P")
                                                    ? `<b><u>${item.ConvValue}</u></b>`
                                                    : item.ConvValue,
                                            }}
                                        />
                                    </div>
                            </td>
                            <td>{item.ConvUOMCode +" (Calculated)"}</td>
                            <td>{item.ConvReferenceRange}</td>
                        </tr>

                        }

                        {item.MedicalRemarks && item.MedicalRemarks.trim() != "" &&
                            <tr>
                                {/* Medical Remarks Cell */}
                                <td colSpan={4}>
                                    <div
                                        style={{
                                            padding: '2pt 1pt',
                                            fontSize: '9pt',
                                            border: 'none',
                                        }}
                                        dangerouslySetInnerHTML={{
                                            __html: `<b>Comments :</b> <b>${item.MedicalRemarks}</b>`,
                                        }}
                                    />
                                </td>


                            </tr>}
                        {item.Notes != "" &&
                            <TabluarInterpretationMultiColumnNew colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.invId == item.InvestigationID))} />
                        }
                        {item.SubGroupInterpretation != "" &&
                            <TabluarInterpretationMultiColumnNew colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.grpId == item.GrpID))} />
                        }
                    </React.Fragment>
                )}

            </Page>


        </>
    );
};

export default Template121;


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
            const [
                data,
                groupNameForFish,
                methodNameAndSample,
                imagesForImmulite,
                ...imageSourceResponses
            ] = await Promise.all([
                getInvestigationValuesElectroConvensionalNabl(pVisitId, orgId, 121, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, 121, accession()),
                getMethodNameandSample(pVisitId, orgId, 121, accession()),
                getImagesforIMMULITE(pVisitId, orgId, 121, accession()),
                ...imageSourcePromises
            ]);
            accessionNumbers = accession();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), ...interpretation]);
            let interpretationList = interpretationRes.flat()
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, imagesForImmulite, methodNameAndSample, groupNameForFish, orgId, patientDetails, barcode, data, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, imagesForImmulite: [], methodNameAndSample: [], groupNameForFish: [], orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, imagesForImmulite: [], methodNameAndSample: [], groupNameForFish: [], orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', stationary: false },
        };
    }
}