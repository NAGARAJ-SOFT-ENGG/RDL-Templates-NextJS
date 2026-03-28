import { TABULAR_INTERPRETATION_BY_CODE } from "./api-urls";
import { get } from "./Service";


export const getTabularInterpretationCode = async (pVisitId, orgId, code, type) => {
    try {
        const response = await get(`${TABULAR_INTERPRETATION_BY_CODE}?pVisitId=${pVisitId}&orgId=${orgId}&code=${code}&type=${type}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}