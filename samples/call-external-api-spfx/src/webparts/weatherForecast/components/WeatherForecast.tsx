import * as React from 'react';
import { MessageBar, MessageBarType, PrimaryButton, DefaultButton, Spinner, SpinnerSize, TextField } from '@fluentui/react';
import styles from './WeatherForecast.module.scss';
import type { IWeatherForecastProps } from './IWeatherForecastProps';
import { IFeedback, IForecast } from '../models/IWeather';
import { ApiError } from '../services/readJson';

// Turn any failure into one readable line
function describeError(error: unknown): string {
  if (error instanceof ApiError) {
    return `The API returned an error. ${error.message}`;
  }
  // fetch rejects with a TypeError when the browser blocks the call (CORS) or the network is down
  if (error instanceof TypeError) {
    return `Couldn't reach the API (${error.message}). If the browser console shows a CORS error, ` +
      'this API doesn\'t allow calls from SharePoint pages.';
  }
  return String(error);
}

const WeatherForecast: React.FC<IWeatherForecastProps> = (props) => {
  const { latitude, longitude, weatherService, echoService, secureApi, secureApiUrl } = props;
  const [forecast, setForecast] = React.useState<IForecast | undefined>();
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | undefined>();
  const [comment, setComment] = React.useState<string>('');
  const [sending, setSending] = React.useState<boolean>(false);
  const [echoed, setEchoed] = React.useState<IFeedback | undefined>();
  const [postError, setPostError] = React.useState<string | undefined>();
  const [secureResult, setSecureResult] = React.useState<string | undefined>();

  const loadForecast = React.useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(undefined);
    try {
      setForecast(await weatherService.getForecast(latitude, longitude));
    } catch (err) {
      setForecast(undefined);
      setError(describeError(err));
    } finally {
      setLoading(false);
    }
  }, [weatherService, latitude, longitude]);

  React.useEffect(() => {
    loadForecast().catch(() => undefined);
  }, [loadForecast]);

  // Optional: call an Entra ID-secured API with AadHttpClient
  React.useEffect(() => {
    if (!secureApi || !secureApiUrl) {
      return;
    }
    secureApi.getJson<Record<string, unknown>>(secureApiUrl)
      .then((json) => setSecureResult(JSON.stringify(json, undefined, 2)))
      .catch((err) => setSecureResult(describeError(err)));
  }, [secureApi, secureApiUrl]);

  const sendFeedback = async (): Promise<void> => {
    setSending(true);
    setPostError(undefined);
    setEchoed(undefined);
    try {
      setEchoed(await echoService.send({
        city: forecast ? `${forecast.city}, ${forecast.state}` : 'Unknown',
        comment,
        sentOn: new Date().toISOString()
      }));
      setComment('');
    } catch (err) {
      setPostError(describeError(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <section className={styles.weatherForecast}>
      <h2 className={styles.title}>
        {forecast ? `Forecast for ${forecast.city}, ${forecast.state}` : 'Weather forecast'}
      </h2>

      {loading && <Spinner size={SpinnerSize.large} label="Loading the forecast from api.weather.gov..." />}

      {!loading && error && (
        <MessageBar messageBarType={MessageBarType.error} isMultiline={true}>{error}</MessageBar>
      )}

      {!loading && forecast && (
        <>
          <p className={styles.updated}>Updated {new Date(forecast.updated).toLocaleString('en-US')}</p>
          <table className={styles.periods}>
            <thead>
              <tr><th>Period</th><th>Temp</th><th>Forecast</th><th>Rain</th><th>Wind</th></tr>
            </thead>
            <tbody>
              {forecast.periods.map((p) => (
                <tr key={p.number}>
                  <td>{p.name}</td>
                  <td>{p.temperature}&deg;{p.temperatureUnit}</td>
                  <td>{p.shortForecast}</td>
                  <td>{p.probabilityOfPrecipitation.value ?? 0}%</td>
                  <td>{p.windSpeed} {p.windDirection}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      <DefaultButton text="Refresh" iconProps={{ iconName: 'Refresh' }} onClick={() => { loadForecast().catch(() => undefined); }} disabled={loading} />

      <h3 className={styles.subTitle}>Send feedback (POST)</h3>
      <TextField label="Comment" value={comment} onChange={(_, v) => setComment(v || '')} />
      <PrimaryButton className={styles.send} text={sending ? 'Sending...' : 'Send feedback'}
        onClick={() => { sendFeedback().catch(() => undefined); }} disabled={sending || !comment} />
      {postError && <MessageBar messageBarType={MessageBarType.error} isMultiline={true}>{postError}</MessageBar>}
      {echoed && (
        <MessageBar messageBarType={MessageBarType.success} isMultiline={true}>
          The echo endpoint returned: <code>{JSON.stringify(echoed)}</code>
        </MessageBar>
      )}

      {secureResult && (
        <>
          <h3 className={styles.subTitle}>Entra ID-secured API (AadHttpClient)</h3>
          <pre className={styles.json}>{secureResult}</pre>
        </>
      )}
    </section>
  );
};

export default WeatherForecast;
