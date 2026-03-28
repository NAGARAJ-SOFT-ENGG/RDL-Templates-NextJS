import {INV_REPORT} from './api-urls'
import {get} from './Service'

export const getInvestigationValuesReport = async (pVisitID, orgId, templateId, invId) => {
    try {
        if (invId !== undefined) {
            const url = `${INV_REPORT}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`;
            console.log(url);  
            const response = await get(url);

            return response;
        } else {
            return [];
        }
    } catch (e) {
        console.log(e);
        return [];
    }
}
