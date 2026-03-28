import { getCommonNablDetails, getReportTemplate } from '@/services/common';
import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';  // Import Playwright's chromium module
import axios from 'axios';
import { getNablDetails } from '@/services/mhl-service';

export default async function handler(req, res) {
    const cssPath = path.resolve('./styles/mhl.css');
    const cssContent = fs.readFileSync(cssPath, 'utf8');
    const { pVisitId, orgId, accessionNumber, type, stationary, bytes, orgs } = req.query;
    let { status } = req.query;
    const finalStatus = status && status.trim() !== "" ? status : undefined;
    const finalStationary = stationary && stationary.trim() !== "" ? stationary : undefined;
    const finalAccession = accessionNumber && accessionNumber.trim() !== "" ? accessionNumber : undefined;
    const finalBytes = bytes && bytes.trim() !== "" ? bytes : undefined;
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await browser.newPage();
    page.setDefaultNavigationTimeout(0);
    let combinedHtml = '';
    const pageUrl = `${process.env.URL}/mhl?pVisitId=${pVisitId}&orgId=${orgId}
  ${finalAccession != undefined ? `&accessionNumber=${finalAccession}` : ""}
  ${finalStationary != undefined ? `&stationary=${finalStationary}` : ""}
  ${finalStatus != undefined ? `&status=${finalStatus}` : ""}
  ${finalBytes != undefined ? `&bytes=${finalBytes}` : ""}`;

    try {
        const reportTemplate = await getReportTemplate(pVisitId, orgId);
        let commonElements = reportTemplate && reportTemplate.length > 0
            ? reportTemplate.map(item => item.ActualTemplateID).filter((value, index, self) => self.indexOf(value) === index)
            : [];
        let panelList = [63, 64, 66, 73, 74, 75, 76, 94];

        await page.goto(pageUrl, { waitUntil: 'networkidle', timeout: 0 }); // Increased timeout for Playwright

        const parentElements = await page.evaluate(() => {
            const parentElements = Array.from(document.querySelectorAll('.mhl'));
            return parentElements.map(parentElement => parentElement.outerHTML).join("\n");
        });

        combinedHtml = parentElements;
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

        await page.setContent(html, { waitUntil: 'networkidle' });

        // Add additional elements and pagination (Playwright equivalent of Puppeteer code)
        await addEndOfReport(page, panelList, commonElements, pVisitId, orgId);
        await handlePageNumber(page);

        const pdfBuffer = await page.pdf({
            width: '210mm',
            height: '297mm',
            printBackground: true,
        });

        if (bytes == "true") {
            if (combinedHtml.trim() == "") {
                res.send("");
            } else {
                res.send(pdfBuffer.toString('base64'));
                combinedHtml = "";
            }
        } else {
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `${type == undefined ? "inline" : type}; filename=generated.pdf`);
            res.send(pdfBuffer);
            combinedHtml = "";
        }

    } catch (error) {
        console.error('Error navigating to page:', error);
        res.status(500).send('Internal Server Error');
        combinedHtml = "";
    } finally {
        await context.close();
        await browser.close(); // Close the Playwright browser after usage
        combinedHtml = "";
    }
}

// Function to add end of report
async function addEndOfReport(page, panelList, commonElements, pVisitId, orgId) {

    let nabl = await getCommonNablDetails(pVisitId, orgId, 0, "")

    await page.evaluate(({ panelList, commonElements, nabl }) => {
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
            // if (nabl.length > 0) {
            //     let nablEle = lastPage.querySelector("#nablCertificate")
            //     if (nabl.some(t=>t.IsNABL == "Y")) {
            //         console.log(nablEle.querySelector("#nabl-logo"),nablEle.querySelector("#nabl-logo")
            //     );
                    
            //         nablEle.querySelector("#nabl-logo").src =nabl[0].Nabllogo
            //         nablEle.querySelector("#nabl-logo").src =nabl[0].Caplogo
            //         nablEle.className = ""
                    
            //     }
            // }
        } else {
            const endOfReportDiv = document.createElement('div');
            endOfReportDiv.innerHTML = endOfReportHTML;
            lastPage.appendChild(endOfReportDiv);
        }
    }, { panelList, commonElements, nabl });
}

// Function to handle page numbering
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
