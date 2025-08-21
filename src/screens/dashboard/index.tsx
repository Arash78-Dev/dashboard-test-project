"use client";

import styles from "./style/dashboard.module.scss";
import { useEffect, useState } from "react";
import auth from "@/shared/logic/auth";
import { useRouter } from "next/navigation";
import { UserData } from "@/shared/logic/auth/model";

const DashboardPage = () => {
  const router = useRouter();
  const [data, setData] = useState<UserData | null>(null);

  useEffect(() => {
    if (!auth.isUserLoggedIn()) {
      router.push("/login");
      return;
    }
    setData(auth.getUserData());
  }, [router]);

  return (
    <main className={styles.dashboard}>
      <h1 className={styles.dashboard__title}>
        {!!data ? `Dashboard ${data.getFullName?.()}` : "Loading..."}
      </h1>
    </main>
  );
};

export default DashboardPage;
