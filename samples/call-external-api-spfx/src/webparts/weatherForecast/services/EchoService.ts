import { HttpClient } from '@microsoft/sp-http';
import { IEchoResponse, IFeedback } from '../models/IWeather';
import { readJson } from './readJson';

export class EchoService {
  private readonly http: HttpClient;
  private readonly url: string;

  constructor(http: HttpClient, url: string) {
    this.http = http;
    this.url = url;
  }

  // POST a JSON body; the echo endpoint sends the same JSON back
  public async send(feedback: IFeedback): Promise<IFeedback> {
    const response = await this.http.post(this.url, HttpClient.configurations.v1, {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(feedback)
    });
    const echo = await readJson<IEchoResponse>(response);
    return echo.json;
  }
}
