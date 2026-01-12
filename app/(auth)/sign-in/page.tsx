import { Metadata } from "next";
import SignInForm from "./components/sign-in-form";

export const metadata: Metadata = {
  title: "Sign In",
  description: "",
};

export default function SignInPage() {
  return (
    <div>
      <SignInForm />
    </div>
  );
}
