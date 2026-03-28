import { getReportTemplate } from '@/services/common';
import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import axios from 'axios';

export default async function handler(req, res) {
  const cssPath = path.resolve('./styles/mhl.css');
  const cssContent = fs.readFileSync(cssPath, 'utf8');
  const { pVisitId, orgId } = req.query;

  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  page.setDefaultNavigationTimeout(0);

  let combinedHtml = '';

  try {
    const reportTemplate = await getReportTemplate(pVisitId, orgId);
    const commonElements = reportTemplate?.map(item => item.ActualTemplateID)
      .filter((value, index, self) => self.indexOf(value) === index) || [];
    const panelList = [63, 64, 66, 73, 74, 75, 76, 94, 95];
    const response = await axios.get(`http://localhost:20070/batch/batch/batch-details?pVisitId=${pVisitId}&orgId=${orgId}&type=Pdf`);
    const tempUserDataDir = path.join(__dirname, 'temp-browser-data');
    if (fs.existsSync(tempUserDataDir)) {
      fs.rmSync(tempUserDataDir, { recursive: true, force: true }); // Clean up previous temp directory
    }
    if (response?.data?.length > 0) {
      console.log(response?.data);

      for (const data of response.data) {
        console.log(data);

        const batchPageUrl = `${process.env.URL}/mhl?pVisitId=${data.pVisitId}&orgId=${data.orgId}&stationary=true&bytes=true`
        await page.goto(batchPageUrl, { waitUntil: 'networkidle0', timeout: 0 }); // Increased timeout
        const parentElements = await page.evaluate(() => {
          const parentElements = Array.from(document.querySelectorAll('.mhl'));
          return parentElements.map(parentElement => parentElement.outerHTML).join("\n");
        });

        combinedHtml += parentElements;
      }

      const html = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Generated PDF</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"
          integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous" />
        <style>${cssContent}</style>
      </head>
      <body>
        <div class="d-flex pages align-items-center flex-column w-100 mb-5 position-relative" style="background: #f8f8f8; color: black; font-family: Arial" id="pages">
          ${combinedHtml}
        </div>
      </body>
      </html>`;

      await page.setContent(html, { waitUntil: 'networkidle0' });
      await addEndOfReport(page, panelList, commonElements);
      await handlePageNumber(page);

      const pdfBuffer = await page.pdf({
        width: '210mm',
        height: '297mm',
        printBackground: true,
      });
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `inline; filename=generated.pdf`);
      if(combinedHtml != ""){
        res.send(pdfBuffer.toString('base64'));
      }else{
        res.send("empty_page");
      }
     
      // res.send(pdfBuffer);
      combinedHtml = ""
    } else {
      res.send("empty_page");
      combinedHtml = ""
    }
  } catch (error) {
    console.error('Error generating PDF:', error);
    res.send({ status: false, bytes: null });
    combinedHtml = ""
  } finally {
    await browser.close();
    combinedHtml = ""
    // if (fs.existsSync(tempUserDataDir)) {
    //   fs.rmSync(tempUserDataDir, { recursive: true, force: true }); // Clean up previous temp directory
    // }
  }
}

async function addEndOfReport(page, panelList, commonElements) {
  await page.evaluate(({ panelList, commonElements }) => {
    const allPages = document.querySelectorAll('.mhl');
    const lastPage = allPages.length > 0 ? allPages[allPages.length - 1] : null;
    if (!lastPage) return;
    const isCommonElementLast = !panelList.includes(commonElements[commonElements.length - 1]);
    const endOfReportHTML = isCommonElementLast
      ? `<tr id="end-of-report" class="d-none">
            <td colSpan="7">
              <div class="d-flex justify-content-center fw-bolder py-2" style="font-size: 10pt; font-family: Arial;">
                -- End of Report --
              </div>
            </td>
          </tr>`
      : `<tr id="end-of-report" class="d-none">
            <td colSpan="4">
              <div class="d-flex gap-1">
                <div class="col-3"></div>
                <div class="col">
                  <div class="d-flex justify-content-center fw-bolder py-2" style="font-size: 10pt; font-family: Arial;">
                    -- End of Report --
                  </div>
                </div>
              </div>
            </td>
          </tr>`;

    const tableBody = lastPage ? lastPage.querySelector('tbody') : null;
    if (tableBody) {
      const endOfReportElement = document.createElement('tr');
      endOfReportElement.innerHTML = endOfReportHTML;
      tableBody.appendChild(endOfReportElement);
    } else {
      const endOfReportDiv = document.createElement('div');
      endOfReportDiv.innerHTML = endOfReportHTML;
      lastPage.appendChild(endOfReportDiv);
    }
  }, { panelList, commonElements });
}

async function handlePageNumber(page) {
  await page.evaluate(() => {
    const allPages = document.querySelectorAll('.mhl');
    for (let j = 0; j < allPages.length; j++) {
      const tbody = allPages[j].querySelector('tbody');
      if (tbody && tbody.clientHeight !== 0) {
        if (j == allPages.length - 1) {
          let nabl = allPages[j].querySelector("#nablCertificate")
          if (nabl) {
            nabl.className = ""
          }
        }
      }
      if (tbody && tbody.clientHeight !== 0) {
        let footer = allPages[j].querySelector('#footer');
        if (footer) {
          let pageNumberExist = footer.querySelector('#pageNumber');
          pageNumberExist.innerHTML = `Page ${j + 1} of ${allPages.length}`;
        } else {
          const clonedFooter = document.getElementById('footer').cloneNode(true);
          clonedFooter.querySelector('#pageNumber').innerHTML = `Page ${j + 1} of ${allPages.length}`;
          allPages[j].appendChild(clonedFooter);
        }
      }
    }
  });
}



