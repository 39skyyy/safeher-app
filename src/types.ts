export type PageId =
  | 'home'
  | 'map'
  | 'report'
  | 'scenario'
  | 'guide'
  | 'data'
  | 'learn'
  | 'profile';

export type ReportCategory = '照明不足' | '可疑逗留' | '設備異常' | '環境死角';

export type ReportTimeRange = '剛剛發生' | '1小時內' | '夜間常見狀況';

export interface AnonymousReport {
  id: string;
  location: string;
  category: ReportCategory;
  timeRange: ReportTimeRange;
  notes: string;
  hasPhoto: boolean;
  photoName?: string;
  createdAt: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
}

export interface UserSettings {
  autoShareLocation: boolean;
  hotspotAlert: boolean;
  nearbyReportPush: boolean;
  contacts: EmergencyContact[];
}

export interface MapPinItem {
  id: string;
  title: string;
  meta: string;
  address: string;
  query: string;
  layer: 'light' | 'cctv' | 'alert' | 'store';
  icon: string;
  badgeText: string;
  tone: 'primary' | 'secondary' | 'error';
  positionClass: string;
}

export interface RouteOption {
  id: 'safe' | 'shortcut';
  badgeText: string;
  badgeTone: 'primary' | 'error';
  title: string;
  meta: string;
  description: string;
  waypoint: string;
  fallbackDestination: string;
}

export interface ScenarioChoice {
  id: string;
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
  label: string;
  adviceTitle: string;
  adviceBody: string;
  recommended?: boolean;
}

export interface ScenarioItem {
  id: string;
  topicLabel: string;
  badgeText: string;
  timeLabel: string;
  question: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  choices: ScenarioChoice[];
}

export interface GuidePrinciple {
  id: string;
  title: string;
  summary: string;
  detail: string;
  phraseTitle: string;
  phraseBody: string;
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
}

export interface AppNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
  targetPage: PageId;
}
