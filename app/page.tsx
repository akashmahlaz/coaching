import SignIn from "@/components/auth/sign-in";
import SignOut from "@/components/auth/sign-out";


export default function Home() {
  return (
   <>
  <div className="flex flex-col bg-slate-950 dark:bg-slate-800 items-center justify-center min-h-screen p-4">
    
   <SignIn/>
   <SignOut/>
  </div>
   </>
  );
}
