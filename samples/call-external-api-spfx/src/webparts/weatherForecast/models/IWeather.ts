// Shapes of the api.weather.gov responses we read (only the fields the web part uses)
export interface IPointResponse {
  properties: {
    forecast: string;
    relativeLocation: {
      properties: { city: string; state: string };
    };
  };
}

export interface IForecastPeriod {
  number: number;
  name: string;
  temperature: number;
  temperatureUnit: string;
  probabilityOfPrecipitation: { value?: number }; // the API sends null when there is no chance of rain
  windSpeed: string;
  windDirection: string;
  shortForecast: string;
}

export interface IForecastResponse {
  properties: {
    updateTime: string;
    periods: IForecastPeriod[];
  };
}

// What the service hands to the React component
export interface IForecast {
  city: string;
  state: string;
  updated: string;
  periods: IForecastPeriod[];
}

// Error body (application/problem+json) that api.weather.gov returns with 4xx/5xx
export interface IApiProblem {
  title?: string;
  detail?: string;
  status?: number;
}

// Body we POST to the echo endpoint, and what it sends back
export interface IFeedback {
  city: string;
  comment: string;
  sentOn: string;
}

export interface IEchoResponse {
  json: IFeedback;
}
