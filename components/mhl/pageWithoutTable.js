import Footer from "./footer"
import { Header } from "./header"
import { NewHeader } from "./new-header"

export const PageWithoutTable = ({ children, id, order, data, barcode, bgImage, pVisitId, caption, inv, imageData, templateId, draftStatus, nablData, stationary, orgs, noHeader }) => {

    return (
        <div className={`page${templateId} ${noHeader ? "noHeaders" : ""} mhl d-flex position-relative flex-column justify-content-between bg-white text-dark page-break order${order}`} id={id} style={{ "width": "210mm", "minHeight": "297mm", padding: "8px" }}>
            <div>
                <div id="watermark" style={{ fontSize: "150px !important" }}></div>
                <NewHeader data={data} barcode={barcode} pVisitId={pVisitId} stationary={stationary} orgs={orgs}  />
                {children}
            </div>
            <Footer data={data} nablData={nablData} item={inv} stationary={stationary} orgs={orgs} barcode={barcode}  />
        </div>
    )
}