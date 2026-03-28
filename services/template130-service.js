import {GROUP_LEVEL_GTT_REPORT_GRAPH_PKG,GET_GROUP_LEVEL_GTT_REPORT_GRAPH_PKG_IMAGE} from './api-urls'
import { get } from './Service'

// export const getGroupLevelGttReportForGraphPKG = async (pVisitId, orgId, templateId, invId) => {
//     try {
//         if (invId !== undefined) {
//             const url = `${GROUP_LEVEL_GTT_REPORT_GRAPH_PKG}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`
//             console.log("Constructed URL:", url)

//             const response = await get(url)
//             console.log("Response:", response)

//             return response
//         } else {
//             return []
//         }
//     } catch (e) {
//         console.log(e)
//         return []
//     }
// }

export const getGroupLevelGttReportForGraphPKG = async (visitId, orgId, templateId, invId) => {
    try {
        console.log("jndkdfd",`${GROUP_LEVEL_GTT_REPORT_GRAPH_PKG}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        const response = await get(`${GROUP_LEVEL_GTT_REPORT_GRAPH_PKG}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getGroupLevelGttReportForGraphPkgImage = async (pVisitId, orgId, templateId, invId) => {
    try {
        console.log("urlValue",`${GET_GROUP_LEVEL_GTT_REPORT_GRAPH_PKG_IMAGE}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        const response = await get(`${GET_GROUP_LEVEL_GTT_REPORT_GRAPH_PKG_IMAGE}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}
