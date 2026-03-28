import { convertFormattedDate } from "@/utils/utils";
import Signature from "./signature";
import Image from "next/image";

export default function Footer({ footerData, item, nablData, data, orgs, barcode, stationary }) {

    return (
        <div className="footer w-100" id="footer" >
            <Signature nablData={nablData} footerData={footerData} item={item} orgs={orgs} />
            <div id="top=content" >
                <div className="w-100 text-center" style={{ color: "#00984a", fontSize: "8pt", fontWeight: 800 }}>{orgs && orgs.length > 0 &&  orgs[0]?.ReportType}</div>
                <div className=" mb-1" style={{ background: stationary && stationary.includes('true') ? "linear-gradient(90deg, #65b32e 0%, #e6e24e 100%)" :'', height: "2px" }}></div>
                <div className="d-flex justify-content-between px-2" style={{ fontSize: "12px" }}>
                    <div className="col">
                        <small><div className="d-flex align-self-end "><div className="align-self-end">Registered On</div><div className="">: {convertFormattedDate(data?.VisitDate)}</div></div></small>
                        <div className="col" >
                            <p className="m-0 fw-bold" style={{fontSize:"10px"}}>PROCESSING LOCATION :</p>
                            <div className="col text-wrap lh-1" style={{fontSize:"8px"}}><div className=""  style={{ "display": "-webkit-box", "-webkit-box-orient": "vertical", "-webkit-line-clamp": 2, "overflow": "hidden", textWrap: "wrap" }} dangerouslySetInnerHTML={{ __html: `${data?.ZoneAddress || data?.PostalCode || ''}`.replace(/micron Metropolis/, '<span style="color: #00984a;font-weight:800">micron Metropolis,<br/></span>').toUpperCase().replace("PROCESSING", " ").replace("LOCATION", "").replace(":-", "") }} /></div>
                        </div> 
                    </div>
                    <div className="col text-center">
                        <small className="text-center"><div className="d-flex align-self-end justify-content-center"><div className="align-self-end">Collected On</div><div className="">: {data?.CollectedOn}</div></div></small>
                    </div >
                    <div className="col d-flex flex-column" style={{ rowGap: "8px" }}>
                        <small className="d-flex flex-column position-relative">
                            <div className="d-flex align-self-end ">
                                <div className="col align-self-end">Reported On</div><div className="">: {convertFormattedDate(data?.ReportedOn)}</div>
                            </div>
                        </small>
                        <div className=" d-flex justify-content-end  align-items-center">
                            <p className="col m-0 text-nowrap text-end" style={{ fontSize: "8px" }} >`** Referred Test`</p>
                            <div className="col-5 text-end" id="pageNumber" style={{ fontSize: "12px" }}></div>
                        </div>

                    </div>
                </div>
            </div>
            {/* <div className="d-flex align-items-center justify-content-between pt-1">
                <div className="col d-flex  justify-content-center align-items-center">
                </div>



            </div> */}

        </div>

    )
}
