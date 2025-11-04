// @ts-ignore
import {IPAPI_SECRET_KEY} from "@env"

export const getIpApiKey = () => {
  return IPAPI_SECRET_KEY || "";
}