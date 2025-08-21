import { UserData } from "@/shared/logic/auth/model";
import appLocalStorage from "@/shared/logic/localStorage";

const auth = {
  setUserData: (userData: UserData) => {
    appLocalStorage.setItem("userData", userData);
  },
  getUserData: () => {
    const userData = appLocalStorage.getItem<UserData>("userData");
    if (!userData) return null;
    userData.getFullName = () => {
      return `${userData.name.title} ${userData.name.first} ${userData.name.last}`;
    };

    return userData;
  },
  deleteUserData: () => {
    appLocalStorage.deleteItem("userData");
  },
  isUserLoggedIn: () => {
    return appLocalStorage.getItem<UserData>("userData") !== null;
  },
};

export default auth;
