import { ForgetPassword } from "@/features/auth";

export default function ForgetPasswordPage() {
  const goBack = () => {
    // Use your router here, e.g.:
    // router.back() if you're using Next.js router
    window.history.back();
  };

  return (
    <div>
      <ForgetPassword goBack={goBack} />
    </div>
  );
}
