import { AadHttpClient, AadHttpClientFactory } from '@microsoft/sp-http';
import { readJson } from './readJson';

// Calls an API protected by Microsoft Entra ID. SPFx gets the access token for you.
export class SecureApiService {
  private readonly factory: AadHttpClientFactory;
  private readonly resource: string;

  // resource = the API's Application ID URI or client ID, e.g. api://<client-id>
  constructor(factory: AadHttpClientFactory, resource: string) {
    this.factory = factory;
    this.resource = resource;
  }

  public async getJson<T>(url: string): Promise<T> {
    const client: AadHttpClient = await this.factory.getClient(this.resource);
    const response = await client.get(url, AadHttpClient.configurations.v1);
    return readJson<T>(response);
  }
}
