import {GET_GROUP_LEVEL_GTT_REPORT_GRAPH,SUB_ANALYTICAL_CHEM_GRP_NAME_FISH,GET_GROUP_LEVEL_GTT_REPORT_GRAPH_IMAGE,CT_COVER_PAGE_TEST_DEVICE_REPORT} from './api-urls'
import { get } from './Service'

export const getGroupLevelGttReportForGraph = async (pVisitId, orgId, templateId, invId) => {
    try {
        if (invId !== undefined) {
            const url = `${GET_GROUP_LEVEL_GTT_REPORT_GRAPH}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`

            const response = await get(url)

            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e)
        return []
    }
}

export const getGroupNameForFish = async (pVisitId, orgId, templateId, invId) => {
    try {
        if (invId !== undefined) {
            const url = `${SUB_ANALYTICAL_CHEM_GRP_NAME_FISH}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`

            const response = await get(url)

            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e)
        return []
    }
}

export const getGroupLevelGttReportForGraphImage = async (pVisitId, orgId, templateId, invId) => {
    try {
        console.log("urlValue",`${GET_GROUP_LEVEL_GTT_REPORT_GRAPH_IMAGE}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        const response = await get(`${GET_GROUP_LEVEL_GTT_REPORT_GRAPH_IMAGE}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const gettestedDeviceNameList = async (pVisitId, orgId, templateId, invId) => {
    try {
        if (invId !== undefined) {
            const url = `${CT_COVER_PAGE_TEST_DEVICE_REPORT}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`

            const response = await get(url)

            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e)
        return []
    }
}
