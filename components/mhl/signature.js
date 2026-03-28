import Image from "next/image";

export default function Signature({ footerData, item, nablData, orgs }) {

    return (
        <>

            <div className="d-flex align-items-start justify-content-between pb-2" style={{ fontSize: "12px", height: 106 }} >
                <div className="col-6" >
                    <div id="nablCertificate" className={"d-none"}>
                        <div className="d-flex align-items-start justify-content-between ">
                            <div className="col">
                                {nablData && nablData.length > 0 && nablData.filter(n => n.IsNABL == "Y").length > 0 && <div className="d-flex gap-2   mb-1">
                                    <div className="d-flex gap-3 w-100">
                                        <div className=" col d-flex flex-column justify-content-center align-items-center position-relative ">
                                            <div className=" col d-flex flex-column justify-content-center align-items-center position-absolute" style={{ bottom: "-108px" }}>
                                                {nablData &&

                                                    <img src={nablData.filter(n => n.IsNABL == "Y")[0].Nabllogo} alt="" height={70} width={70} />
                                                }
                                                <p className="pt-2 m-0 text-center" style={{ fontSize: "6pt", lineHeight: "10px", width: "88%" }}>Test Marked with NABL symbol
                                                    are in the scope of accrediation</p>
                                                <p className="m-0" style={{ fontSize: "6pt" }}> {`EQAS score > 99%`}</p>
                                            </div>
                                        </div>
                                    </div>

                                </div>}
                            </div>
                            <div className="col">
                                {nablData[0]?.Caplogo &&
                                    <img src={nablData[0]?.Caplogo} width={100} height={60} style={{ objectFit: "contain" }} alt=""/>}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="d-flex gap-1">
                        <div className="col-6 d-flex lh-1" style={{ fontSize: "8pt" }}>
                            {/* {item && item.length > 0 && <div>
                                {item[0]?.ImageSource != null && <Image src={`data:image/jpeg;base64,${item[0]?.ImageSource}`} alt="" height={38} width={110} fetchPriority="auto" />}
                                <div className="m-0 fw-bolder" dangerouslySetInnerHTML={{ __html: `${item[0]?.LoginName || item[0]?.ApproverName || ""}` }} />
                                <div
                                    className="m-0"
                                    dangerouslySetInnerHTML={{
                                        __html: (item[0]?.Qualification || item[0]?.ApproverQualification || "")
                                            .replace(/\r\n/g, "<br/>")
                                            .replace(/<BR\/?>/gi, "<br/>")
                                    }}
                                />
                            </div>} */}
                        </div>
                        <div className="col-6 d-flex lh-1" style={{ fontSize: "8pt" }}>
                            {item && item.length > 0 && <div>
                                {item[0]?.ImageSource != null && <Image src={`data:image/jpeg;base64,${item[0]?.ImageSource}`} alt="" height={38} width={110} fetchPriority="auto" />}
                                <div className="m-0 fw-bolder" dangerouslySetInnerHTML={{ __html: `${item[0]?.LoginName || item[0]?.ApproverName || ""}` }} />
                                <div
                                    className="m-0"
                                    dangerouslySetInnerHTML={{
                                        __html: (item[0]?.Qualification || item[0]?.ApproverQualification || "")
                                        .replace(/(\r\n)+/g, "<br/>") // Replace multiple \r\n with a single <br/>
                                        .replace(/<BR\/?>/gi, "<br/>") // Normalize existing <BR> tags
                                    }}
                                />
                            </div>}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}