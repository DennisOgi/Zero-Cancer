/** HPV vaccination for girls aged 9–14: free at every facility. */
export const HPV_GIRL_VACCINATION_ID = "22222222-2222-2222-2222-222222222228"

/** Services facilities must offer at no charge; bookings skip payment. */
export const FREE_SERVICE_IDS: readonly string[] = [HPV_GIRL_VACCINATION_ID]

export function isFreeService(screeningTypeId?: string | null) {
  return Boolean(screeningTypeId) && FREE_SERVICE_IDS.includes(screeningTypeId!)
}
