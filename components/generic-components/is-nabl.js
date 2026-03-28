import Image from "next/image";


export default function IsNabl({ item }) {
    return (
        <>
           {item.IsNabl === "Y" ?<td><Image src={"/report-engine/assets/images/NABL Logo.png"} width={20} height={20} alt=""/></td>:<td></td>}
        </>
    )
}