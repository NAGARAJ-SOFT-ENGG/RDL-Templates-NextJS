
import puppeteer from 'puppeteer';

export default async function handler(req, res) {
  const { headers } = req;
  const protocol = req.headers['x-forwarded-proto']
  const host = headers.host;
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  const pageUrl = `${protocol}://${host}/pdf`;
  await page.goto(pageUrl, { waitUntil: 'networkidle0' });
  const pdfBuffer = await page.pdf({
    width: '210mm',
    height: '297mm',
    printBackground: true,
  });
  await browser.close();
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="generated.pdf"');
  res.send(pdfBuffer); 
}
