import {COMMON_GROUP_NAME_FOR_FISH,RAND_D_REPORT_VALUES} from './api-urls'
import {get} from './Service'

export const getGroupNameForFish = async (pVisitID, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${COMMON_GROUP_NAME_FOR_FISH}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getRandDReportValues = async (pVisitID, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${RAND_D_REPORT_VALUES}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            return response
            
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}