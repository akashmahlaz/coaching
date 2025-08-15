import SignIn from "@/components/auth/sign-in";

export default function signin(){
    return(
        <>
        <div className="flex min-h-dvh items-center justify-center bg-gradient-to-r from-amber-500 to-blue-300  px-2 sm:px-4">
            <div className="w-full max-w-md bg-gradient-to-r from-amber-500 to-blue-300 rounded-lg shadow-lg p-4 sm:p-8 mx-auto">
                <SignIn />
            </div>
        </div>
        </>
    )
}