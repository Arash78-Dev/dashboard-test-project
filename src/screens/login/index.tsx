"use client";

import styles from "./style/login.module.scss";
import Button from "@/shared/components/Button";
import Input from "@/shared/components/Input";
import useLoginForm from "./logic/form";
import { useEffect } from "react";
import auth from "@/shared/logic/auth";
import { useRouter } from "next/navigation";
import { useGetUserMutation } from "@/service";

const LoginPage = () => {
  const { phoneNumber, submitHandler, onChange } = useLoginForm();
  const { mutate, isLoading } = useGetUserMutation();
  const router = useRouter();

  useEffect(() => {
    if (!auth.isUserLoggedIn()) return;
    router.push("/dashboard");
  }, [router]);

  const submit = submitHandler(() => {
    mutate().then((data) => {
      if (!data?.results[0]) return;
      auth.setUserData(data?.results[0]);
      router.push("/dashboard");
    });
  });

  return (
    <main className={styles.login}>
      <div className={styles.login__container}>
        <div className={styles.login__container__header}>
          <h1>Welcome to our app</h1>
        </div>

        <form className={styles.login__container__form} onSubmit={submit}>
          <div className={styles.login__container__form__input}>
            <Input
              title="Phone Number"
              onChange={onChange}
              value={phoneNumber.value}
              isInvalid={phoneNumber.isInvalid}
              errorMessage={phoneNumber.errorMessage}
            />
          </div>

          <div className={styles.login__container__form__submit}>
            <Button
              className={styles.login__container__form__submit__button}
              isLoading={isLoading}
            >
              Login
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default LoginPage;
