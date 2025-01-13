import Navbar from "@/app/UIComponents/Navbar"
import { signIn } from "@/app/auth";

export default function Signup() {
  return (
    <>
    <Navbar/>
    <form
      action={async () => {
        "use server"
        await signIn("google")
      }}
    >
      <button type="submit">Signin with Google</button>
    </form>
    </>
  );
}