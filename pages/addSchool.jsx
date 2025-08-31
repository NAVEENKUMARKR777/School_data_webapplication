import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/router";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit = async (data) => {
    setLoading(true);
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => formData.append(key, value));
    try {
      const res = await fetch("/api/schools", { method: "POST", body: formData });
      if (res.ok) {
        router.push("/showSchools");
      } else alert("Error adding school");
    } catch {
      alert("Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4">Add School</h1>
      <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <input className="border p-2" placeholder="School Name" {...register("name", { required: "Name is required" })} />
        {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}

        <textarea className="border p-2" placeholder="Address" {...register("address", { required: "Address is required" })} />
        {errors.address && <span className="text-red-500 text-sm">{errors.address.message}</span>}

        <input className="border p-2" placeholder="City" {...register("city", { required: "City is required" })} />
        {errors.city && <span className="text-red-500 text-sm">{errors.city.message}</span>}

        <input className="border p-2" placeholder="State" {...register("state")} />
        <input type="tel" className="border p-2" placeholder="Contact" {...register("contact")} />

        <input type="email" className="border p-2" placeholder="Email" {...register("email_id", { pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" } })} />
        {errors.email_id && <span className="text-red-500 text-sm">{errors.email_id.message}</span>}

        <input type="file" accept="image/*" className="border p-2" {...register("image", { required: "Image is required" })} />
        {errors.image && <span className="text-red-500 text-sm">{errors.image.message}</span>}

        <button type="submit" className="bg-primary text-white p-2 rounded disabled:opacity-50" disabled={loading}>{loading ? "Submitting..." : "Submit"}</button>
      </form>
    </div>
  );
}
