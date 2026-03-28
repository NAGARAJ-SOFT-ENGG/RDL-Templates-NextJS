import { COMMON_METHODNAME_SAMPLE, GET_RANDD_REPORTVALUES_T2907, SUB_ANALYTICAL_CHEM_GRP_NAME_FISH } from "./api-urls";
import { get } from "./Service";

export const getRandDReportValuesP2694 = async (pVisitID, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${GET_RANDD_REPORTVALUES_T2907}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        //    console.log(response,'00');
           
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}

