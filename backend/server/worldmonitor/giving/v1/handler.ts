import type { GivingServiceHandler } from '../../../../../frontend/src/generated/server/worldmonitor/giving/v1/service_server';

import { getGivingSummary } from './get-giving-summary';

export const givingHandler: GivingServiceHandler = {
  getGivingSummary,
};
