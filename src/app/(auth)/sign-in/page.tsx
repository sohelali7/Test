import { SignIn } from "@/features";
import { Suspense } from "react";


export default function SignInPage() {
  return (
    <main>
       <Suspense fallback={<div>Loading...</div>}>
          <SignIn />
       </Suspense>
    </main>
  );
}
