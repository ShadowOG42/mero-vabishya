
"use client";

import { useState } from "react";
import { ArrowRight, CalendarDays, MapPin, User, Clock } from "lucide-react";

export default function BirthDetailsForm() {
  const [form, setForm] = useState({
    fullName: "",
    dateOfBirth: "",
    timeOfBirth: "",
    birthPlace: "",
    country: "Nepal",
  });

  const [message, setMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (
      !form.fullName ||
      !form.dateOfBirth ||
      !form.timeOfBirth ||
      !form.birthPlace ||
      !form.country
    ) {
      setMessage("Please complete all required fields.");
      return;
    }

    setMessage(
      "Your birth details have been captured. Chart calculation will be connected to our astrology engine next."
    );

    console.log("Birth details:", form);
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
            placeholder="e.g. Kathmandu, Pokhara, Sindhupalchok"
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
            role="status"
            className="rounded-xl border border-[#D9C49E] bg-[#F1E9DB] p-4 text-sm leading-6 text-[#4B192B]"
          >
            {message}
          </div>
        )}

        <button
          type="submit"
          className="mt-2 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#4B192B] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#4B192B]/10 transition hover:-translate-y-0.5 hover:bg-[#64263B]"
        >
          Generate My Birth Chart
          <ArrowRight size={17} />
        </button>

        <p className="text-center text-xs leading-6 text-[#928477]">
          Your details will be used to calculate your Vedic birth chart.
        </p>
      </div>
    </form>
  );
}
