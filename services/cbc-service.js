import { CBC_REPORT_ELECTRO, CBC_SAMPLES_FOR_ALL } from "./api-urls";
import { get } from "./Service";

export const getCbcReportElectro = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${CBC_REPORT_ELECTRO}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getCbcSamplesForAll = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${CBC_SAMPLES_FOR_ALL}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}