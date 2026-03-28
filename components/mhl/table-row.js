

export default function Tr({children, colSpan}){
    return (
        <tr>
            <td colSpan={colSpan}>{children}</td>
        </tr>
    )
}