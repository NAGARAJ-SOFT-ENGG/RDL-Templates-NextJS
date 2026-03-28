import { TABULAR_INTERPRETATION_LATEST_DATASET1 } from "./api-urls";


export const getTablularInterpretationLatestDataset1 = async (pVisitId, orgId, id, type) => {
    try {
        const response = await get(`${TABULAR_INTERPRETATION_LATEST_DATASET1}?pVisitId=${pVisitId}&orgId=${orgId}&id=${id}&type=${type}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}