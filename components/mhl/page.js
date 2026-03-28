import Footer from "./footer"
import { Header } from "./header"
import { NewHeader } from "./new-header"

export const Page = ({ children, id, order, data, barcode, bgImage, pVisitId, caption, inv, imageData, templateId, draftStatus, nablData, stationary, orgs, noHeader }) => {
    return (
        <div className={`page${templateId} ${noHeader ? "noHeaders" : ""} mhl d-flex position-relative flex-column justify-content-between bg-white text-dark page-break order${order}`} id={id} style={{"width": "210mm", "minHeight": "297mm", padding: "8px" }}>
            <div>
                <div id="watermark" style={{ fontSize: "150px !important" }} ></div>
                <NewHeader data={data} barcode={barcode} pVisitId={pVisitId} stationary={stationary} orgs={orgs} />
                <table className="table mainTable w-100 table-borderless caption-top" id={`content${order}`} style={{ fontSize: "13px" }}>
                    {caption && <caption className="fw-bolder"><div className=" text-center fw-bold " dangerouslySetInnerHTML={{ __html: `${caption}` }} /></caption>}
                    <thead className={`${noHeader ?"h-0" : ""}`} style={{height : `${noHeader ? "0px":"auto"}`}}>
                        <tr className="top-header" >
                            {/* <th className="" style={{ width: "5%" }} scope="col"></th> */}
                            <th className="" style={{ width: "35%",color:"#00984a" }} scope="col"><div style={{marginLeft:"26px"}}>{noHeader ? "" : "Investigation"}</div></th>
                            <th className="" style={{ width: "20%",color:"#00984a" }} scope="col"><div>{noHeader ? "" : "Observed Value"}</div></th>
                            <th className="" style={{ width: "15%",color:"#00984a" }}><div>{noHeader ? "" : "Unit"}</div></th>
                            <th className="" style={{ width: "30%",color:"#00984a" }}><div>{noHeader ? "" : "Biological Reference Interval"}</div></th>
                        </tr>
                    </thead>
                    <tbody id={`pagetbody${order}`} style={{ fontSize: "13px" }}>
                        {children}
                    </tbody>
                </table>
            </div>
            <Footer data={data} item={inv} nablData={nablData} stationary={stationary} orgs={orgs} barcode={barcode} />
        </div>
    )
}