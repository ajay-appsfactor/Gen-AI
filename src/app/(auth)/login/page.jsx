"use client";

import { Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Login() {
  const { data: session, status } = useSession();
  console.log(session);
  const router = useRouter();

  if (status === "loading") {
    return <p className="p-4">Loading...</p>;
  }

  if (session?.user) {
    router.push("/");
    return null;
  }

  return (
    <div>
      <header className="p-4 text-2xl font-bold">Appsfactor</header>

      <div className="max-w-xs mx-auto text-center mt-8">
        <h1 className="text-3xl font-semibold">Log in or sign up</h1>

        <p className="text-gray-500 mt-3 text-sm leading-5">
          You'll get smarter responses and can upload files, images and more.
        </p>

        <div className="mt-7">
          <form>
            <input
              className="border border-gray-300 p-3 w-full rounded-xl placeholder:text-gray-400 outline-none"
              placeholder="Email address"
            />

            <button
              type="submit"
              className="rounded-xl bg-black w-full p-3 text-white my-7 cursor-pointer"
            >
              Continue
            </button>
          </form>

          <div className="flex gap-2 items-center">
            <div className="flex-1 h-px bg-gray-200" />
            <div className="px-1 font-bold text-xs text-gray-800">OR</div>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="mt-7 space-y-3">
            <button
              className="auth-btns cursor-pointer"
              onClick={() => signIn("google")}
            >
              <Image
                src="https://auth-cdn.oaistatic.com/assets/google-logo-NePEveMl.svg"
                width={20}
                height={20}
                alt="Google"
                unoptimized
              />
              Continue with Google
            </button>

            <button className="auth-btns">
              <Image
                src="https://auth-cdn.oaistatic.com/assets/microsoft-logo-BUXxQnXH.svg"
                width={20}
                height={20}
                alt="Microsoft"
                unoptimized
              />
              Continue with Microsoft
            </button>

            <button className="auth-btns">
              <Image
                src="https://auth-cdn.oaistatic.com/assets/apple-logo-vertically-balanced-rwLdlt8P.svg"
                width={20}
                height={20}
                alt="Apple"
                unoptimized
              />
              Continue with Apple
            </button>

            <button className="auth-btns">
              <Phone width={20} height={20} />
              Continue with phone
            </button>
          </div>
        </div>

        <div className="mt-5 flex justify-center items-center gap-2 text-sm text-gray-600">
          <Link href="/" className="underline">
            Terms of Use
          </Link>
          <span>|</span>
          <Link href="/" className="underline">
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  );
}
