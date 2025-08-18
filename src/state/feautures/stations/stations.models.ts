export interface Station {
  id: string;
  name: string;
}

export interface StationsState {
  results: Station[];
  loading: boolean;
  error: string | null;
}


