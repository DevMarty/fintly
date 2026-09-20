import createFetchClient from 'openapi-fetch';
import createClient from 'openapi-react-query';
import { CONFIG } from '@/shared/model/config';
import { ApiPaths } from './types';

export const fetchClient = createFetchClient<ApiPaths>({
  baseUrl: CONFIG.API_BASE_URL,
  credentials: 'include',
});

export const rqClient = createClient(fetchClient);
