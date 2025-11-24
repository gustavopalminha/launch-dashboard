export interface Rocket {
  id: string;
  name: string;
  flickr_images: string[];
}

export interface Launchpad {
  id: string;
  region: string;
}

export interface Launch {
  id: string;
  name: string;
  date_utc: string;
  success: boolean | null;
  flight_number: number;
  details: string | null;
  links: {
    article: string | null;
    webcast: string | null;
    wikipedia: string | null;
  };
  rocket: Rocket;
  launchpad: Launchpad;
}

export type LaunchStatus = 'all' | 'success' | 'failure' | 'upcoming';

export interface LaunchQuery {
  query?: {
    _id?: { $in: string[] };
    $text?: { $search: string };
    success?: boolean;
    date_utc?: { $gt: string } | { $lte: string };
  };
  options: {
    populate: string[];
    sort?: { [key: string]: string };
    page?: number;
    limit?: number;
  };
}

export interface LaunchQueryResponse {
  docs: Launch[];
  totalDocs: number;
  page: number;
  totalPages: number;
  hasNextPage: boolean;
}
