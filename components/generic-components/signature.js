
import Image from "next/image";

export default function Signature({ item }) {
    return (
        <>
            {item?.Deptlast === "Y" && <>
                <div  className id="signature">
                    <div colSpan={5}>
                        <div className="tr d-flex justify-content-between position-absolute" style={{ bottom: 80, left: 20, right: 0 }} >
                            <div className="col-3">
                                {<Image src={`data:image/jpeg;base64,${item.Authoimagesource}`} alt="" height={75} width={150} style={{ " mixBlendMode": "hard-light", }} />}
                                <p className="m-0 fw-bold">{item.AuthorizerName}</p>
                                <p className="m-0">{item.AuthorizerQualification}</p>
                            </div>
                            <div className="col-3">
                                <Image src={`data:image/jpeg;base64,${item.ImageSource}`} alt="" height={75} width={150} style={{ "mixBlendMode": "hard-light" }} />
                                <p className="m-0 fw-bold">{item.ApproverName}</p>
                                <p className="m-0">{item.ApproverQualification}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </>}
        </>
    )
}