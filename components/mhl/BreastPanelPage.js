

import Image from "next/image"
import Footer from "./footer"
import { Header } from "./header"
import { NewHeader } from "./new-header"

export const BreastPanelPage = ({ children, id, order, data, barcode, bgImage, pVisitId, caption, inv, imageData, templateId, draftStatus, nablData, stationary, orgs, nabl }) => {

    return (
        <div className={`page${templateId} mhl d-flex position-relative flex-column justify-content-between bg-white text-dark page-break order${order}`} id={id} style={{ "width": "210mm", "minHeight": "297mm", padding: "8px" }}>
            <div>
                <div id="watermark" style={{ fontSize: "150px !important" }}></div>
                <NewHeader data={data} barcode={barcode} pVisitId={pVisitId} stationary={stationary} orgs={orgs} />
                <table className="col table mainTable w-100 table-borderless caption-top position-relative" id={`content${order}`} style={{ fontSize: "13px" }}>
                    {caption && <caption className="fw-bolder"><div className=" text-center fw-bold " dangerouslySetInnerHTML={{ __html: `${caption}` }} /></caption>}
                    <thead className="">
                        <tr>
                            <th className="py-1 text-decoration-underline" style={{ width: "35%" }} scope="col"><u></u></th>
                        </tr>
                    </thead>
                    <tbody className="" id={`pagetbody${order}`} style={{ fontSize: "13px" }}>
                       {stationary.includes('true') && 
                        <tr className="histo-background"><td>
                            <div className="position-absolute" style={{ left: "-20px", top: "10px" }}>
                                {/* <img src={orgs[0]?.Histo} alt="" /> */}
                                     <img src={'/report-engine/assets/images/histo-st-img.jpg'} alt="" /> 

                            </div>
                        </td></tr>}
                        {children}
                    </tbody>
                </table>
            </div>
            <Footer data={data} item={inv} nablData={nablData} stationary={stationary} orgs={orgs} />
            {/* <div className="d-flex footer align-items-center justify-content-between pb-2" id="footer" style={{ fontSize: "12px" }} >
                {<div className="col d-flex gap-2">
                    {nablData && nablData.length > 0 && nablData.filter(n => n.IsNABL == "Y").length > 0 ? <img src={nablData.filter(n => n.IsNABL == "Y")[0].Nabllogo} alt="" height={50} width={50} /> : <div style={{ width: "50px", height: "50px" }} />}
                    <div className="d-flex ps-5 lh-1">
                        {inv && inv.length > 0 && <div>
                            {inv[0]?.AuthorizerSignature != null && <img src={`data:image/jpeg;base64,${inv[0]?.AuthorizerSignature}`} alt="" height={50} width={150} fetchPriority="auto" />}
                            {inv[0]?.AuthorizedBy != null && inv[0]?.AuthorizedBy != 0 && <div className="m-0 fw-bolder" dangerouslySetInnerHTML={{ __html: `${inv[0]?.AuthorizedBy}` }} />}
                            {inv[0]?.AuthorizerQualification != null && <div className="m-0 fw-bold" dangerouslySetInnerHTML={{ __html: `${inv[0]?.AuthorizerQualification}` }} />}
                        </div>}
                    </div>
                </div>}
                <div className="col text-center" id="pageNumber" style={{ fontSize: "12px" }}>

                </div>
                {<div className="col lh-1">
                    {inv && inv.length > 0 &&
                        <div>
                            <Image src={`data:image/jpeg;base64,${inv[0]?.ImageSource}`} alt="" height={50} width={150} />
                            <div className="m-0 fw-bolder" dangerouslySetInnerHTML={{ __html: `${inv[0]?.Name}` }} />
                            <div className="m-0 fw-bolder" dangerouslySetInnerHTML={{ __html: `${inv[0]?.Qualification}` }} />
                        </div>}
                </div>}
            </div> */}
        </div>
    )
}