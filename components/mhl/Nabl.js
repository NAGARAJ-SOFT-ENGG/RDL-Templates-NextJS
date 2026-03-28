


export function Nabl({ item }) {
    return (
        <>
            {item && (item.IsNabl == 1 || item.IsNabl == "1") && <img
                src={item.Paths}
                alt=""
                style={{ width: "0.24447in",height:"24px", objectFit: "contain" }}
            />}
        </>
    )
}