import { TABULAR_INTERPRETATION_MULTI_COLUMN_DATASET1 } from "./api-urls";
import { get } from "./Service";


export const getTablularInterpretationMultiColumnDataset1 = async (pVisitId, orgId, id, type) => {
   
   if(id != null || id != undefined){  
    try {
        const response = await get(`${TABULAR_INTERPRETATION_MULTI_COLUMN_DATASET1}?pVisitId=${pVisitId}&orgId=${orgId}&id=${id}&type=${type}`)
        if (id != null) {
            return [{
                data:response,
                interType: type,
                ...(type === "INV" && { invId: id }),
                ...(type === "GRP" && { grpId: id })
            }];
        }else{
            return []
        }

    } catch (e) {
        console.log(e);
        return []
    }
}else{
    return []
}
}