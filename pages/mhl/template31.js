import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiography, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getMethodNameandSample } from "@/services/template31-services";
import { getRandDReportvalues } from "@/services/template31-services";
import DataSeperator from "@/utils/dataSeperator";
import { handleAccession, handleTemplateId } from "@/utils/utils";
import React from "react";
// template No   : 31 
// template name : RAndDValuesReport


const Template31 = ({ accessionData }) => {

  return (
    <>


      {/* {data && data.length > 0 && data.map((item, index) => {
  const matchingInterItems = methodNameAndSample?.filter(interItem => interItem?.GroupID == item?.Groupid); */}

      {/* console.log(methodNameAndSample,'guhuh')
  return ( */}
      <>
      {accessionData && accessionData?.length > 0 && accessionData.map((accessionDataItem, aIndex) =>

          <Page key={aIndex} noHeader templateId={31} data={accessionDataItem?.patientDetails[0]} barcode={accessionDataItem?.barcode} image={""} orgs={accessionDataItem?.orgs} pVisitId={accessionDataItem?.pVisitId} inv={accessionDataItem?.imageSource} bgImage={accessionDataItem?.image} imageData={accessionDataItem?.orgs} draftStatus={accessionDataItem?.draftStatus} nablData={accessionDataItem?.nablData} stationary={accessionDataItem?.stationary}>
            {/* Test Name */}
            {accessionDataItem?.groupNameForFish && accessionDataItem?.groupNameForFish.length > 0 && accessionDataItem?.groupNameForFish.map((item,index)=>
            <tr style={{ height: '0.25971in', fontSize: "10pt" }} key={index} >
              <td style={{
                padding: '2pt',
                border: 'none',
                fontWeight: 'bold',
                fontSize: "10pt"
              }}>
                <div className="d-flex">

                  <div style={{ width: "0.24447in" }}>{item.IsNabl && <Nabl item={item} />}</div>
                  <div>Test Name</div></div>
              </td>

              <td colSpan={3} style={{
                padding: '2pt',
                border: 'none',
                fontWeight: 'bold',
              }}>
                : {item.NAME}
              </td>
            </tr>
           )}


            {/* Specimen - row 2 */}
            {accessionDataItem?.methodNameAndSample && accessionDataItem?.methodNameAndSample.length > 0 && accessionDataItem?.methodNameAndSample.map((interItem, interIndex) => (


              <tr key={interIndex} style={{ height: '0.25971in', fontSize: "10pt", width: '' }}>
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
                  <strong>:</strong> {interItem.SampleDesc}
                </td>
              </tr>

            ))}


            {/* Method name */}
            {accessionDataItem?.methodNameAndSample && accessionDataItem?.methodNameAndSample.length > 0 && accessionDataItem?.methodNameAndSample.map((interItem, interIndex) =>
              <tr key={interIndex} style={{ height: '0.25971in', fontSize: "10pt" }}>
                <td style={{
                  padding: '2pt',
                  border: 'none',
                  fontWeight: 'bold',
                }}>
                  <div className="d-flex">
                    <div style={{ width: "0.24447in" }} />
                    <div>Method</div> </div>
                </td>
                <td style={{
                  padding: '2pt',
                  border: 'none',

                }} colSpan={3}>
                  <strong>:</strong> {interItem.MethodName}
                </td>
              </tr>)}

            {/* Result */}
            {accessionDataItem?.data && accessionDataItem?.data.length > 0 && accessionDataItem?.data.map((item, index) => (
              <>
                <tr style={{ height: '0.25971in' }} >
                  <td style={{
                    padding: '2pt',
                    border: 'none',
                    fontWeight: 'bold',
                    fontSize: "10pt",
                    fontFamily: 'Trebuchet MS'
                  }}>
                    <div className="d-flex">

                      <div style={{ width: "0.24447in" }} />
                      <div>Results</div></div>
                  </td>

                  <td colSpan={3} style={{
                    padding: '2pt',
                    border: 'none',
                    fontWeight: 'bold',
                  }}>
                    :
                  </td>
                </tr>

                <>
                  <tr style={{ height: '0.03125in', fontFamily: 'Tahoma', fontSize: '9pt', }}>
                    <td colSpan={4}>

                      <div className="d-flex w-100">
                        <div style={{ width: "0.24447in" }}>{item.IsNabl == 1 && <Nabl item={item} />}</div>
                        <div
                          style={{
                            border: '1px solid black',
                            paddingLeft: '2pt',
                            paddingRight: '2pt',
                            paddingTop: '2pt',
                            paddingBottom: '2pt',
                            textAlign: 'left',
                            width: '2.9028in'
                          }}

                        >

                          <p style={{ fontWeight: 'bold', margin: 0 }} className="mb-0"> {item.NAME}</p>
                        </div>
                        <div
                          style={{
                            border: '1px solid black',
                            paddingLeft: '2pt',
                            paddingRight: '2pt',
                            paddingTop: '2pt',
                            paddingBottom: '2pt',
                            textAlign: 'left',
                            width: '4.33208in'

                          }}
                        >
                          <p style={{ fontWeight: 'bold', margin: 0 }} className="mb-0">{/* Replace with dynamic value */} {item.Value}</p>
                        </div></div>
                    </td>
                  </tr>

                  {/* Conditional row based on MedicalRemarks */}
                  {item.MedicalRemarks && (
                    <tr >

                      <td colSpan={4}
                        style={{
                          padding: '2pt',
                          borderBottom: 'none',
                          borderLeft: 'none',
                          borderRight: 'none',
                          fontSize: '10pt',
                          lineHeight:"16px"
                        }}
                      >
                        <p
                          className="ps-4"
                          style={{
                            margin: 0,
                          }}
                          dangerouslySetInnerHTML={{
                            __html: `<br/><b>Comments :</b> ${item?.MedicalRemarks}`,
                          }}
                        />
                      </td>
                    </tr>)}</>


                <tr key={index} >
                  <td colSpan={4} className="pt-4 ps-4" style={{ paddingTop: "2pt", border: 'none', lineHeight: "16px" }}>
                    <p

                    // dangerouslySetInnerHTML={{ __html: item.Interpretation }}
                    />
                    <DataSeperator tableStyle={{ lineHeight: '16px', fontSize: "10pt" , paddingLeft:"20px"}} htmlString={item.Interpretation} colSpan={4} />
                  </td>

                </tr>
              </>
            ))}


          </Page>)}

      </>
      {/* ); */}
      {/* })} */}






    </>
  );
};

export default Template31;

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
    let accessionData = []
    if (accession().length > 0) {

      const accessionValues = accession().split(",");

      for (let i = 0; i < accessionValues.length; i++) {

        const [
          data,
          groupNameForFish,
          methodNameAndSample,
          ...imageSourceResponses
        ] = await Promise.all([
          getRandDReportvalues(pVisitId, orgId, templateId, accessionValues[i]),
          getCommonGroupNameForFish(pVisitId, orgId, templateId, accessionValues[i]),
          getMethodNameandSample(pVisitId, orgId, templateId, accessionValues[i]),
          ...imageSourcePromises
        ]);
        // const accessionValues = accession().split(",");
        // const promises = accessionValues.map(item => {
        //   return getMethodNameandSample(pVisitId, orgId, 31, item);
        // });

        // let methodNameAndSample = await Promise.all(promises);
        // methodNameAndSample = methodNameAndSample.flat()
        let accessionNumbers = accession()
        const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
        let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
        const [draftStatus, orgs, pendingList,] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accessionValues[i]), getCommonTemplateForORGS(pVisitId, orgId, 31), getPendingListPendingItems(pVisitId, orgId),])
        let stationaryValue = stationary !== undefined && stationary != null ? stationary : false
        let image = stationaryValue == "true" && draftStatus && draftStatus.length > 0 && draftStatus[0].Stationary == "True" ? orgs && orgs.length > 0 && orgs[0]?.WithStationary : orgs[0]?.WithOutStationary
        image = stationaryValue == "false" ? "" : image

        accessionData.push({ reportTemplate, pVisitId, methodNameAndSample, groupNameForFish, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false })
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