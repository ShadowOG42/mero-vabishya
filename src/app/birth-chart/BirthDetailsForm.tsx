
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  User,
  Clock,
} from "lucide-react";

export default function BirthDetailsForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    fullName: "",
    dateOfBirth: "",
    timeOfBirth: "",
    birthPlace: "",
    country: "Nepal",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"}/api/birth-chart`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            full_name: form.fullName,
            date_of_birth: form.dateOfBirth,
            time_of_birth: `${form.timeOfBirth}:00`,
            birth_place: form.birthPlace,
            country: form.country,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Could not calculate your birth chart.");
      }

      sessionStorage.setItem(
        "meroVabishyaBirthChart",
        JSON.stringify(data)
      );

      router.push("/kundali");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#E5D9C6] bg-[#FCF9F3] px-4 py-3.5 text-sm text-[#25202A] outline-none transition placeholder:text-[#B0A497] focus:border-[#B18A4C] focus:ring-2 focus:ring-[#B18A4C]/10";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#E8DDCA] bg-[#FCF9F3] p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-6">
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-[#4B192B]">
            <User size={16} className="text-[#A17B43]" />
            Full Name
          </label>
          <input
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-[#4B192B]">
            <CalendarDays size={16} className="text-[#A17B43]" />
            Date of Birth
          </label>
          <input
            type="date"
            name="dateOfBirth"
            value={form.dateOfBirth}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-[#4B192B]">
            <Clock size={16} className="text-[#A17B43]" />
            Time of Birth
          </label>
          <input
            type="time"
            name="timeOfBirth"
            value={form.timeOfBirth}
            onChange={handleChange}
            className={inputClass}
            required
          />
          <p className="mt-2 text-xs text-[#928477]">
            Use the local time recorded at your birthplace.
          </p>
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-[#4B192B]">
            <MapPin size={16} className="text-[#A17B43]" />
            City / Place of Birth
          </label>
          <input
            name="birthPlace"
            value={form.birthPlace}
            onChange={handleChange}
            placeholder="e.g. Kathmandu, Pokhara"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-[#4B192B]">
            Country
          </label>
          <select
            name="country"
            value={form.country}
            onChange={handleChange}
            className={inputClass}
            required
          >
            <option value="Nepal">Nepal</option>
            <option value="India">India</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Australia">Australia</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {message && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            {message}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#4B192B] px-6 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-[#64263B] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Calculating your chart..." : "Generate My Birth Chart"}
          {!loading && <ArrowRight size={17} />}
        </button>

        <p className="text-center text-xs leading-6 text-[#928477]">
          Your details will be used to calculate your Vedic birth chart.
        </p>
      </div>
    </form>
  );
}
