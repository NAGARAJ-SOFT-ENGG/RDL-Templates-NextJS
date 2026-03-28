
const ObservedValueWithAbnormal = ({ item }) => {

    return (
        <div className="d-flex" style={{ color: "#00008B", fontWeight: "900" }}>
            <span className="col-6">{item.Result}{item.RetestRecheck}</span>
            <span className="col" style={{ fontStyle: "italic" }}><em><i>{item.IsAbnormal == "A" ? "C" : ""}</i></em></span>
        </div>




    )
};

export default ObservedValueWithAbnormal;
