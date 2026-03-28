import { GET_INVESTIGATION_VALUES_REPORT_HLA} from "./api-urls";
import { get } from "./Service";
export const getInvestigationValuesReport = async (pVisitID, orgId, templateId, invId) => {
    console.log("inv",invId)
    try {
        if (invId != undefined) {
            const response = await get(`${GET_INVESTIGATION_VALUES_REPORT_HLA}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}
 
 
 
 