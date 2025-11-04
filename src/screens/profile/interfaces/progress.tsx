export interface ProgressResponse {
  report_type: string;
  stage: Stage;
  alerts: any[];
  alert_url: string;
  progress: Progress[];
}

export interface Progress {
  area: Area;
  area_total: number;
  completed: number;
}

export interface Area {
  id: number;
  name: string;
  image_url: string;
}

export interface Stage {
  name: string;
  description: string;
  image_url: string;
}
