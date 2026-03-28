
import React, { useEffect, useState } from "react";



export default function ChromosomsSubReportC0246({ imgsForChromosoms, invValuesReportKaryotype }) {
  return (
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
                Genome/Chromosome View
              </div>
            </td>
          </tr>

          {imgsForChromosoms && imgsForChromosoms.length > 0 && imgsForChromosoms.map((item, index) =>
            <>
              {(item.Description !== "Image_C0246_1") ?
                (<tr style={{ height: '4.125in' }} key={index}>
                  <td colSpan={4} style={{ border: 'none', paddingTop: '5pt' }}>
                    <img
                      src={`data:image/jpeg;base64,${item.ImageSource}`}
                      alt="Image description"
                      style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
                    />
                  </td>
                </tr>) : null}

              {(item.Description !== "Image_C0246_1") ?
                (<tr style={{ height: '4.125in' }} key={index}>
                  <td colSpan={4} style={{ border: 'none', paddingTop: '5pt' }}>
                    <div>{imgsForChromosoms.length > 0 ? imgsForChromosoms[0].FilePath : "No file path available"}</div>
                  </td>
                </tr>) : null}

              {(item.Description === "Image_C0246_1") ?
                (<tr style={{ height: '4.125in' }} key={index}>
                  <td colSpan={4} style={{ border: 'none', paddingTop: '5pt' }}>

                  </td>
                </tr>) : null}

              {(item.Description === "Image_C0246_1") ?
                (<tr style={{ height: '4.125in' }} key={index}>
                  <td colSpan={4} style={{ border: 'none', paddingTop: '5pt' }}>
                    {imgsForChromosoms && imgsForChromosoms.length > 0 ? imgsForChromosoms[0].FilePath : ""}
                  </td>
                </tr>) : null}
            </>)}
          {invValuesReportKaryotype && invValuesReportKaryotype.length > 0 && invValuesReportKaryotype.map((item, index) =>
            <React.Fragment key={index}>
              <tr style={{ fontSize: "14pt" }}>
                <td colSpan={2} style={{ padding: '2pt' }}>
                  <span dangerouslySetInnerHTML={{ __html: `${item.NAME}` }}></span>
                </td>
              </tr>
              <tr style={{ fontSize: "14pt" }}>
                <td colSpan={3} style={{ padding: '2pt' }}>
                  <span dangerouslySetInnerHTML={{ __html: `${item.Result}` }}></span>
                </td>
              </tr>
            </React.Fragment>
          )}



        </tbody>
      </table>
    </>
  )
}