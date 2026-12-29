import { DEMO } from './config';
import { demoApi } from './demoApi';
import { supabaseApi } from './supabaseApi';

export const api = DEMO ? demoApi : supabaseApi;
