"use client";
import { useEffect } from "react";
import styles from "./style/mainPage.module.scss";
import auth from "@/shared/logic/auth";
import { useRouter } from "next/navigation";

const MainPage = () => {
  const router = useRouter();

  useEffect(() => {
    router.push(auth.isUserLoggedIn() ? "/dashboard" : "/login");
  }, [router]);

  return (
    <main className={styles.main}>
      <p>loading...</p>
    </main>
  );
};

export default MainPage;
