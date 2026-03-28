import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonMethodNameAndSample, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getMethodNameAndSample, getRandDReportValues } from "@/services/p2694";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getSubAnalyticalChemistryGroupNameForFish } from "@/services/sub-analytical-chemistry";
import { getRanddReportValuesInter, getRanddReportValuesP2696 } from "@/services/template45-services";
// import { getRandDReportvalues } from "@/services/template49-services";
// import { getMethodNameandSample } from "@/services/template83-services";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 * 
 * template No   : 45
 * template name : P2696
 * 
 */

const Template45 = ({ pVisitId, randReportInter, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image, stationary }) => {
 
    return (
        <>
            <Page templateId={45} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}><Nabl item={item} /></div>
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
                {/* results */}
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
                                Results
                            </p>
                        </div>

                    </td>
                </tr>

                {/* table */}
             
                <tr style={{}}>
                    <td colSpan={4} style={{paddingLeft:'26px',fontSize:'10pt'}}>
                        <table style={{}}>
                            <tbody>
                                <>
                                <tr style={{ height: '0.25in',}}>
  <td style={{ 
    border: '1pt solid', 
    paddingLeft: '2pt', 
    paddingRight: '2pt', 
    paddingTop: '2pt', 
    paddingBottom: '2pt', 
    textAlign: 'center' ,width:'1.01401in',display:'' 
  }}>
    <span style={{ fontWeight: 'bold' }}>Ataxia</span>
  </td>
  <td style={{ 
    border: '1pt solid', 
    paddingLeft: '2pt', 
    paddingRight: '2pt', 
    paddingTop: '2pt', 
    paddingBottom: '2pt', 
    textAlign: 'center' ,width:'2.51235in',display:'' 
  }}>
    <span style={{ fontWeight: 'bold' }}>CAG Repeats</span>
  </td>
  <td style={{ 
    borderTop: '1pt solid black', 
    borderBottom: '1pt solid black', 
    borderRight: '1pt solid black', 
    paddingLeft: '2pt', 
    paddingRight: '2pt', 
    paddingTop: '2pt', 
    paddingBottom: '2pt', 
    textAlign: 'center' ,width:'4.00768in'
  }}>
    <span style={{ fontWeight: 'bold' }}>Interpretation</span>
  </td>
</tr>

{data && data.length > 0 && data.map((item, index) => {
  const matchingInterItems = randReportInter?.filter(interItem => interItem?.Invname.trim() == item?.Invname.trim());
  
  return (
    <tr key={index} style={{ height: '0.25in' }}>
      <td style={{ 
        border: '1pt solid', 
        paddingLeft: '2pt', 
        paddingRight: '2pt', 
        paddingTop: '2pt', 
        paddingBottom: '2pt', 
        textAlign: 'center', 
        width: '1.01401in' 
      }}>
        <span style={{ fontWeight: 'bold' }} dangerouslySetInnerHTML={{ __html: item?.Invname }} />
      </td>
      <td style={{ 
        border: '1pt solid', 
        paddingLeft: '2pt', 
        paddingRight: '2pt', 
        paddingTop: '2pt', 
        paddingBottom: '2pt', 
        textAlign: 'center', 
        width: '2.51235in' 
      }}>
        <span style={{ fontWeight: 'bold' }} dangerouslySetInnerHTML={{ __html: item?.Value }} />
      </td>

      {matchingInterItems && matchingInterItems.length > 0 && matchingInterItems.map((interItem, interIndex) => (
        <td key={`${index}-${interIndex}`} style={{ 
          borderTop: '1pt solid black', 
          borderBottom: '1pt solid black', 
          borderRight: '1pt solid black', 
          paddingLeft: '2pt', 
          paddingRight: '2pt', 
          paddingTop: '2pt', 
          paddingBottom: '2pt', 
          textAlign: 'center' 
        }}>
          <span style={{ fontWeight: 'bold' }} dangerouslySetInnerHTML={{ __html: interItem?.Value }} />
        </td>
      ))}
    </tr>
  );
})}


                                </>
                            </tbody>
                        </table>
                    </td>
                </tr>

                {/* MedicalRemarks */}

                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px', fontSize: '10pt' }}>
                        <table style={{}}>
                            <thead>
                                <tr>
                                    <th style={{ width: '2.793inin' }}></th>
                                    <th style={{ width: '4.70737in' }}></th>
                                </tr>
                            </thead>
                            <tbody>
                                {randReportInter && randReportInter.length > 0 && randReportInter.map((item, index) => {
                                    (item?.MedicalRemarks == "" || !item?.MedicalRemarks) ? null :
                                        <tr style={{ height: '0.03125in' }} key={index}>
                                            <td colSpan={2} style={{ padding: '2pt', textAlign: 'left', verticalAlign: 'bottom' }}>
                                                <span
                                                    style={{ fontWeight: 'bold' }}
                                                    dangerouslySetInnerHTML={{ __html: `<b>Comments :</b> ${item?.MedicalRemarks}` }}>
                                                </span>
                                            </td>
                                            <td></td>
                                        </tr>
                                })}
                            </tbody>
                        </table>
                    </td>
                </tr>


                {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                    item.MethodName.trim() == "" ? null :
                        <tr style={{ height: '0.25971in', fontSize: "10pt" }} key={index}>
                            <td style={{
                                padding: '2pt',
                                border: 'none',
                                fontWeight: 'bold',
                                fontSize: "10pt",
                                marginTop: '15px'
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

                {/* text static */}
                <tr>
                    <td colSpan={4} style={{ paddingLeft: "26px", fontSize: "10pt" }}>
                        <div style={{
                            marginTop: '',
                            paddingLeft: '2pt',
                            paddingRight: '2pt',
                            paddingTop: '2pt',
                            paddingBottom: '2pt',
                            border: 'none'
                        }}>
                            <p>
                            The accuracy of CAG repeat length may vary by +/- 1 triplet for smaller normal alleles and by +/- 3 for expanded alleles as per the reported guidelines and for SCA6 - The accuracy of CAG repeat length may vary by +/- 1 triplet for smaller normal alleles and expanded alleles as per the reported guidelines (Sequeiros etal; 2007)
                            </p>
                        </div>
                    </td>

                </tr>

                {/* interpretation static heading */}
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

                {/* table */}
                <>
                    <tr>
                        <td colSpan={4} style={{ paddingLeft: "25px",fontSize:'10pt' }}>
                            <table style={{ width: '', border: 'none', left: '0.37268in', height: '0.2566in', margin: '0', }}>

                                <tbody>
                                <tr style={{ height: '0.28343in' }}>
                                        <td style={{ border: '1pt solid', verticalAlign: 'middle', padding: '2pt', textAlign: 'center', width: '1.07417in'}}>
                                            <span style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none' }}>Ataxia</span>
                                        </td>
                                        <td style={{ border: '1pt solid', verticalAlign: 'middle', padding: '2pt', textAlign: 'center', width: '0.94593in' }}>
                                            <span style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none' }}>Gene</span>
                                        </td>
                                        <td style={{ border: '1pt solid', verticalAlign: 'middle', padding: '2pt', textAlign: 'center', width: '1.2677in' }}>
                                            <span style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none' }}>Repeat</span>
                                        </td>
                                        <td style={{ border: '1pt solid', verticalAlign: 'middle', padding: '2pt', textAlign: 'center', width: '1.08482in' }}>
                                            <span style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none' }}>Normal</span>
                                        </td>
                                        <td style={{ border: '1pt solid', verticalAlign: 'middle', padding: '2pt', textAlign: 'center', width: '1.08482in' }}>
                                            <span style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none', color: '#000000' }}>Uncertain</span>
                                        </td>
                                        <td style={{ border: '1pt solid', verticalAlign: 'middle', padding: '2pt', textAlign: 'center', width: '1.08482in'}}>
                                            <span style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none', color: '#000000' }}>Reduced<br />Penetrance</span>
                                        </td>
                                        <td style={{ border: '1pt solid', verticalAlign: 'middle', padding: '2pt', textAlign: 'center', width: '1.03273in' }}>
                                            <span style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none' }}>Full Penetrance</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td colSpan={4} style={{ paddingLeft: "25px",fontSize:'10pt' }}>
                            <table style={{ width: '', border: 'none', left: '0.37268in', height: '0.2566in', margin: '0',marginTop:'-1px' }}>

                                <tbody>
                                    <tr style={{ height: '0.28343in' }}>
                                        <td style={{ border: '1pt solid', verticalAlign: 'middle', padding: '2pt', textAlign: 'center', width: '1.07417in'}}>
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', color: '#000000' }}>
                                                SCA1
                                            </span>
                                        </td>
                                        <td style={{ border: '1pt solid', verticalAlign: 'middle', padding: '2pt', textAlign: 'center', width: '0.94593in' }}>
                                            <span style={{ fontStyle: 'italic', fontWeight: 'normal', textDecoration: 'none' }}>
                                                ATXN1
                                            </span>
                                        </td>
                                        <td style={{ border: '1pt solid', verticalAlign: 'middle', padding: '2pt', textAlign: 'center', width: '1.2677in' }}>
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', color: '#000000' }}>
                                                (CAG)n (CAT)n (CAG)n
                                            </span>
                                        </td>
                                        <td style={{ border: '1pt solid', verticalAlign: 'middle', padding: '2pt', textAlign: 'center', width: '1.08482in' }}>
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', color: '#000000' }}>
                                                6–38; 39–44
                                            </span>
                                            <br />
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', color: '#000000' }}>
                                                CAT interrupted
                                            </span>
                                        </td>
                                        <td style={{ border: '1pt solid', verticalAlign: 'middle', padding: '2pt', textAlign: 'center', width: '1.08482in'}}>
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', color: '#000000' }}>
                                                -
                                            </span>
                                        </td>
                                        <td style={{ border: '1pt solid', verticalAlign: 'middle', padding: '2pt', textAlign: 'center', width: '1.08482in' }}>
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', color: '#000000' }}>
                                                -
                                            </span>
                                        </td>
                                        <td style={{ border: '1pt solid', verticalAlign: 'middle', padding: '2pt', textAlign: 'center', width: '1.03273in' }}>
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', color: '#000000' }}>
                                                39–44 CAGs uninterrupted;
                                            </span>
                                            <br />
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', color: '#000000' }}>
                                                45-91
                                            </span>
                                        </td>

                                    </tr>
                                </tbody>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan={4} style={{ paddingLeft: "25px" }}>
                            <table style={{ width: '', border: 'none', left: '0.37268in', height: '0.2566in',fontSize:'10pt' ,marginTop:'-1px' }}>

                                <tbody>
                                    <tr style={{ height: '0.28343in' }}>
                                        <td style={{
                                            border: '1pt solid',
                                            verticalAlign: 'middle',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                            width: '1.07417in',
                                        }}>
                                            <span style={{ color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                                SCA2
                                            </span>
                                        </td>
                                        <td style={{
                                            border: '1pt solid',
                                            verticalAlign: 'middle',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center', width: '0.94593in',
                                        }}>
                                            <span style={{ fontWeight: 'normal', fontStyle: 'italic', textDecoration: 'none' }}>
                                                ATXN2
                                            </span>
                                        </td>
                                        <td style={{
                                            border: '1pt solid',
                                            verticalAlign: 'middle',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center', width: '1.2677in',
                                        }}>
                                            <span style={{ color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                                [(CAG)n CAA (CAG)n]n
                                            </span>
                                        </td>
                                        <td style={{
                                            border: '1pt solid',
                                            verticalAlign: 'middle',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center', width: '1.08482in',
                                        }}>
                                            <span style={{ color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                                14–31
                                            </span>
                                        </td>
                                        <td style={{
                                            border: '1pt solid',
                                            verticalAlign: 'middle',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center', width: '1.08482in',
                                        }}>
                                            <span style={{ color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                                32–34
                                            </span>
                                        </td>
                                        <td style={{
                                            border: '1pt solid',
                                            verticalAlign: 'middle',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center', width: '1.08482in',
                                        }}>
                                            <span style={{ color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                                -
                                            </span>
                                        </td>
                                        <td style={{
                                            border: '1pt solid',
                                            verticalAlign: 'middle',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center', width: '1.03273in',
                                        }}>
                                            <span style={{ color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                                35–500
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </td>
                    </tr>
                    
                    <tr>
                        <td colSpan={4} style={{ paddingLeft: "25px" }}>
                            <table style={{ width: '', border: 'none', left: '0.37268in', height: '0.2566in',fontSize:'10pt' ,marginTop:'-1px' }}>

                                <tbody>
                                    <tr style={{ height: "0.28343in" }}>
                                        <td style={{ border: "1pt solid", verticalAlign: "middle", padding: "2pt", textAlign: "center", width: '1.07417in' }}>
                                            <span style={{ fontFamily: "Tahoma", fontStyle: "normal", fontWeight: "normal", color: "#000000" }}>
                                                MJD/SCA3
                                            </span>
                                        </td>
                                        <td style={{ border: "1pt solid", verticalAlign: "middle", padding: "2pt", textAlign: "center", width: '0.94593in' }}>
                                            <span style={{ fontFamily: "Tahoma", fontStyle: "italic", fontWeight: "normal" }}>
                                                ATXN3
                                            </span>
                                        </td>
                                        <td style={{ border: "1pt solid", verticalAlign: "middle", padding: "2pt", textAlign: "center", width: '1.2677in' }}>
                                            <span style={{ fontFamily: "Tahoma", fontStyle: "normal", fontWeight: "normal", color: "#000000" }}>
                                                (CAG)2 CAA AAG
                                            </span>
                                            <br />
                                            <span style={{ fontFamily: "Tahoma", fontStyle: "normal", fontWeight: "normal", color: "#000000", }}>
                                                CAG CAA
                                            </span>
                                            <div style={{ fontFamily: "Tahoma", fontStyle: "normal", fontWeight: "normal", color: "#000000" }}>
                                                (CAG)n
                                            </div>
                                        </td>
                                        <td style={{ border: "1pt solid", verticalAlign: "middle", padding: "2pt", textAlign: "center", width: '1.08482in' }}>
                                            <span style={{ fontFamily: "Tahoma", fontStyle: "normal", fontWeight: "normal", color: "#000000" }}>
                                                11–44
                                            </span>
                                        </td>
                                        <td style={{ border: "1pt solid", verticalAlign: "middle", padding: "2pt", textAlign: "center", width: '1.08482in'}}>
                                            <span style={{ fontFamily: "Tahoma", fontStyle: "normal", fontWeight: "normal", color: "#000000" }}>
                                                45–59
                                            </span>
                                        </td>
                                        <td style={{ border: "1pt solid", verticalAlign: "middle", padding: "2pt", textAlign: "center", width: '1.08482in'}}>
                                            <span style={{ fontFamily: "Tahoma", fontStyle: "normal", fontWeight: "normal", color: "#000000" }}>
                                                -
                                            </span>
                                        </td>
                                        <td style={{ border: "1pt solid", verticalAlign: "middle", padding: "2pt", textAlign: "center", width: '1.03273in' }}>
                                            <span style={{ fontFamily: "Tahoma", fontStyle: "normal", fontWeight: "normal", color: "#000000" }}>
                                                61–87
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan={4} style={{ paddingLeft: "25px" }}>
                            <table style={{ width: '', border: 'none', left: '0.37268in', height: '0.2566in',fontSize:'10pt',marginTop:'-1px'  }}>

                                <tbody>
                                    <tr style={{ height: '0.28343in' }}>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center',
                                                color: '#000000', width: '1.07417in'
                                            }}
                                        >
                                            <span style={{ fontFamily: 'Tahoma' }}>
                                                SCA6
                                            </span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '0.94593in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'italic', color: '#000000', fontFamily: 'Tahoma' }}>
                                                CACNA1A
                                            </span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.2677in'
                                            }}
                                        >
                                            <span style={{ color: '#000000' }}>
                                                (CAG)n
                                            </span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.08482in'
                                            }}
                                        >
                                            <span style={{ color: '#000000' }}>
                                                4–18
                                            </span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.08482in'
                                            }}
                                        >
                                            <span style={{}} />
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.08482in'
                                            }}
                                        >
                                            <span style={{ color: '#000000' }}>
                                                19
                                            </span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.03273in'
                                            }}
                                        >
                                            <span style={{ color: '#000000' }}>
                                                20-33
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan={4} style={{ paddingLeft: "25px" }}>
                            <table style={{ width: '', border: 'none', left: '0.37268in', height: '0.2566in',fontSize:'10pt' ,marginTop:'-1px' }}>

                                <tbody>
                                    <tr style={{ height: '0.28343in' }}>
                                        <td
                                            style={{
                                                border: '1pt solid ',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.07417in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', color: '#000000' }}>SCA7</span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '0.94593in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'italic', fontWeight: 'normal' }}>ATXN7</span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.2677in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', color: '#000000' }}>(CAG)n</span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.08482in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', color: '#000000' }}>4–19</span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.08482in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', color: '#000000' }}>28–33</span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.08482in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', color: '#000000' }}>34–35</span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.03273in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', color: '#000000' }}>36–460</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan={4} style={{ paddingLeft: "25px" }}>
                            <table style={{ width: '', border: 'none', left: '0.37268in', height: '0.2566in',fontSize:'10pt', marginTop:'-1px' }}>

                                <tbody>

                                    <tr style={{ height: '0.28343in' }}>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.07417in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', color: '#000000' }}>SCA12</span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '0.94593in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'italic', fontWeight: 'normal', color: '#000000' }}>PPP2R2B</span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.2677in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', color: '#000000' }}>(CAG)n</span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.08482in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', color: '#000000' }}>4–32</span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.08482in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', color: '#000000' }}>40–45</span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.08482in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', color: '#000000' }}>-</span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.03273in'
                                            }}
                                        >
                                            <span style={{ fontStyle: 'normal', fontWeight: 'normal', color: '#000000' }}>51-78</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan={4} style={{ paddingLeft: "25px" }}>
                            <table style={{ width: '', border: 'none', left: '0.37268in', height: '0.2566in',fontSize:'10pt',marginTop:'-1px'  }}>

                                <tbody>

                                    <tr style={{ height: '0.26389in' }}>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.07417in'
                                            }}
                                            dangerouslySetInnerHTML={{ __html: 'SCA17' }}
                                        />
                                        <td
                                            style={{
                                                border: ' 1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center',
                                                fontStyle: 'italic', width: '0.94593in'
                                            }}
                                            dangerouslySetInnerHTML={{ __html: 'TBP' }}
                                        />
                                        <td
                                            style={{
                                                border: ' 1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.2677in'
                                            }}
                                            dangerouslySetInnerHTML={{
                                                __html: '(CAG)3 (CAA)3 (CAG)n CAACAGCAA (CAG)n CAACAG',
                                            }}
                                        />
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.08482in'
                                            }}
                                            dangerouslySetInnerHTML={{ __html: '25-42' }}
                                        />
                                        <td
                                            style={{
                                                border: ' 1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.08482in'
                                            }}
                                            dangerouslySetInnerHTML={{ __html: '-' }}
                                        />
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.08482in'
                                            }}
                                            dangerouslySetInnerHTML={{ __html: '43-48' }}
                                        />
                                        <td
                                            style={{
                                                border: ' 1pt solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center', width: '1.03273in'
                                            }}
                                            dangerouslySetInnerHTML={{ __html: '49-66' }}
                                        />
                                    </tr>

                                </tbody>
                            </table>
                        </td>
                    </tr>
                </>


                {/* clinical Background */}
                <>
                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt", }}>
                            <div style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}>
                                <span style={{ fontWeight: 'bold' }}>Clinical Background:</span>
                                <br />
                                <span style={{ color: '#000000' }}></span>
                                <br />

                            </div>

                        </td>1pt 
                    </tr>

                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt", }}>
                            <div style={{

                                // paddingLeft: '2pt',
                                // paddingRight: '2pt',
                                // paddingTop: '2pt',
                                // paddingBottom: '2pt',
                                border: 'none'
                            }}>
                                <ul style={{ listStyleType: 'disc', paddingLeft: '20px', textAlign: 'left',lineHeight:'1.2' }}>
                                    <li>Autosomal Dominant Cerebellar Ataxia (ADCA) is heterogeneous group of neurodegenerative disorders with variable expression and phenotypic overlap. Spinocerebellar ataxia (SCA) forms a part of ADCA.</li>

                                </ul>
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt", }}>
                            <div style={{

                                // paddingLeft: '2pt',
                                // paddingRight: '2pt',
                                // paddingTop: '2pt',
                                // paddingBottom: '2pt',
                                border: 'none'
                            }}>
                                <ul style={{ listStyleType: 'disc', paddingLeft: '20px', textAlign: 'left',lineHeight:'1.2' }}>
                                    <li>
                                    SCAs are characterized by a progressive incoordination of walking. In addition, they are often associated with poor coordination of hand movements, eye movements, and speech. </li>

                                </ul>
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt", }}>
                            <div style={{

                                // paddingLeft: '2pt',
                                // paddingRight: '2pt',
                                // paddingTop: '2pt',
                                // paddingBottom: '2pt',
                                border: 'none'
                            }}>
                                <ul style={{ listStyleType: 'disc', paddingLeft: '20px', textAlign: 'left',lineHeight:'1.2' }}>
                                    <li>There are about 35 subtypes of SCA known so far and are characterized by autosomal dominant inheritance. SCA1, 2, 3, 6, 7 and 12 are caused by CAG expansion and account for 50–65% of all cases of autosomal dominant ataxia.</li>

                                </ul>
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt", }}>
                            <div style={{

                                // paddingLeft: '2pt',
                                // paddingRight: '2pt',
                                // paddingTop: '2pt',
                                // paddingBottom: '2pt',
                                border: 'none'
                            }}>
                                <ul style={{ listStyleType: 'disc', paddingLeft: '20px', textAlign: 'left',lineHeight:'1.2' }}>
                                    <li>SCA17 is caused by expansion of CAG/CAA repeats in the TBP gene which is present on chr6q27.</li>

                                </ul>
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt", }}>
                            <div style={{

                                // paddingLeft: '2pt',
                                // paddingRight: '2pt',
                                // paddingTop: '2pt',
                                // paddingBottom: '2pt',
                                border: 'none'
                            }}>
                                <ul style={{ listStyleType: 'disc', paddingLeft: '20px', textAlign: 'left',lineHeight:'1.2' }}>
                                    <li>The onset of symptoms usually occurs after the age of 18 (“adult-onset”). Spinocerebellar ataxia is slowly progressive, which means that symptoms of the condition gradually worsen over a period of years. Some types of SCA can progress more rapidly than others. </li>

                                </ul>
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt", }}>
                            <div style={{

                                // paddingLeft: '2pt',
                                // paddingRight: '2pt',
                                // paddingTop: '2pt',
                                // paddingBottom: '2pt',
                                border: 'none'
                            }}>
                                <ul style={{ listStyleType: 'disc', paddingLeft: '20px', textAlign: 'left',lineHeight:'1.2' }}>
                                    <li>Brain scans such as magnetic resonance imaging (MRI) and computerized tomography (CT) of affected persons often show shrinkage or atrophy of the cerebellum that becomes more noticeable as the disease progresses. </li>

                                </ul>
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt", }}>
                            <div style={{

                                // paddingLeft: '2pt',
                                // paddingRight: '2pt',
                                // paddingTop: '2pt',
                                // paddingBottom: '2pt',
                                border: 'none'
                            }}>
                                <ul style={{ listStyleType: 'disc', paddingLeft: '20px', textAlign: 'left',lineHeight:'1.2' }}>
                                    <li>Diagnosis is based on the clinical picture, familial history, MRI scanning of the brain and spine, and spinal tap and ultimately on genetic testing. </li>

                                </ul>
                            </div>
                        </td>
                    </tr>
                    
                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt", }}>
                            <div style={{
                                border: 'none'
                            }}>
                                <ul style={{ listStyleType: 'disc', paddingLeft: '20px', textAlign: 'left',lineHeight:'1.2' }}>
                                    <li>Genetic testing is an important part of achieving a diagnosis of SCA because the symptoms between different types of SCA are similar. Differential diagnosis by a molecular genetic test determines the gene that has the trinucleotide repeat expansion and may assist in identification of additional carriers in the person’s family. Once the genetic defect has been characterized, the person’s family members may also be tested</li>

                                </ul>
                            </div>
                        </td>
                    </tr>
                </>

                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px', fontSize: '10pt' }} >
                        <div style={{

                            paddingLeft: '2pt',
                            paddingRight: '2pt',
                            paddingTop: '2pt',
                            paddingBottom: '2pt',
                            border: 'none'
                        }}>
                            <div style={{ fontWeight: 'bold', color: '#000000',marginBottom:'10px' }}>Note:</div>
                            
                            <div style={{ color: '#000000',marginBottom:'10px' }}>This has been developed and its performance is validated at Metropolis care Ltd.</div>

                            
                                                    </div>

                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px', fontSize: '10pt' }} >
                        <div style={{

                            paddingLeft: '2pt',
                            paddingRight: '2pt',
                            paddingTop: '2pt',
                            paddingBottom: '2pt',
                            border: 'none'
                        }}>
                           
                            <div style={{ fontWeight: 'bold', color: '#000000',marginBottom:'10px' }}>Limitation of the Assay:</div>
                            
                            
                           
                            <div style={{ color: '#000000',marginBottom:'10px' }}>Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due to selection of inappropriate specimens and contamination during specimen collection.</div>
                            
                          
                           
                            <div style={{ fontWeight: 'bold', color: '#000000',marginBottom:'10px' }}>Genetic Counseling is recommended for the patient and family members.</div>
                        
                            
                          
                            
                        </div>

                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px', fontSize: '10pt' }} >
                        <div style={{

                            paddingLeft: '2pt',
                            paddingRight: '2pt',
                            paddingTop: '2pt',
                            paddingBottom: '2pt',
                            border: 'none'
                        }}>
                              
                          
                            <span style={{ fontWeight: 'bold',marginBottom:'10px' }}>References:</span>
                            
                            <ul style={{ listStyleType: 'disc', paddingLeft: '20px', color: '#000000' }}>
                                <li>Sequeiros et al., 2010, European Journal of Human Genetics, 18, 1188–1195</li>
                                <li>Sumathipala et al., 2013, BMC Neurology 2013, 13:39</li>
                                <li>Spears eta al., 2010, Labmedicene, Vol. 41, No.1</li>
                            </ul>
                        </div>

                    </td>
                </tr>


            </Page>


        </>
    );
};

export default Template45;

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [data, groupNameForFish, methodNameAndSample, randReportInter, ...imageSourceResponses] = await Promise.all([getRanddReportValuesP2696(pVisitId, orgId, templateId, accession()), getSubAnalyticalChemistryGroupNameForFish(pVisitId, orgId, templateId, accession()), getMethodNameAndSample(pVisitId, orgId, templateId, accession()), getRanddReportValuesInter(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);

            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const uniqueIds = new Set();
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList,] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 45), getPendingListPendingItems(pVisitId, orgId),])
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, randReportInter, pVisitId, methodNameAndSample, groupNameForFish, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };

        } else {
            return {
                props: { reportTemplate: [], randReportInter: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
            }
        }
    } catch (e) {
        return {
            props: { reportTemplate: [], pVisitId: [], randReportInter: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
        };
    }
}
