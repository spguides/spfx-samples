import { HttpClientResponse } from '@microsoft/sp-http';
import { IApiProblem } from '../models/IWeather';

// Thrown when the API answers, but not with a 2xx status
export class ApiError extends Error {
  public readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    // SPFx compiles to ES5: without this line, "instanceof ApiError" is false
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

// HttpClient does NOT reject on 404 or 500, so check response.ok yourself
export async function readJson<T>(response: HttpClientResponse): Promise<T> {
  if (response.ok) {
    return (await response.json()) as T;
  }

  let detail = response.statusText;
  try {
    const problem = (await response.json()) as IApiProblem;
    detail = problem.detail || problem.title || detail;
  } catch {
    // the error body wasn't JSON; keep the status text
  }
  throw new ApiError(`${response.status}: ${detail}`, response.status);
}
