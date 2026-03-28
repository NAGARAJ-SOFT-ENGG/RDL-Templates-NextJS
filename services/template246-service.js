import { SUB_VALUES_NON_PATHOLOGY_HISTO ,SUBNONPATHOLOGY_DATASET3} from "./api-urls";
import { get } from "./Service";


export const getValuesforNonPathology = async (pVisitID, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${SUB_VALUES_NON_PATHOLOGY_HISTO}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getmolecularbiologyvaluesforinoderable_NIPT = async (pVisitID, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${SUBNONPATHOLOGY_DATASET3}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}

// export const getNIPSImage = async (pVisitID, orgId, templateId, invId) => {
//     try {
//         if (invId != undefined) {
//             const response = await get(`${SUBNONPATHOLOGY_NIPS}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
//             return response
//         } else {
//             return []
//         }
//     } catch (e) {
//         console.log(e);
//         return []
//     }
// }

