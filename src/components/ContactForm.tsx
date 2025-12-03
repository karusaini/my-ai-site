/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });

  const validate = () => {
    const newErrors: any = { name: "", email: "", message: "" };
    let isValid = true;

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email address";
      isValid = false;
    }
    if (!form.message.trim()) {
      newErrors.message = "Message is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSuccess(true);
    setForm({ name: "", email: "", message: "" });
    setErrors({ name: "", email: "", message: "" });

    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 animate-fade-slide">
        <h2 className="text-4xl font-bold text-center mb-10 text-gray-900 animate-fade-slide delay-100">
          Contact Us
        </h2>

        {success && (
          <div className="mb-4 p-3 bg-green-200 text-green-800 rounded animate-fade-in text-center">
            Message sent successfully!
          </div>
        )}

        <form
          className="space-y-6 bg-white p-8 rounded-2xl border border-gray-200"
          onSubmit={handleSubmit}
        >
          <div className="animate-fade-slide delay-200">
            <Input
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={`p-4 text-lg rounded-xl ${
                errors.name ? "border-red-500" : ""
              }`}
            />
            {errors.name && (
              <p className="text-red-500 mt-1 text-sm">{errors.name}</p>
            )}
          </div>

          <div className="animate-fade-slide delay-300">
            <Input
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`p-4 text-lg rounded-xl ${
                errors.email ? "border-red-500" : ""
              }`}
            />
            {errors.email && (
              <p className="text-red-500 mt-1 text-sm">{errors.email}</p>
            )}
          </div>

          <div className="animate-fade-slide delay-400">
            <Textarea
              placeholder="Your Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={`p-4 text-lg rounded-xl ${
                errors.message ? "border-red-500" : ""
              }`}
            />
            {errors.message && (
              <p className="text-red-500 mt-1 text-sm">{errors.message}</p>
            )}
          </div>

          <div className="animate-fade-slide delay-500">
            <Button
              type="submit"
              className="w-full py-5 text-lg bg-[#1E3A8A] hover:bg-[#1B2E70] text-white font-semibold rounded-xl transition-all duration-300 active:scale-95 cursor-pointer"
            >
              Send Message
            </Button>
          </div>
        </form>
      </div>

      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-slide {
          animation: fadeSlide 0.8s ease-out forwards;
        }
        .animate-fade-slide.delay-100 { animation-delay: 0.1s; }
        .animate-fade-slide.delay-200 { animation-delay: 0.2s; }
        .animate-fade-slide.delay-300 { animation-delay: 0.3s; }
        .animate-fade-slide.delay-400 { animation-delay: 0.4s; }
        .animate-fade-slide.delay-500 { animation-delay: 0.5s; }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
