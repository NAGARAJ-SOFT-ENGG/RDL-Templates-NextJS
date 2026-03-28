
import React, { useEffect, useState } from "react";


export default function ChromosomsSubReport({imgsForChromosoms}) {
    return(
        <>
        <table>
  <tbody>
    <tr>
      <td style={{ width: '1.64375in' }}></td>
      <td style={{ width: '2.88208in' }}></td>
      <td style={{ width: '2.24271in' }}></td>
      <td style={{ width: '0.20833in' }}></td>
    </tr>
    {/* Add more <tr> elements here as needed */}

    <tr style={{ height: '0.25in' }}>
  <td colSpan={4} style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'center' }}>
    <div style={{ fontSize: '11pt', fontWeight: 'bold' }}>
       REPORT OF KARYOTYPE ANALYSIS
    </div>
  </td>
  </tr>

  {imgsForChromosoms && imgsForChromosoms.length > 0 && imgsForChromosoms.map((item, index)=>
  <>
  {(item.id % 2 === 1) ? 
  (<tr style={{ height: '4.125in' }} key={index}>
  <td colSpan={4} style={{ border: 'none', paddingTop: '5pt' }}>
    <img 
      src={`data:image/jpeg;base64,${item.ImageSource}`} 
      alt="Image description" 
      style={{ width: '100%', height: 'auto', objectFit: 'contain' }} 
    />
  </td>
  
</tr>) : null }

{/* <tr style={{ height: '2.08911in' }}>
<td colSpan={2} style={{ border: 'none' }}>
{item.ResultType && item.ResultType.includes("^") 
    ? item.ResultType.replace("^", "").substring(0, item.ResultType.indexOf("^")) 
    : ""}
</td>
<td colSpan={2} style={{ border: 'none' }}>
{item.ResultValue && item.ResultValue.includes("^") 
    ? item.ResultValue.replace("^", "").substring(0, item.ResultValue.indexOf("^")) 
    : ""}
</td>
<td colSpan={2} style={{ border: 'none' }}>
{item.ResultType && item.ResultType.includes("^") 
    ? item.ResultType.slice(item.ResultType.indexOf("^") + 1).replace(/^\^/, "") 
    : ""}
</td>
<td colSpan={2} style={{ border: 'none' }}>
{item.ResultValue && item.ResultValue.includes("^")
    ? item.ResultValue.slice(item.ResultValue.indexOf("^") + 1).replace(/\^/g, "")
    : ""}
</td>
</tr> */}

<tr style={{ height: '2.08911in' }}>
  <td colSpan={2} style={{ border: 'none' }}>
    <div style={{ border: 'none', position: 'relative', height: '0.65625in', width: '4.04167in' }}>
      <div style={{ position: 'absolute', top: '0.02083in', left: '0', height: '0.25in', width: '1.61792in', padding: '2pt' }}>
        <span style={{ fontSize: '9pt', fontWeight: 'bold' }}>
          {item.ResultType1}
        </span>
      </div>
      <div style={{ position: 'absolute', top: '0.35417in', left: '0', height: '0.25in', width: '1.59292in', padding: '2pt' }}>
        <span style={{ fontSize: '9pt', fontWeight: 'bold' }}>
          {item.ResultType2}
        </span>
      </div>
      <div style={{ position: 'absolute', top: '0.02083in', left: '1.66458in', height: '0.25in', width: '2.37709in', padding: '2pt' }}>
        <span style={{ fontSize: '9pt', fontWeight: 'bold' }}>
          {": " + item.ResultValue1}
        </span>
      </div>
      <div style={{ position: 'absolute', top: '0.35417in', left: '1.63333in', height: '0.30208in', width: '2.40834in', padding: '2pt' }}>
        <span style={{ fontSize: '9pt', fontWeight: 'bold' }}>
          {": " + item.ResultValue2}
        </span>
      </div>
    </div>
  </td>
  <td></td>
  <td colSpan={2} style={{ border: 'solid', paddingTop: '5pt' }}>
    <img 
      src={`data:image/jpeg;base64,${item.ImageSource}`} 
      alt="Image description" 
      style={{ width: '100%', height: 'auto', objectFit: 'contain' }} 
    />
  </td>
  <td></td>
</tr>
</>
)}
<br />
   <tr style={{ height: '2.08911in' }}>
     <td colSpan={12} style={{ border: 'none' }}>
        <p>Note : Results are interpreted on the basis of all metaphases analyzed. This Karyotype is only a representation.</p>
     </td>
   </tr>

  </tbody>
</table>
        </>
    )
   
}