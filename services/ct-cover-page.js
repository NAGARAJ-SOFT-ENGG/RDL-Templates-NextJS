import { CT_COVER_PAGE_INVESTIGATION_GENETICS, CT_COVER_PAGE_TEST_DEVICE_REPORT } from "./api-urls";
import { get } from "./Service";


export const getCtCoverPageInvestigationValuesReportForGenetics= async (pVisitID, orgId, templateId, invId) => {
    try {
        const response = await get(`${CT_COVER_PAGE_INVESTIGATION_GENETICS}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}

export const getCtCoverPageTestDeviceNameForReport= async (pVisitID, orgId, templateId, invId) => {
    try {
        const response = await get(`${CT_COVER_PAGE_TEST_DEVICE_REPORT}?pVisitID=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}