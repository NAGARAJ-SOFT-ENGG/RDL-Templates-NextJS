import { CBC_SAMPLES_FOR_ALL, GET_INVESTIGATION_VALUES_ELECTRO } from './api-urls'
import { get } from './Service'

export const getSampleSForall = async (pVisitId, orgId, templateId, invId) => {
    try {
        if (invId !== undefined) {
            const url = `${CBC_SAMPLES_FOR_ALL}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`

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

export const getInvestigationValuesReportElectro = async (pVisitId, orgId, templateId, invId) => {
    try {
        if (invId !== undefined) {
            const url = `${GET_INVESTIGATION_VALUES_ELECTRO}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`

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