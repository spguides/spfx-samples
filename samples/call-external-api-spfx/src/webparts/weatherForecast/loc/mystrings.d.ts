declare interface IWeatherForecastWebPartStrings {
  PropertyPaneDescription: string;
  LocationGroupName: string;
  LatitudeFieldLabel: string;
  LongitudeFieldLabel: string;
  ApiBaseUrlFieldLabel: string;
  EchoUrlFieldLabel: string;
  SecureApiGroupName: string;
  SecureApiResourceFieldLabel: string;
  SecureApiUrlFieldLabel: string;
}

declare module 'WeatherForecastWebPartStrings' {
  const strings: IWeatherForecastWebPartStrings;
  export = strings;
}
