import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import Tr from "@/components/mhl/table-row";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiography, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getInvestigationValuesReportElectro, getMethodNameandSample, getMethodNameandSampleForAll } from "@/services/template83-services";
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import Image from "next/image";
import React from "react";
/**
 *
 * template No   : 83
 * template name : MicroBio1
 *
 */

const Template83 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) => {

    const getFontStyle = (fontFamily, fontSize, fontStyle) => ({
        fontFamily: fontFamily || 'Arial',
        fontSize: fontSize || '9pt',
        fontStyle: fontStyle || 'normal',
    });


    // Replace \r\n with <br /> for proper line breaks
    const formattedResult = (result) => {

        return result.includes('<br') ? result : result.replace(/\r\n/g, '<br />');
    }
    return (
        <>
            <Page templateId={83} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {/* Group Name Section */}
               {data && data.length > 0 &&  <tr className="top-header" style={{ fontSize: "10pt" }}>
                    <td colSpan={4}>
                        {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                            <div key={index} className="d-flex">
                                <div className="">
                                    <Nabl item={item} />
                                </div>
                                <div key={index} className="d-flex ps-1  col" style={{ fontFamily: "Arial", fontSize: "10pt" }}>
                                    <div className={`fw-bold ps-3`} style={{ fontFamily: "Arial", fontSize: '10pt' }} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                </div></div>
                        )}
                    </td>
                </tr>}

                {/* Method Sample Name */}
                {data && data.length > 0 && methodNameAndSample && methodNameAndSample.length > 0 && (
                    <tr className="top-header">
                        <td colSpan={4} style={{
                            fontSize: '8pt',
                            fontFamily: 'Arial',
                            fontWeight: 'bold',

                        }}><div style={{paddingLeft:'20px'}}>
                            {`(${methodNameAndSample[0]?.Sample})`}</div>
                        </td>
                    </tr>
                )}


                {/* table row header */}

                {data && data.length > 0 && <tr className="top-header" style={{ fontSize: "10pt" }}>
                    <td colSpan={1} style={{ padding: '2pt', border: 'none' }}>
                        <p><div colSpan={4} style={{ padding: '3pt 2pt', border: 'none' }}>
                            <div className="d-flex" >
                                <div className="" style={{ width: "0.24447in" }}>
                                </div>
                                <p >Investigation</p>
                            </div></div></p>
                    </td>

                    <td style={{ padding: '2pt', border: 'none',verticalAlign:'middle' }}>
                        <p >Observed Value</p>
                    </td>
                    {(data && data.length > 0 && data.some(t => (t.Units && item.Units.trim() !== "") || (t.ReferenceRange && t.ReferenceRange.trim()))) &&
                        <td colSpan={1} style={{ padding: '2pt', border: 'none' }}>
                            <p >Unit</p>
                        </td>}
                    {(data && data.length > 0 && data.some(t => (t.Units && item.Units.trim() !== "") || (t.ReferenceRange && t.ReferenceRange.trim()))) &&
                        <td colSpan={1} style={{ padding: '2pt', border: 'none' }}>
                            <p >
                                Biological Reference Interval
                            </p>
                        </td>}
                </tr>}

                {/* name */}
                {data && data.length > 0 && data.map((item, index) =>
                    <>
                        {!(item.InvestigationID === null || item.InvestigationID <= 0) ||
                            (item.OutputGroupingCode === "NeedinHeader" || item.Name?.includes("<B><I><U>"))
                            &&
                            <tr key={index} style={{ fontSize: "10pt" }}>
                                <td colSpan={4} style={{ padding: '3pt 2pt', border: 'none' }}>
                                    <div className="d-flex" >
                                        <div className="" style={{ width: "0.24447in" }}>
                                            {item.IsNabl == 1 &&
                                                <Nabl item={item} />}
                                        </div>
                                        <p style={{ fontWeight: 'bold', fontStyle: 'normal' }} dangerouslySetInnerHTML={{ __html: item?.Name }} />
                                    </div> </td>
                            </tr>
                        }
                        {/* style={{ height: '0.63177in' }} */}
                        {/* {(!item.InvestigationID || !item.InvestigationID <= 0 || !item.OutputInvestigationCode == "Electro") ? null : */}
                        {!(item.InvestigationID == null || item.InvestigationID <= 0 || item.OutputInvestigationCode == "Electro") &&
                            <tr style={{ fontSize: "10pt" }}>

                                {/* Name Cell */}
                                <td style={{ padding: '3.5pt 2pt', border: 'none', verticalAlign: "top" }}>
                                    <div className="d-flex" >
                                        <div className="" style={{ width: "0.24447in" }}>
                                            {item.IsNabl == 1 && <Nabl item={item} />}
                                        </div>
                                        <p
                                            style={{ fontWeight: 'bold', fontStyle: 'normal' }}
                                            dangerouslySetInnerHTML={{ __html: item.Name }}
                                        />
                                    </div>
                                </td>

                                {/* Result1 Cell */}
                                <td style={{ padding: '3.5pt 2pt', border: 'none', verticalAlign: "top" }} colSpan={(!item.Units?.trim() && !item.ReferenceRange?.trim()) ? 3 : 1}>
                                    <p
                                        dangerouslySetInnerHTML={{
                                            __html: item.IsAbnormal == "A" || item.IsAbnormal == "L" || item.IsAbnormal == "P"
                                                ? !item.RetestRecheck
                                                    ? `<b><u>${(item?.PatternID == 2 || item?.PatternID == 1) &&
                                                        formattedResult(item.Result).trim().includes(",")
                                                        ? formattedResult(item.Result).trim().replace(",", "(") + ")"
                                                        : formattedResult(item.Result)
                                                    }</u></b>`
                                                    : `<b><u>${(item?.PatternID === 2 || item?.PatternID === 1) &&
                                                        formattedResult(item.Result).trim().includes(",")
                                                        ? formattedResult(item.Result).trim().replace(",", "(") + ")"
                                                        : formattedResult(item.Result)
                                                    } ${item.RetestRecheck}</u></b>`
                                                : !item.RetestRecheck
                                                    ? (item?.PatternID == 2 || item?.PatternID == 1) &&
                                                        formattedResult(item.Result).trim().includes(",")
                                                        ? formattedResult(item.Result).trim().replace(",", "(") + ")"
                                                        : formattedResult(item.Result)
                                                    : `${formattedResult(item.Result)} ${item.RetestRecheck}`
                                        }}
                                    />
                                </td>
                                {/* Textbox3 Cell */}
                                {item.Units && item.Units.trim() !== "" &&
                                    <td style={{ padding: '3.5pt 2pt', border: 'none', verticalAlign: "top" }}>
                                        <p
                                            dangerouslySetInnerHTML={{
                                                __html: (!item.Units?.trim() && !item.InvestigationID)
                                                    ? ""
                                                    : item.Units || ""
                                            }}
                                        />
                                    </td>}

                                {/* ReferenceRange Cell */}
                                {item.ReferenceRange && item.ReferenceRange.trim() !== "" &&
                                    <td style={{ padding: '3.5pt 2pt', border: 'none', verticalAlign: "top" }}>
                                        <p
                                            dangerouslySetInnerHTML={{
                                                __html: !item.ReferenceRange?.trim() && !item.InvestigationID
                                                    ? ""
                                                    : item.ReferenceRange || ""
                                            }}
                                        />
                                    </td>}
                            </tr>}
                        {/* } */}
                        {/* table row 2*/}
                        {!item.MedicalRemarks?.trim() ? null :
                            <tr style={{ fontSize: "9pt" }}>
                                <td colSpan={4} style={{ padding: '3pt 2pt', border: 'none' }}>
                                    <p
                                        style={{ fontSize: '9pt' }}
                                        dangerouslySetInnerHTML={{
                                            __html: `<B>Comments :</B> ${item?.MedicalRemarks}`
                                        }}
                                    />
                                </td>

                            </tr>}
                    </>)}

                {/* Tabular Interpretation Multi column Row */}

                {data && data.length > 0 && data.map((item, index) =>
                    item.Notes?.trim() === "" ? null : (
                        <TabluarInterpretationMultiColumnNew style={{paddingLeft:"24px"}}  key={index} colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.invId === item.InvestigationID))} />
                    ))}

                {/* Tabular Interpretation Multi column Row */}

                {data && data.length > 0 && data.map((item, index) =>
                    item?.SubGroupInterpretation?.trim() == "" ? null : (
                        <TabluarInterpretationMultiColumnNew style={{paddingLeft:"24px"}}  key={index} colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t?.grpId == item.GrpID))} />
                    ))}


            </Page>


        </>
    );
};

export default Template83;

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate = []
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {

            let [
                data,
                groupNameForFish,
                methodNameAndSample,
                ...imageSourceResponses
            ] = await Promise.all([
                getInvestigationValuesReportElectro(pVisitId, orgId, templateId, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()),
                getMethodNameandSampleForAll(pVisitId, orgId, templateId, accession()),
                ...imageSourcePromises
            ]);
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 83), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat()
            let image = handleImage(stationary, orgs)

            let grouped = data.reduce((acc, item) => {
                const key = `${item.DeptPageNumber}-${item.ParentPageNumber}-${item.ChildPageNumber}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            data = Object.values(grouped).flat().sort((a, b, c) => {
                if ((a?.DeptPageNumber == b?.ParentPageNumber) || (a?.DeptPageNumber == c?.ChildPageNumber) || (b?.ParentPageNumber == c?.ChildPageNumber)) {
                    return a?.DeptPageNumber - b?.ParentPageNumber - c?.ChildPageNumber;
                }
            })
            return {
                props: { reportTemplate, pVisitId, groupNameForFish, methodNameAndSample, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: [], groupNameForFish: [], methodNameAndSample: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
            };
        }

    } catch (e) {
        return {
            props: { reportTemplate: [], pVisitId: [], groupNameForFish: [], methodNameAndSample: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },

        };
    }
}
