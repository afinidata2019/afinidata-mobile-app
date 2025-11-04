export interface optionNotificationResponseHandler {
  userId?: number;
  instanceSelected: number;
  language?: string;
  mobileUserId: number;
}

export interface SessionRedirectI {
  botId: number;
  channelId: string;
  token: string;
}

export interface HandleNotificationParams {
  response: any;
}
