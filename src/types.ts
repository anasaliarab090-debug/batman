export type PageId = 'home' | 'about' | 'services' | 'vision' | 'get-started';

export type ServiceTrackId =
  | 'private-screening'
  | 'brand-partnership'
  | 'exhibition-licensing'
  | 'vip-premiere';

export interface NavigateOptions {
  preselectedTrack?: ServiceTrackId;
}
