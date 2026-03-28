
import { GET_INV_VALUES_REPORT, GET_TESTED_DEVICE_NAME } from "./api-urls";
import { get } from "./Service";


export const getInvestigationValuesReport = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_INV_VALUES_REPORT}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getTestedDeviceNameList = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_TESTED_DEVICE_NAME}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}


