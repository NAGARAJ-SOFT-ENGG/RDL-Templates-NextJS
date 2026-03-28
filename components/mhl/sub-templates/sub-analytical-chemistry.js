

// import React from "react"
// import TabluarInterpretationMultiColumn from "./tabular-interpretation-multi-column"

// export default function SubAnalyticalChemistry({ pVisitId, orgId, accessionNumber, order }) {

   
//     return (
//         <>
//             {subAnalyticalIVRSFP && subAnalyticalIVRSFP.length > 0 && subAnalyticalIVRSFP?.map((item, index) =>
//               <React.Fragment key={index}>
//               item?.Name?.includes("<B>") &&

//                 <div className="d-flex justify-content-center" dangerouslySetInnerHTML={{ __html: `${item?.Name}` }} />

//             )}
//             <table className="col-12 table table-bordered border-1 border-dark">
//                 <thead>
//                     <tr>
//                         <th></th>
//                         <th></th>
//                         <th className="text-nowrap">Observed Value</th>
//                         <th className="text-nowrap">Reference Range</th>
//                         <th className="text-nowrap d-flex justify-content-center">Disease Association</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {subAnalyticalIVRSFP?.map((item, index) =>
//                         !item?.Name?.includes("<B>") &&
//                         <tr>
//                             <td>
//                             </td>
//                             <td className="text-nowrap d-flex">{item.Name}</td>
//                             <td className="text-nowrap">{item.Result}</td>
//                             <td className="text-nowrap">{item.ReferenceRange}</td>
//                             <td><div dangerouslySetInnerHTML={{ __html: `${item?.Notes}` }} /></td>
//                         </tr>
//                     )}
//                 </tbody>
//             </table>
//             <TabluarInterpretationMultiColumn pVisitId={pVisitId} orgId={orgId} id={''} />
//             </React.Fragment>
//         </>

//     )
// }