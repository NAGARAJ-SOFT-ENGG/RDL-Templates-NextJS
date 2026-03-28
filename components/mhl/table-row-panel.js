

export default function TrPanel({children, colSpan}){
    return (
        <tr>
            <td colSpan={colSpan}>
                <div className="d-flex gap-1">
                    <div className="col-3"></div>
                    <div className="col">{children}</div>
                </div>
            </td>
        </tr>
    )
}