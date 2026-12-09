// Starts a private copy of the mock API for the test run, on a free port,
// with a fixed latency so sequential and parallel requests can be told apart.
import { startApiServer } from './api/server.mjs';

const LATENCY = 300;

export default async function setup(project) {
  const api = await startApiServer({ port: 0, latency: LATENCY });
  project.provide('apiUrl', api.url);
  project.provide('apiLatency', LATENCY);
  return () => api.close();
}
