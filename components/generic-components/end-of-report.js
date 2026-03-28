import Image from 'next/image'
import NablLogo from "@/public/report-engine/assets/images/NABL Logo.png";

export default function EndOfReport({ data }) {
    return (
        <>
            <tr >
                <td colSpan={5}>
                    <div className="d-flex flex-column align-items-center justify-content-center fw-bolder w-100 mt-4">
                        <p id="endofreport" style={{fontSize:"10pt", fontFamily:'Arial'}}>---- End of Report ----</p>
                        {data && data.length > 0 && data.some(item => item.IsNabl === "Y")?<div className='d-flex align-items-center justify-content-center gap-2 text-nowrap'>
                            <Image src={"/report-engine/assets/images/NABL Logo.png"} alt='' height={50} width={50} />
                            <p className='m-0' style={{fontSize:"12px"}}> Tests marked with NABL symbol are accredited by NABL vide Certificate no MC-4810</p>
                        </div>:null}
                    </div>
                </td>
            </tr >

        </>
    )
}