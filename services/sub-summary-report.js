import { SUB_SUMMARY_REPORT_INVEST_SUMMARY, SUB_SUMMARY_REPORT_ORDERED_INVEST_CLOSED, SUB_SUMMARY_REPORT_PENDING_LIST_WITH_TAT, SUB_SUMMARY_REPORT_REVIEWS_AND_COMMENTS } from "./api-urls";
import { get } from "./Service";


export const getSubSummaryInvestigationValuesReportCommonSummary = async (pVisitID, orgId, templateId, invId, grouporgIds, isServiceRequest) => {
    try {
        const response = await get(`${SUB_SUMMARY_REPORT_INVEST_SUMMARY}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}&grouporgIds=${grouporgIds}&isServiceRequest=${isServiceRequest}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getSubSummaryOrderedInvestigationsAndClosed = async (pVisitID, orgId, isServiceRequest) => {
    try {
        const response = await get(`${SUB_SUMMARY_REPORT_ORDERED_INVEST_CLOSED}?pVisitId=${pVisitID}&orgId=${orgId}&isServiceRequest=${isServiceRequest}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getSubSummaryPendingItemsListWithTAT = async (pVisitID, orgId) => {
    try {
        const response = await get(`${SUB_SUMMARY_REPORT_PENDING_LIST_WITH_TAT}?pVisitId=${pVisitID}&orgId=${orgId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getSubSummaryReviewsAndComments= async (pVisitID, orgId) => {
    try {
        const response = await get(`${SUB_SUMMARY_REPORT_REVIEWS_AND_COMMENTS}?pVisitId=${pVisitID}&orgId=${orgId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}