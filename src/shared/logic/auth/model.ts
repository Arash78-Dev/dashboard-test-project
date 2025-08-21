import { User } from "@/service/model";

export type UserData = User & {
  getFullName?: () => string;
};
