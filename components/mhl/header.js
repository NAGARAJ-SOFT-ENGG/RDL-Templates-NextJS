import ResizableTextBox from "@/utils/ResizableFontSize"
import { convertFormattedDate } from "@/utils/utils"
import Image from "next/image"

export const Header = ({ data, barcode, pVisitId }) => {
    const totalLength = data != null && `${data?.ClientName || ''}${data?.Address || ''}${data?.ZoneAddress || ''}${data?.PostalCode || ''}`.length;
    const fontSize = totalLength > 250 ? '6pt' : totalLength > 200 ? '7pt' : '9pt'
    const patientName = data != null && `${data?.PatientName}`.length
    const patientNameFontSize = patientName > 40 ? '6pt' : patientName > 30 ? '7pt' : '9pt';
    const reference = data != null && `${data?.ReferingPhysicianName}`.length
    const referenceFs = reference > 30 ? '4pt' : reference > 25 ? '6pt' : '8pt';

    return (
        <>
            <div className="px-3 pt-2 border-1 header-text border-bottom " style={{ fontSize: "9pt", fontFamily: "Arial", font: "Arial" }} id="header-text">
                <div className="d-flex w-100 gap-1 align-items-start text-nowrap justify-content-between position-relative">
                    <div className="d-flex justify-content-end " style={{ width: 50 }}>
                        <Image src={`data:image/jpeg;base64,${barcode?.Barcode}`} alt="barcode" width={50} height={125} fetchPriority="low" />
                    </div>
                    <div className="d-flex flex-column position-relative " style={{ height: 150, width: "247px" }}>
                        <div className="d-flex align-items-center ">
                            <div className="">
                                <div className="d-flex gap-2 fw-bolder"><div className="col" style={{ fontSize: patientNameFontSize }}> {data?.PatientName}</div></div>
                                <div className="d-flex gap-2"><div className="col" style={{ height: "35px" }}>...</div></div>
                                {/* <div className="d-flex gap-2"><div className="col-3"></div><div className="col-7"></div></div> */}
                                {/* <div className="d-flex gap-2"><div className="col-3"></div><div className="col-7"></div></div> */}
                                <div className="d-flex gap-3"><div className="col-3">PID NO :</div><div className="col-7"> {data?.PatientID}</div></div>
                                <div className="d-flex gap-4"><div className="col-6">Age : {data?.age}</div><div className="col-4">Sex : {data?.SEX}</div></div>
                            </div>
                            <img style={{ position: "absolute", right: 1, top: "28%" }} src={`http://192.168.184.8/MetroQRCode/QRCode?VID=${data?.VisitNo}`} alt="barcode" width={50} height={50} />
                        </div>
                    </div>
                    <div className=" d-flex flex-column border-start border-dark ps-1" style={{ height: 150, width: "232px" }}>
                        <div className="d-flex fw-bolder align-items-center gap-1 ">
                            <div className="">Reference</div>
                            <div className=" d-flex align-items-center gap-2" style={{ fontSize: referenceFs }}>:  {data?.ReferingPhysicianName} </div>
                        </div>
                        <div className=" col d-flex flex-column text-wrap">
                            <div style={{ paddingLeft: '2pt', paddingRight: '2pt', width: '2.41374in', height: '1.21868in', border: 'none', lineHeight:"14px" }}>
                                <p className="m-0" style={{ fontSize: "9pt", fontWeight: 'bold' }}>Sample Collected At:</p>
                                <p className="m-0" style={{ fontSize }}>{data?.ClientName || ''}</p>
                                <p className="m-0" style={{ fontSize }}>{data?.Address || ''}</p>
                                <p className="m-0" style={{ fontSize, fontWeight: 'normal' }}>
                                    {data?.ZoneAddress || ''} {data?.PostalCode || ''}
                                </p>
                            </div>
                            {/* <div className="col-4 fw-bolder">Sample Collected At :</div>
                            <div className="col lh-1"><ResizableTextBox text={data?.ClientName} numberOfLines={2} /></div>
                            <div className="col text-wrap lh-1"> <ResizableTextBox text={data?.Address} numberOfLines={3} /></div>
                            <div className="col text-wrap lh-1"><ResizableTextBox text={data?.ZoneAddress} numberOfLines={3} /></div>
                            <div className="col">{data?.PostalCode}</div> */}
                        </div>
                    </div>
                    <div className=" d-flex flex-column  border-start border-dark ps-1" style={{ height: 150, width: "167px" }}>
                        <div className="d-flex fw-bolder"><div>VID</div><div>: {data?.VisitNo}</div></div>
                        <div className="d-flex flex-column  align-self-end"><div className="align-self-end" ><div className="text-end" style={{ width: '1.07486in' }}>Registered On :</div></div><div className="" style={{ width: '125px' }}> {data?.VisitDate ? convertFormattedDate(data?.VisitDate) : ""}</div></div>
                        <div className="d-flex flex-column  align-self-end"><div className="align-self-end"><div className="text-end" style={{ width: '1.07486in' }}>Collected On :</div> </div><div className="text-start" style={{ width: '125px' }}> {data?.CollectedOn}</div></div>
                        <div className="d-flex flex-column  align-self-end"><div className="align-self-end"><div className="text-end" style={{ width: '1.07486in' }}>Reported On :</div></div><div className="text-start" style={{ width: '125px' }}> {data?.ReportedOn ? convertFormattedDate(data?.ReportedOn) : ""}</div></div>
                        <div className="d-flex flex-column "><div className=" opacity-0">:</div><div className=""></div></div>
                    </div>
                    <div style={{ position: "absolute", height: "11px", borderBottom: "2px solid black", left: "-15px", right: 0, bottom: 0 }}></div>
                </div>
            </div>
        </>
    )
}