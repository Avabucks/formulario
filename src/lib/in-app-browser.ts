// Google rifiuta l'OAuth nelle webview (403 disallowed_useragent)
const IN_APP_UA =
  /TikTok|musical_ly|BytedanceWebview|trill_|Instagram|FBAN|FBAV|FB_IAB|Snapchat|Line\/|; wv\)/i;

export function isInAppBrowser(userAgent: string) {
  return IN_APP_UA.test(userAgent);
}
