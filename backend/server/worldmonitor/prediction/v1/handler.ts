import type { PredictionServiceHandler } from '../../../../../frontend/src/generated/server/worldmonitor/prediction/v1/service_server';

import { listPredictionMarkets } from './list-prediction-markets';

export const predictionHandler: PredictionServiceHandler = {
  listPredictionMarkets,
};
