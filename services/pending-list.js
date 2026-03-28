import { PENDING_LIST_DEFLAG_REASON_FOR_REPORT, PENDING_LIST_PENDING_ITEMS, PENDING_LIST_TEST_NAMES_PROCESSING_LOCATION } from "./api-urls";
import { get } from "./Service";


export const getPendingListPendingItems = async (pVisitId, orgId) => {
    try {
        const response = await get(`${PENDING_LIST_PENDING_ITEMS}?pVisitId=${pVisitId}&orgId=${orgId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getPendingListDeflagReasonForReport = async (pVisitId, orgId, grporgIds) => {
    try {
        const response = await get(`${PENDING_LIST_DEFLAG_REASON_FOR_REPORT}?pVisitId=${pVisitId}&orgId=${orgId}&grporgIds=${grporgIds}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getPendingListTestNamesByProcessingLocation = async (pVisitId, orgId, grporgIds) => {
    try {
        const response = await get(`${PENDING_LIST_TEST_NAMES_PROCESSING_LOCATION}?pVisitId=${pVisitId}&orgId=${orgId}&grporgIds=${grporgIds}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}