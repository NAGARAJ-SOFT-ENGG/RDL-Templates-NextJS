import {  COMMON_iNV_VALUES_REPORT_COMMON_NABL } from "./api-urls";
import { get } from "./Service";
 
 
export const getInvestigationValuesReportCommon = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${COMMON_iNV_VALUES_REPORT_COMMON_NABL}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}