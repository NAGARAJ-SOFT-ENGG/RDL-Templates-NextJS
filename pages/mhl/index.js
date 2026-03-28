// pages/index.js or any other page file
import React, { useEffect } from 'react';
import cheerio from 'cheerio';
import { getReportTemplate } from '@/services/common';
import useIndex from '@/hooks/useIndex';
import { getPendingListPendingItems } from '@/services/pending-list';
import PendingList from '@/components/mhl/sub-templates/pending-list';
import { JSDOM } from 'jsdom';
import axios from 'axios';
import { groupAccessionNumbers, handleAccession, handleTemplateId } from '@/utils/utils';

export default function Index({ htmlContent, commonElements, pendingList, status, bytes, stationary }) {
  const { } = useIndex({ commonElements, pendingList, status, bytes, stationary })
  let panelList = [63, 64, 66, 73, 74, 75, 76, 94, 98]
  

  return (
    <div className="d-flex pages align-items-center  flex-column w-100 position-relative" style={{ background: "#f8f8f8", color: "black" }} id="pages">
      {Array.isArray(htmlContent) && htmlContent.length > 0 && htmlContent.map((item, index) =>
        <div key={index} dangerouslySetInnerHTML={{ __html: item }}></div>)}
      <table>
        <tbody>
          { bytes && pendingList && pendingList.length > 0 &&
            <tr id="pending-list" className='d-none'>
              <td colSpan={4}>
                <PendingList data={pendingList} />
              </td>
            </tr>}
          {bytes && pendingList && pendingList.length > 0 &&
            <tr id="pending-list-panel" className='d-none'>
              <td colSpan={4}>
                <div className='d-flex gap-1'>
                  <div className='col-3'></div>
                  <div className='col'>
                    <PendingList data={pendingList} />
                  </div>
                </div>
              </td>
            </tr>}
        </tbody>
      </table>
    </div>

  );
};

export const getServerSideProps = async (context) => {
  const { pVisitId, orgId, accessionNumber, stationary, status, bytes } = context.query;
  try {
    const [reportTemplate, pendingList] = await Promise.all([getReportTemplate(pVisitId, orgId), getPendingListPendingItems(pVisitId, orgId)]);


    let templates = reportTemplate && reportTemplate.length > 0
      ? reportTemplate.map(item => item.ActualTemplateID).filter((value, index, self) => self.indexOf(value) === index)
      : [];

    let groupIds = reportTemplate && reportTemplate.length > 0 && reportTemplate.map(item => item.TransOrgID).filter((value, index, self) => {
      return self.indexOf(value) === index;
    })


    let availableTemplates = [1, 2, 4, 5, 27, 29, 30, 31, 33, 34, 35, 36, 38, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 52, 54, 58, 59, 62, 63, 64, 65, 66, 67, 68, 70, 71, 72, 73, 74, 75, 76, 79, 80, 81, 82, 83, 84, 85, 87, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 104, 106, 105, 107, 109, 110, 112, 114, 117, 121, 126, 130, 139, 140, 141, 143, 231, 233, 244, 245, 246, 247, 249, 253, 2251, 2252];
    let commonElements = templates.filter(element => availableTemplates.includes(element));
    if (commonElements.includes(139)) {
      // Remove 139 from its current position
      commonElements = commonElements.filter(num => num !== 139);
      // Add 139 to the beginning of the array
      commonElements.unshift(139);
  }
    console.log(commonElements, "ccc");
    let combinedHtmlContent = [];
    if (commonElements.length > 0)
      if (bytes != "true") {
        for (let template of commonElements) {

          let accession = handleAccession(accessionNumber, status, reportTemplate, template, bytes)
          let templateId = handleTemplateId(accessionNumber, status, reportTemplate, template, bytes)

          const url = `${process.env.URL}/mhl/template${template}?pVisitId=${pVisitId}&orgId=${orgId}`
            + `${`&accessionNumber=${accession.length > 0 ? accession : ""}`}`
            + `${stationary != undefined ? `&stationary=${stationary}` : ""}`
            + `${status != undefined ? `&status=${status}` : ""}`
            + `${bytes != undefined ? `&bytes=${bytes}` : ""}`
            + `${`&templateId=${templateId}`}`
            + `${template == 139 ? `&groupIds=${groupIds}` : ""}`
          const response = await fetch(url);
          if (!response.ok) {
            throw new Error(`Failed to fetch content for template ${template}`);
          }
          const html = await response.text();
          // Parse HTML using JSDOM
          const dom = new JSDOM(html);
          const document = dom.window.document;
          console.log(url);

          // Select elements by class and convert them to an array of HTML strings
          const bodyChildren = Array.from(document.querySelectorAll('.mhl')).map(child => child.outerHTML);
          combinedHtmlContent.push(bodyChildren);
        }

      } else {
      
        const response = groupAccessionNumbers(reportTemplate)
        if (response?.length > 0) {
          for (let data of response) {
            const url = `${process.env.URL}/mhl/template${data.ActualTemplateID}?pVisitId=${data.TransVisitID}&orgId=${data.TransOrgID}${data.AccessionNumbers != "" ? `&accessionNumber=${data.AccessionNumbers}` : ""}${stationary != undefined ? `&stationary=${stationary}` : ""}${status != undefined ? `&status=${status}` : ""}${bytes != undefined ? `&bytes=${bytes}` : ""}${data.TemplateID != "" ? `&templateId=${data.TemplateID}` : ""}${data.TemplateID == 139 ? `&groupIds=${data.groupIds}` : ""}`
            const response = await fetch(url);
            if (!response.ok) {
              throw new Error(`Failed to fetch content for template ${data.TemplateId}`);
            }
            const html = await response.text();
            // Parse HTML using JSDOM
            const dom = new JSDOM(html);
            const document = dom.window.document;
  
            // Select elements by class and convert them to an array of HTML strings
            const bodyChildren = Array.from(document.querySelectorAll('.mhl')).map(child => child.outerHTML);
            combinedHtmlContent.push(bodyChildren);
          }
        }

      }
    return {
      props: {
        htmlContent: combinedHtmlContent.length > 0 ? combinedHtmlContent : [],
        commonElements, pendingList, status: status != undefined ? true : false,
        bytes: bytes != undefined ? true : false,
        stationary: stationary != undefined ? stationary : false
      },
    };
  } catch (error) {
    console.error('Failed to fetch HTML content:', error);

    return {
      props: {
        htmlContent: [],
        commonElements: [],
        pendingList: [],
        bytes,
        stationary,
        status
      },
    };
  }
};

