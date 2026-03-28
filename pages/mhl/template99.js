import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiography, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getImagesforIMMULITE, getInvestigationValuesElectro } from "@/services/template99-services";
import { getMethodNameandSample } from "@/services/template83-services";
import React from "react";
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import { Nabl } from "@/components/mhl/Nabl";
import TabluarInterpretationMultiColumnNew99 from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new-99";
// template No   : 99
// template name : InvestigationValuesElectro

const Template99 = ({accessionData })=>{


    return (
        <>
            {accessionData && accessionData?.length > 0 && accessionData.map((accessionDataItem, aIndex) =>

            <Page key={aIndex} templateId={99} data={accessionDataItem?.patientDetails.length > 0 ? accessionDataItem?.patientDetails[0] : []} barcode={accessionDataItem?.barcode} image={""} orgs={accessionDataItem?.orgs} pVisitId={accessionDataItem?.pVisitId} inv={accessionDataItem?.imageSource} bgImage={accessionDataItem?.image} imageData={accessionDataItem?.orgs} draftStatus={accessionDataItem?.draftStatus} nablData={accessionDataItem?.nablData} noHeader stationary={accessionDataItem?.stationary}>

                {/* Group Name Section */}
              { accessionDataItem?.data && accessionDataItem?.data.length > 0  &&   <tr style={{ fontSize: "10pt" }} className="top-header">
                    <td colSpan={4}>
                        {accessionDataItem?.groupNameForFish && accessionDataItem.groupNameForFish.length > 0 && accessionDataItem?.groupNameForFish.map((item, index) =>
                            <div key={index} className="d-flex">
                                <div className="" style={{ width: "0.24447in"}}>
                                    <Nabl item={item} />
                                </div>
                                <div key={index} className="d-flex  ps-1  col" style={{ fontFamily: "Arial", fontSize: "10pt" }}>
                                    <div className={`fw-bold `} style={{ fontFamily: "Arial", fontSize: '10pt' }} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                </div></div>
                        )}
                    </td>
                </tr>}

                {/* sample name */}
                { accessionDataItem?.data && accessionDataItem?.data.length > 0 && accessionDataItem?.methodNameAndSample && accessionDataItem?.methodNameAndSample.length > 0 && accessionDataItem?.methodNameAndSample.map((item, index) =>
                    <tr key={index} className="top-header">
                        <td colSpan={4}>
                            <div className=" fw-bold" style={{ fontSize: "8pt", padding: "2pt", border: "none",paddingLeft:'28px' }}>
                                <div dangerouslySetInnerHTML={{ __html:  `(${item?.SampleDesc ?? ''})` }} />
                            </div>

                        </td>
                    </tr>)}

                {accessionDataItem?.data && accessionDataItem?.data.length > 0 && accessionDataItem?.data?.map((item, index) =>
                    <React.Fragment key={index}>

                        {index == 0 && <tr style={{ fontFamily: 'Arial', fontSize: "10pt" }} className="fw-bold top-header" >
                            <td className=" text-decoration-underline" scope="col" style={{width:'36%', paddingLeft:"34px"}}>Investigation</td>
                            <td className=" text-decoration-underline" scope="col">Observed Value</td>
                            <td className=" text-decoration-underline" >Unit</td>
                            <td className=" text-decoration-underline" >Biological Reference Interval</td>
                        </tr>}
                        {(!item.InvestigationID || item.InvestigationID <= 0) && (item.OutputGroupingCode == "NeedinHeader" || item.Name.includes("<B><I><U>")) &&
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

                                            <div style={{  }} dangerouslySetInnerHTML={{ __html: `<b>${item.Name}</b>${!item.SampleName ? (!item.MethodName ? "" : "<br/>") : "<br/>"}${item.MethodName ? `(${item.MethodName})` : ""}` }} />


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
                            item.OutputInvestigationCode == "Electro" ||
                            item.InvestigationID <= 0 ||
                            ((item.ReferenceRange?.trim()) || (item.Units?.trim())) &&
                            <tr style={{ fontFamily: 'Arial', fontSize: "10pt" }}>

                                {/* Name Cell */}
                                <td style={{ verticalAlign: "top" }} className="py-1">
                                    <div className="d-flex">
                                        <div className="" style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                                        <div style={{ border: 'none' }}>
                                            <div
                                                style={{ }}
                                                dangerouslySetInnerHTML={{ __html: `<b>${item.Name}</b>${!item.SampleName ? (!item.MethodName ? "" : "<br/>") : "<br/>"}${item.MethodName ? `(${item.MethodName})` : ""}` }}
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
                        {!item.Notes.trim() ? null :
                            <TabluarInterpretationMultiColumnNew99 style={{paddingLeft:"32px"}} tableStyle={{lineHeight:'1.1'}}  colSpan={4} object={convertInterpretationTo(accessionDataItem?.interpretationList.filter(t => t.invId == item.InvestigationID))} />
                        }
                        {!item.SubGroupInterpretation ? null :
                            <TabluarInterpretationMultiColumnNew99 style={{paddingLeft:"32px"}} tableStyle={{lineHeight:'1.1'}} colSpan={4} object={convertInterpretationTo(accessionDataItem?.interpretationList.filter(t => t.grpId == item.GrpID))} />
                        }
                    </React.Fragment>
                )}

                {/* SubElectroImages */}
                {accessionDataItem?.imagesForImmulite && accessionDataItem?.imagesForImmulite.length > 0 && accessionDataItem?.imagesForImmulite.map((item, index) =>
                    item.ServerFilePath &&
                    <tr style={{  }} key={index}>
                    <td colSpan={4}>
                      <img
                        src={item?.ServerFilePath}
                        alt="Image4"
                        style={{
                            width:'6.40687in',
                          objectFit: "contain",
                          borderStyle: "none",height: "700px"
                        }}
                      />
                    </td>
                  </tr>
                  
                )}


                {/* SubElectroImagesFromDB */}
                {accessionDataItem?.imagesForImmulite && accessionDataItem?.imagesForImmulite.length > 0 && accessionDataItem?.imagesForImmulite.map((item, index) =>
                    item.ImageSource &&
                  
                    <tr key={index} style={{  }}>
                    <td colSpan={4}>
                      <img
                        src={`data:image/jpeg;base64,${item?.ImageSource}`}
                        alt="Image4"
                        style={{
                            width:'6.08396in',
                          objectFit: "contain",
                          border: "none",height: "700px"
                        }}
                      />
                    </td>
                  </tr>
                  

                )}


            </Page>

            )}
        </>
    );
};

export default Template99;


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
        let accessionData = []

        if (accession().length > 0) {
            const accessionValues = accession().split(",");
            for (let i = 0; i < accessionValues.length; i++) {
            let [
                data,
                groupNameForFish,
                methodNameAndSample,
                imagesForImmulite,
                ...imageSourceResponses
            ] = await Promise.all([
                getInvestigationValuesElectro(pVisitId, orgId, templateId, accessionValues[i]),
                getCommonGroupNameForFish(pVisitId, orgId, templateId, accessionValues[i]),
                getMethodNameandSample(pVisitId, orgId, templateId, accessionValues[i]),
                getImagesforIMMULITE(pVisitId, orgId, templateId, accessionValues[i]),
                ...imageSourcePromises
            ]);
            let accessionNumbers = accession();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 99), ...interpretation]);
            let interpretationList = interpretationRes.flat()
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
            let grouped2 = imagesForImmulite.reduce((acc, item) => {
                const key = `${item.ImageID}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            imagesForImmulite = Object.values(grouped2).flat().sort((a) => {
                if (a.ImageID) {
                    return a.ImageID;
                }
            })
            accessionData.push({reportTemplate, pVisitId, imagesForImmulite, methodNameAndSample, groupNameForFish, orgId, patientDetails, barcode, data, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false })
        }
            return {
                props: { accessionData },     
                   };
            
        } else {
            return {
                props: { accessionData: [] },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { accessionData: [] },
        };
    }
}