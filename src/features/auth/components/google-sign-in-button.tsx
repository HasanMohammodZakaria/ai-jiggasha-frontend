"use client";

import { GoogleLogin } from "@react-oauth/google";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useState } from "react";

import { InlineAlert } from "../../../components/shared/inline-alert";
import { getErrorMessage } from "../../../lib/api/errors";
import { useGoogleSignIn } from "../queries";

/** Google Identity Services button. The returned credential is verified by the backend. */
export function GoogleSignInButton() {
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const googleSignIn = useGoogleSignIn();
  const [message, setMessage] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <div className="flex justify-center">
        <GoogleLogin
          theme={resolvedTheme === "dark" ? "filled_black" : "outline"}
          size="large"
          text="continue_with"
          shape="rectangular"
          onSuccess={(response) => {
            setMessage(null);
            if (!response.credential) {
              setMessage("Google did not return a sign-in credential. Please try again.");
              return;
            }
            googleSignIn.mutate(response.credential, {
              onSuccess: () => router.replace("/dashboard"),
              onError: (error) => setMessage(getErrorMessage(error)),
            });
          }}
          onError={() => setMessage("Google sign-in failed. Please try again.")}
        />
      </div>
      {message ? <InlineAlert variant="error">{message}</InlineAlert> : null}
    </div>
  );
}
