import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-16 px-4 flex justify-center items-center bg-white min-h-screen">
      <div className="max-w-5xl w-full bg-white rounded-3xl p-6 md:p-8 shadow-2xl border border-gray-100 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 h-[350px] lg:h-[540px] w-full rounded-2xl overflow-hidden shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80"
            alt="Workspace"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between py-2">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Contact Us</h2>
            <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
              You can contact us by filling out this simple form.
              <br />
              Have a nice day, we are always in touch
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-gray-500 mb-1">First Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="light-input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-500 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="light-input"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-gray-500 mb-1">Project Details</label>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Tell us about your project, timeline, or budget..."
                  value={formData.message}
                  onChange={handleChange}
                  className="light-input"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-6 rounded-xl bg-gray-900 text-white font-bold text-xs hover:bg-orange-500 transition-colors"
              >
                Send Message ✨
              </button>

              {submitted && (
                <p className="text-xs font-bold text-emerald-600">
                  Thanks {formData.name || "there"}! Your message has been noted.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}