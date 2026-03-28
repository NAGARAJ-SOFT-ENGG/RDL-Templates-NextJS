import { GET_R_AND_D_REPORT_VALUES, GET_RANDD_REPORTVALUES_Y_CHROME_T1900 } from "./api-urls";
import { get } from "./Service";

export const getRandDReportValuesYChromeT1900 = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_RANDD_REPORTVALUES_Y_CHROME_T1900}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getRandDReportvaluesT1900 = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_R_AND_D_REPORT_VALUES}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}