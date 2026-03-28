import Image from "next/image";



export default function SubElectroImages({ data }) {

    return (
        <>
            {data != "" && <tr className="tr" >
                <td colSpan={4}>
                    {<img src={data} alt="" width={750} height={700} />}
                </td>
            </tr>}
        </>
    )
}