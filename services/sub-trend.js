import { SUB_TREND_INVEST_VALUES_REPORT } from "./api-urls";
import { get } from "./Service";


export const getSubTrendInvestigationValuesReport = async (pVisitID, orgId, isServiceRequest) => {
    try {
        const response = await get(`${SUB_TREND_INVEST_VALUES_REPORT}?pVisitId=${pVisitID}&orgId=${orgId}&isServiceRequest=${isServiceRequest}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}