import { GET_MICRO1_INV_VALUES,INV_REPORT } from "./api-urls";
import { get } from "./Service";

export const getRandDReportvalues = async (visitId, orgId, templateId, invId) => {
  try {
    const response = await get(`${GET_MICRO1_INV_VALUES}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`);
    return response;
  } catch (e) {
    console.log(e);
    return [];
  }
};



export const getInvestigationValuesReport = async (pVisitID, orgId, templateId, invId) => {
  try {
      if (invId !== undefined) {
          const url = `${INV_REPORT}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`;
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