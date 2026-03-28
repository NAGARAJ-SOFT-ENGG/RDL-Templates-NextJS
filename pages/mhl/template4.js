import MedicalRemarks from "@/components/generic-components/medical-remarks"
import ObservedValueWithAbnormal from "@/components/generic-components/observed-value-with-abnormal"
import Footer from "@/components/mhl/footer"
import { Header } from "@/components/mhl/header"
import Heading from "@/components/mhl/heading"
import { Nabl } from "@/components/mhl/Nabl"
import { NewHeader } from "@/components/mhl/new-header"
import { Page } from "@/components/mhl/page"
import RowContent from "@/components/mhl/row-content"
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column"
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new"
import Tr from "@/components/mhl/table-row"
import { getCbcReportElectro } from "@/services/cbc-service"
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getImagesForImmulite } from "@/services/inv-values-merged"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import Image from "next/image"
import React from "react"

// template No   : 4	
// template name : InvestigationValuesCBC
export default function Template4({ pVisitId, orgId, requiredData, groupNameForFish, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) {
    let templateId = 4
    let reportElectro = data && data.length > 0 ? data : []

    return (
        <Page templateId={4} noHeader data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary} >


            {reportElectro && reportElectro.length > 0 &&
                <tr style={{ fontSize: "10pt" }} className="top-header">
                    <td colSpan={4}>
                        {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                            <div key={index} className="d-flex">
                                <div className="" style={{ width: "20px"}}>
                                    <Nabl item={item} />
                                </div>
                                <div key={index} className="justify-content-center ps-1  col" style={{ fontFamily: "Arial", fontSize: "10pt" }}>
                                    <div className={`fw-bold`} style={{ fontFamily: "Arial", fontSize: '10pt' }} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                </div></div>
                        )}
                    </td>
                </tr>}
            {reportElectro && reportElectro.length > 0 && reportElectro.slice(1, reportElectro.length).map((item, index) =>
                <React.Fragment key={index}>

                    {index == 0 && <tr id="heading" className="heading">
                        <td className="" scope="col" style={{width:'38%', verticalAlign:"top"}} >
                            <div colSpan={4}>
                                    <div className="d-flex" >
                                        <div className="" style={{ width: "0.24447in" }}></div>
                                        <div
                                           
                                        />Investigation</div>
                                </div>
                                </td>
                        <td className="" scope="col"  style={{ verticalAlign:"top"}}>Observed Value</td>
                        <td className="" style={{ verticalAlign:"top"}} >Unit</td>
                        <td className="" style={{ verticalAlign:"top"}}>Biological Reference Interval</td>
                    </tr>}
                    {(!item.InvestigationID || item.InvestigationID <= 0) && (item.OutputGroupingCode == "NeedinHeader" || item.Name.includes("<B><I><U>")) &&
                        <tr style={{ fontFamily: 'Arial', fontSize: "10pt", lineHeight:"16px" }}>
                            {item.Name ? (
                                <td colSpan={4} style={{ paddingBottom: '1pt', border: 'none',marginTop:'' }}>
                                    <div className="d-flex" style={{marginTop:'5px'}}>
                                        <div className="" style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                                        <div
                                            dangerouslySetInnerHTML={{ __html: item.Name }}
                                        /></div>
                                </td>
                            ) : (
                                <td colSpan={4} />
                            )}


                            {/* Empty cells to match the original structure */}
                            {/* <td />
                            <td />
                            <td /> */}
                        </tr>
                        }
                    {(!item.InvestigationID || item.InvestigationID <= 0)
                        ||
                        (!item.ReferenceRange && !item.Units) &&
                        <tr style={{ fontFamily: 'Arial', fontSize: "10pt", lineHeight:"16px"}}>

                            {/* TablixCell 2: Name and Sample/Method details */}
                            <td style={{verticalAlign:'top'}}>
                                <div style={{ border: 'none', }}>
                                    <div className="d-flex">

                                        <div className="" style={{ width: "0.24447in" }}><Nabl item={item} /></div>

                                        <span dangerouslySetInnerHTML={{ __html: item.Name }} />
                                        <span
                                            dangerouslySetInnerHTML={{
                                                __html: item.SampleName
                                                    ? `<br />`
                                                    : item.MethodName
                                                        ? `<br />`
                                                        : "",
                                            }}
                                        />
                                        <div
                                            style={{ fontSize: '8pt' }}
                                            dangerouslySetInnerHTML={{
                                                __html: item.MethodName
                                                    ? `(${item.MethodName})`
                                                    : "",
                                            }}
                                        />
                                    </div></div>
                            </td>

                            {/* TablixCell 3: Result */}
                            <td colSpan="3" style={{verticalAlign:'top'}}>
                                <div style={{ border: 'none'}}>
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
                            {/* <td></td>
                            <td></td> */}
                        </tr>}

                    {!item.InvestigationID ||
                        item.OutputInvestigationCode == "Electro" ||
                        item.InvestigationID <= 0 ||
                        ((item.ReferenceRange?.trim()) && (item.Units?.trim())) &&
                        <tr style={{ fontFamily: 'Arial', fontSize: "10pt", lineHeight:"16px" }}>


                            {/* Name Cell */}
                            <td className="" style={{verticalAlign:'top',}}>
                                <div className="d-flex " style={{}}>
                                    <div className="" style={{ width: "0.24447in", }}><Nabl item={item} /></div>
                                    <div style={{ border: 'none' }}>
                                        <span
                                            dangerouslySetInnerHTML={{ __html: item.Name }}
                                        />
                                        <span
                                            style={{ fontSize: '8pt' }}
                                            dangerouslySetInnerHTML={{
                                                __html: item.SampleName
                                                    ? '<br />'
                                                    : item.MethodName
                                                        ? '<br />'
                                                        : '',
                                            }}
                                        />
                                        <div
                                            style={{ fontSize: '8pt' }}
                                            dangerouslySetInnerHTML={{
                                                __html: item.MethodName ? `(${item.MethodName})` : '',
                                            }}
                                        />
                                    </div>
                                </div>
                            </td>

                            {/* Result Cell */}
                            <td style={{verticalAlign:"top"}}>
                                <div style={{ border: 'none' }}>
                                    {/* <div
                                        dangerouslySetInnerHTML={{
                                            __html: */}
                                    {item.IsAbnormal === 'A' ||
                                        item.IsAbnormal === 'L' ||
                                        item.IsAbnormal === 'P'
                                        ? <ObservedValueWithAbnormal item={item}/>


                                        : `${item.Result}${item.RetestRecheck
                                            ? ` ${item.RetestRecheck}`
                                            : ''
                                        }`}
                                    {/* }} */}
                                    
                                </div>
                            </td>

                            {/* Units Cell */}
                            <td style={{verticalAlign:'top'}}>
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
                            <td style={{verticalAlign:'top'}}>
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
                        <TabluarInterpretationMultiColumnNew tableStyle={{marginLeft:"24px", marginTop:"12px"}} colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.invId == item.InvestigationID))} />
                    }
                    {item.SubGroupInterpretation != "" &&
                        <TabluarInterpretationMultiColumnNew tableStyle={{marginLeft:"24px", marginTop:"12px"}} colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.grpId == item.GrpID))} />
                    }
                </React.Fragment>
            )}


        </Page>
    )
}


export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes,templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ]);
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            let [data, groupNameForFish, ...imageSourceResponses] = await Promise.all([getCbcReportElectro(pVisitId, orgId, templateId, accession()), getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            let accessionNumbers = accession();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 4), getPendingListPendingItems(pVisitId, orgId), ...interpretation]);
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let image = handleImage(stationary, orgs)
          
            let grouped = data.reduce((acc, item) => {
                const key = `${item.DeptPageNumber}-${item.ParentPageNumber}-${item.ChildPageNumber}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            data = Object.values(grouped).flat().sort((a, b, c) => {
                if ((a?.DeptPageNumber == b?.ParentPageNumber)||(a?.DeptPageNumber == c?.ChildPageNumber) || (b?.ParentPageNumber == c?.ChildPageNumber)) {
                    return a?.DeptPageNumber - b?.ParentPageNumber - c?.ChildPageNumber;
                }
            })
              
            return {
                props: { reportTemplate, pVisitId, groupNameForFish, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, groupNameForFish: [], orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: '', stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, groupNameForFish: [], orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: '', stationary: false },
        };
    }
}
