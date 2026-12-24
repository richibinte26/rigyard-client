
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import FormField from "@/components/FormField";
import GoogleButton from "@/components/GoogleButton";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/uploadImage";

const input = "mt-1 w-full rounded-md border bg-background px-3 py-2 font-normal";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const { name, email, password, role, photo } = Object.fromEntries(new FormData(event.currentTarget));

    if (password.length < 6) return toast.error("Password must be at least 6 characters");
    if (!/[a-z]/.test(password)) return toast.error("Password needs a lowercase letter");
    if (!/[A-Z]/.test(password)) return toast.error("Password needs an uppercase letter");

    setLoading(true);
    try {
      const image = photo?.size ? await uploadImage(photo) : undefined;
      const { error } = await authClient.signUp.email({ name, email, password, role, image });
      if (error) throw new Error(error.message || "Registration failed");
      toast.success("Account created");
      router.push("/");
    } catch (err) {
      toast.error(err.message);
    }
    setLoading(false);
  }

  return (
    <section className="mx-auto max-w-md px-4 py-12">
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-card p-6">
        <h1 className="text-3xl font-bold">Create your account</h1>
        <FormField label="Name" name="name" type="text" />
        <FormField label="Email" name="email" type="email" />
        <FormField label="Password" name="password" type="password" />
        <label className="block font-medium">
          I want to
          <select name="role" defaultValue="customer" className={input}>
            <option value="customer">Rent equipment (Customer)</option>
            <option value="owner">List my equipment (Owner)</option>
          </select>
        </label>
        <label className="block font-medium">
          Photo (optional)
          <input name="photo" type="file" accept="image/*" className={input} />
        </label>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Creating account..." : "Register"}
        </Button>
        <GoogleButton />
        <p className="text-center text-sm">
          Already registered? <Link href="/login" className="font-semibold underline">Login</Link>
        </p>
      </form>
    </section>
  );
}



// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { toast } from "sonner";
// import FormField from "@/components/FormField";
// import { Button } from "@/components/ui/button";
// import { authClient } from "@/lib/auth-client";
// import GoogleButton from "@/components/GoogleButton"; 

// export default function RegisterPage() {
//   const router = useRouter();
//   const [loading, setLoading] = useState(false);

//   async function handleSubmit(event) {
//     event.preventDefault();
//     const { name, email, image, password } = Object.fromEntries(new FormData(event.currentTarget));

//     if (password.length < 6 || !/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
//       return toast.error("Use at least 6 characters with uppercase and lowercase letters");
//     }

//     setLoading(true);
//     const { error } = await authClient.signUp.email({ name, email, image, password });
//     setLoading(false);

//     if (error) return toast.error(error.message || "Registration failed");
//     toast.success("Account created");
//     router.push("/");
//   }

//   return (
//     <section className="mx-auto max-w-md px-4 py-12">
//       <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-card p-6">
//         <h1 className="text-3xl font-bold">Create your account</h1>
//         <FormField label="Name" name="name" />
//         <FormField label="Email" name="email" type="email" />
//         <FormField label="Photo link" name="image" type="url" placeholder="https://..." />
//         <FormField label="Password" name="password" type="password" />
//         <Button type="submit" className="w-full" disabled={loading}>
//           {loading ? "Creating account..." : "Register"}
//         </Button>
//                 <GoogleButton />
//         <p className="text-center text-sm">
//           Already have an account? <Link href="/login" className="font-semibold underline">Login</Link>
//         </p>
//       </form>
//     </section>
//   );
// }