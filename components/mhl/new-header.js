import axios from "axios";
import Image from "next/image"

export const NewHeader = ({ data, barcode, stationary, orgs }) => {

    const totalLength = data != null && `${data?.ClientName || ''}${data?.Address || ''}${data?.ZoneAddress || ''}${data?.PostalCode || ''}`.length;
    const fontSize = totalLength > 250 ? '6pt' : totalLength > 200 ? '7pt' : '8pt'
    const patientName = data != null && `${data?.PatientName}`.length
    const patientNameFontSize = patientName > 40 ? '7pt' : '8pt';
    const reference = data != null && `${data?.ReferingPhysicianName}`.length
    const referenceFs = reference > 30 ? '5pt' : reference > 25 ? '7pt' : '8pt';
    stationary = stationary != undefined && stationary != "" ? stationary.trim() == "true" ? true : false : false
    let image = `http://192.168.16.15/MetroQRCode/QRCode?VID=${data?.VisitNo}`
    
    return (
        <>
            <div className="py-1 d-flex flex-column header-text gap-3 " style={{ fontSize: "8pt", height: 174 }} id="header-text">
                {stationary && <div style={{ position: "absolute", top: 0, left: -10, right: -10, height: "80px", background: `${stationary ? "#00984a" : "white"}` }} />}
                <div style={{ position: "absolute", top: "182px", right: "-10px", left: "-10px", background: stationary ? "linear-gradient(90deg, #65b32e 0%, #e6e24e 100%)" : "", height: "2px" }} />
                <div className="d-flex position-relative justify-content-between gap-2" style={{ height: "50px" }}>
                    {stationary ? <div className="d-flex col-4 align-items-center" style={{ height: "50px" }}>
                        <Image src={"/report-engine/assets/images/Asset 1330.png"} width={235} height={30} alt="" style={{ objectFit: "cover" }} />
                    </div> : <div className="col-4" style={{ height: "80px" }} />}
                    <div className="col d-flex">
                        <div className="d-flex gap-1" style={{ width: 50, height: 50, background: "white" }} >
                            <img src={image} alt="" width={50} height={50} fetchPriority="auto"/>
                        </div>
                        <div className="col d-flex gap-1 position-relative bg-white p-1" style={{ height: "50px" }}>
                            <Image src={`data:image/jpeg;base64,${barcode?.Barcode}`} style={{ rotate: "90deg", position: "absolute", top: "-65px", right: "88px" }} alt="barcode" width={40} height={180} fetchPriority="auto" />
                        </div>
                    </div>
                    <div className=" col d-flex align-items-center" style={{ color: `${stationary == "true" ? "white" : "black"}`, fontSize: "6pt", height: "50px" }}>
                        {/* <div className="col">
                            <p className="m-0 fw-bold">PROCESSING LOCATION :</p>
                            <div className="col text-wrap lh-1"><div className="" dangerouslySetInnerHTML={{ __html: `${data?.ZoneAddress || data?.PostalCode || ''}`.replace(/micron Metropolis/, '<span style="color: #00984a;font-weight:800">micron Metropolis,<br/></span>').toUpperCase().replace("PROCESSING", " ").replace("LOCATION", "").replace(":-", "") }} /></div> 
                        </div> */}
                        {/* <div className="col-6" style={{ width: 120, height: 50 }}> */}
                        {/* <img className="" src={"/report-engine/assets/images/immuno.png"} style={{ objectFit: "contain" }} width={"100%"} height={"100%"} alt="" /> */}
                        {/* </div> */}
                        {/* <div className="col">{data?.PostalCode}</div> */}
                    </div>
                </div>
                <div style={{ position: "absolute", top: "72px", right: "-10px", left: "-10px", color: "#00984A", background: stationary ? "linear-gradient(90deg, #65b32e 0%, #e6e24e 100%)" : '', height: "6px" }} />
                <div className="d-flex position-relative flex-wrap px-2 py-2 border-dark w-100 align-items-start text-nowrap justify-content-between pt-1 mb-2" style={{ lineHeight: "14px" }}>
                    <div className="col-6">
                        <div className="d-flex"><div className="col">Name</div><div className="col-8" style={{ color: "#00984a", fontWeight: 800, fontSize: patientNameFontSize }}><div className="d-flex gap-1 align-items-center"><div>:</div><div>{data?.PatientName}</div></div>  </div></div>
                        <div className="d-flex"><div className="col">Gender / Age</div><div className="col-8">: {data?.SEX} /   {data?.age}</div></div>
                        <div className="d-flex"><div className="col">Tel No.</div><div className="col-8">: {data?.ContactNo}</div></div>
                        <div className="d-flex"><div className="col">Address</div>
                            <div className="col-8 d-flex gap-1" >
                                <div>:</div>
                                <div style={{ width: "90%", "white-space": "nowrap", "overflow": "hidden", "text-overflow": "ellipsis" }}>{data?.Address}</div></div></div>
                        <div className="d-flex"><div className="col">Pin code</div><div className="col-8">: {data?.PatientPostalcode}</div></div>
                        <div className="d-flex" ><div className="col">ABHA Id  </div><div className="col-8">:  0000 0000 0000 </div></div>
                        <div className="d-flex" ><div className="col">Aadhaar / PAN / Passport </div><div className="col-8">:  0000 0000 0000 0000 </div></div>
                    </div>
                    <div className="col-6">
                        <div className="d-flex gap-1"><div className="col-4">VID No.</div><div className="col-5">: {data?.VisitNo}</div></div>
                        <div className="d-flex gap-1"><div className="col-4">PID No.</div><div className="col-5">: {data?.PatientID}</div></div>
                        <div className="d-flex gap-1"><div className="col-4">Reference</div> <div className="col-7"><div className="d-flex gap-1 align-items-center"><div>:</div><div style={{ fontSize: referenceFs }}>{data?.ReferingPhysicianName}</div></div></div></div>
                        <div className="d-flex gap-1" ><div className="col-4">Sample Collected At </div><div className="col d-flex gap-1">:
                            <div style={{ border: 'none', lineHeight: "13px" }}>
                                <p className="m-0" style={{ "display": "-webkit-box", "-webkit-box-orient": "vertical", "-webkit-line-clamp": 3, "overflow": "hidden", textWrap: "wrap" }} >{data?.ClientName || ''}</p>
                            </div>
                            </div></div>
                    </div>
                </div >
            </div >
        </>
    )
}