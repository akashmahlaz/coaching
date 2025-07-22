import SignIn from "@/components/auth/sign-in";
import SignOut from "@/components/auth/sign-out";


export default function Home() {
  return (
   <>
   <h1>Welcome to the Coaching App</h1>
   <SignIn/>
   <SignOut/>
   </>
  );
}
