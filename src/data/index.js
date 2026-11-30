// Barrel re-export for the DzairPlan data layer.
// Pure JS reference data: geography, destinations, transport, lodging, activities.

export { GEOGRAPHY_VERSION } from '../utils/constants'
export { REGIONS, WILAYAS, WILAYA_BY_CODE, wilayasInRegion, wilayaName } from './geography'

export { DESTINATIONS, DESTINATION_TAGS, destinationById, destinationsInWilaya, destinationsByTag } from './destinations'

export { TRANSPORT_MODES, TRANSPORT_TAGS, transportById, transportForRegion } from './transport'

export { LODGING_TYPES, LODGING, lodgingById, lodgingInWilaya, lodgingByType } from './lodging'

export { ACTIVITIES, ACTIVITY_TAGS, activityById, activitiesInWilaya, activitiesByTag } from './activities'
