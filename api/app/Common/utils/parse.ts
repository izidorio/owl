import Env from "@ioc:Adonis/Core/Env";
import { format } from "date-fns";

export const parse = {
  urlS3(location: string): string {
    return `https://${Env.get("S3_BUCKET")}.s3.amazonaws.com/${location}`;
  },
  date(payload: string): string {
    const day = parseInt(payload.slice(0, 2));
    const month = parseInt(payload.slice(2, 4));
    const year = 2000 + parseInt(payload.slice(4, 6));
    const hours = parseInt(payload.slice(6, 8));
    const minutes = parseInt(payload.slice(8, 10));

    const date = new Date(year, month - 1, day, hours + 3, minutes);
    const isoTimestamp = format(date, "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
    return isoTimestamp;
  },
  formatDatePtBR(dateISO: string): string {
    const year = dateISO.slice(0, 4);
    const month = dateISO.slice(5, 2);
    const day = dateISO.slice(8, 2);
    const hours = parseInt(dateISO.slice(11, 2));
    const minutes = parseInt(dateISO.slice(14, 2));

    return `${day}/${month}/${year} ${hours}:${minutes}`;
  },
};
