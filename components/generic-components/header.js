import ResizableTextBox from "@/utils/ResizableFontSize"
import { convertFormattedDate } from "@/utils/utils"
import Image from "next/image"

export const Header = ({ data, barcode }) => {
    return (
        <>
            <div className="p-2 border-1 header-text" style={{ fontSize: "10px" }} id="header-text">
                <div className="d-flex w-100 gap-2 align-items-end text-nowrap justify-content-between">
                     <div className="d-flex justify-content-end" style={{width:40}}>
                        <Image src={`data:image/jpeg;base64,${barcode?.barcode}`} alt="barcode" width={40} height={100}/>
                    </div>
                    <div className="col d-flex flex-column gap-2 ">
                        <div className="d-flex gap-2 fw-bolder"><div className="col-7">: <ResizableTextBox text={data?.NAME}/></div></div>
                        <div className="d-flex gap-2"><div className="col-4">Tel</div><div className="col-7">: {data?.PatientNumber}</div></div>
                        <div className="d-flex gap-2"><div className="col-4">Visit NO</div><div className="col-7">: {data?.VisitNo}</div></div>
                        <div className="d-flex gap-1"><div className="col-4 opacity-0">:</div><div className="col-8"></div></div>
                    </div>
                    <div className="col d-flex flex-column gap-2">
                        <div className="d-flex gap-2"><div className="col-4">Age/sex</div><div className="col-7">: {data?.Age}/{data?.Sex}</div></div>
                        <div className="d-flex gap-2"><div className="col-4">Ref. Doctor</div><div className="col-7">: {data?.ReferingPhysicianName}</div></div>
                        <div className="d-flex gap-2"><div className="col-4">Client</div><div className="col-7">: {data?.ClientName}</div></div>
                        <div className="d-flex gap-1"><div className="col-4 opacity-0">:</div><div className="col-8"></div></div>
                    </div>
                    <div className="col-1 d-flex flex-column gap-2">
                        <div className="d-flex gap-2"><div className="col-4">Collected On</div><div className="col-7">: {convertFormattedDate(data?.CollectedOn)}</div></div>
                        <div className="d-flex gap-2"><div className="col-4">Recieved On</div><div className="col-7">: {convertFormattedDate(data?.SampleReceiveDate)}</div></div>
                        <div className="d-flex gap-2"><div className="col-4">Reported On</div><div className="col-7">: {convertFormattedDate(data?.ReportedOn)}</div></div>
                        {/* <div className="d-flex gap-2"><div className="col-4">Apporved On</div><div className="col-7">: {convertFormattedDate(data?.ReportedOn)}</div></div> */}
                       
                        <div className="d-flex gap-1"><div className="col-4 opacity-0">:</div><div className="col-8"></div></div>
                    </div>
                   
                </div>
            </div>
        </>
    )
}