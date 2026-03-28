import { SUB_SUMMARY_REPORT_INVEST_SUMMARY,SUB_TREND_INVEST_VALUES_REPORT, SUB_SUMMARY_REPORT_ORDERED_INVEST_CLOSED,SUB_SUMMARY_REPORT_REVIEWS_AND_COMMENTS,SUB_SUMMARY_REPORT_PENDING_LIST_WITH_TAT,GET_RESULT_TRENDS_IMAGE} from "./api-urls";
import { get } from "./Service";
export const getInvestigationValuesReportCommonSummary = async (pVisitId, orgId, templateId, invId, groupOrgIDs, isServiceRequest="") => {
    try {
        if (invId != undefined) {
             const response = await get(`${SUB_SUMMARY_REPORT_INVEST_SUMMARY}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}&groupOrgIDs=${groupOrgIDs}&isServiceRequest="${isServiceRequest}"`)
             return response
 
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}
 
export const getOrderedInvestigationsandClosed = async (pVisitID, orgID, isServiceRequest) => {
    try {
        const response = await get(`${SUB_SUMMARY_REPORT_ORDERED_INVEST_CLOSED}?pVisitId=${pVisitID}&orgId=${orgID}&isServiceRequest=${isServiceRequest}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}
export const getReviewsAndComments = async (pVisitID, orgID) => {
    try {
        const response = await get(`${SUB_SUMMARY_REPORT_REVIEWS_AND_COMMENTS}?pVisitId=${pVisitID}&orgId=${orgID}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getPendingItemsListWithTAT = async (pVisitID, orgID) => {
    try {
        const response = await get(`${SUB_SUMMARY_REPORT_PENDING_LIST_WITH_TAT}?pVisitId=${pVisitID}&orgId=${orgID}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getresulttrends = async (pVisitId,orgId,isServiceRequest="") => {
    try {
        const response = await get(`${SUB_TREND_INVEST_VALUES_REPORT}?pVisitId=${pVisitId}&orgId=${orgId}&isServiceRequest="${isServiceRequest}"`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getResultTrendsImages = async (pVisitId,orgId) => {
    try {
        const response = await get(`${GET_RESULT_TRENDS_IMAGE}?pVisitId=${pVisitId}&orgId=${orgId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

 
 
 
