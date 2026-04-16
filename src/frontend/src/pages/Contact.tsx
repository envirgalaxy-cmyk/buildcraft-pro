import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Clock, Mail, MapPin, Phone } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  projectType: "",
  budget: "",
  message: "",
};

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "450 California Street, Suite 1200\nSan Francisco, CA 94104",
  },
  { icon: Phone, label: "Phone", value: "+1 (415) 555-0187" },
  { icon: Mail, label: "Email", value: "hello@buildcraftpro.com" },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri: 8am–6pm PST\nSat: 9am–2pm PST",
  },
];

const projectTypes = [
  "Residential (New Build)",
  "Residential (Renovation)",
  "Commercial",
  "Industrial",
  "Mixed-Use",
  "Consulting Only",
];
const budgetRanges = [
  "Under $250K",
  "$250K – $1M",
  "$1M – $5M",
  "$5M – $20M",
  "$20M+",
  "Not Yet Determined",
];

export default function Contact() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Please enter a valid email";
    if (!form.message.trim())
      newErrors.message = "Please tell us about your project";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <div data-ocid="contact.page">
      {/* Header */}
      <section className="bg-secondary/30 border-b border-border py-14 lg:py-20">
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-xs font-body text-muted-foreground uppercase tracking-widest mb-3">
              Get in Touch
            </div>
            <h1 className="font-display font-bold text-4xl lg:text-6xl text-foreground tracking-tight mb-4">
              Let's Build Together
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-xl leading-relaxed">
              Tell us about your project. We'll review your brief and be in
              touch within one business day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section
        className="bg-background py-16 lg:py-24"
        data-ocid="contact.form_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Contact Info Sidebar */}
            <div className="space-y-8">
              <div>
                <h2 className="font-display font-semibold text-xl text-foreground mb-5">
                  Contact Information
                </h2>
                <div className="space-y-5">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex gap-3">
                      <div className="w-8 h-8 rounded-md bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <item.icon size={15} className="text-accent" />
                      </div>
                      <div>
                        <div className="text-xs font-body text-muted-foreground mb-0.5">
                          {item.label}
                        </div>
                        <div className="font-body text-sm text-foreground whitespace-pre-line">
                          {item.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-muted/40 rounded-xl border border-border p-5">
                <div className="font-display font-semibold text-sm text-foreground mb-2">
                  Quick Response
                </div>
                <p className="font-body text-xs text-muted-foreground leading-relaxed">
                  We respond to all project inquiries within one business day.
                  For urgent matters, please call us directly.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-card border border-border rounded-xl p-10 text-center"
                    data-ocid="contact.success_state"
                  >
                    <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle size={28} className="text-accent" />
                    </div>
                    <h2 className="font-display font-bold text-2xl text-foreground mb-2">
                      Message Sent
                    </h2>
                    <p className="font-body text-muted-foreground mb-6 max-w-md mx-auto">
                      Thank you for reaching out, <strong>{form.name}</strong>.
                      We've received your project brief and our team will be in
                      touch within one business day.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSubmitted(false);
                        setForm(initialForm);
                      }}
                      className="font-display font-medium"
                      data-ocid="contact.send_another_button"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={handleSubmit}
                    className="bg-card border border-border rounded-xl p-7 lg:p-8 space-y-6"
                    noValidate
                    data-ocid="contact.form"
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <Label htmlFor="name" className="font-body text-sm">
                          Full Name <span className="text-accent">*</span>
                        </Label>
                        <Input
                          id="name"
                          placeholder="James Harrington"
                          value={form.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          className={`font-body ${errors.name ? "border-destructive" : ""}`}
                          data-ocid="contact.name_input"
                        />
                        {errors.name && (
                          <p
                            className="text-xs text-destructive font-body"
                            data-ocid="contact.name_field_error"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="email" className="font-body text-sm">
                          Email Address <span className="text-accent">*</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="james@example.com"
                          value={form.email}
                          onChange={(e) =>
                            handleChange("email", e.target.value)
                          }
                          className={`font-body ${errors.email ? "border-destructive" : ""}`}
                          data-ocid="contact.email_input"
                        />
                        {errors.email && (
                          <p
                            className="text-xs text-destructive font-body"
                            data-ocid="contact.email_field_error"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="phone" className="font-body text-sm">
                          Phone
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+1 (415) 555-0000"
                          value={form.phone}
                          onChange={(e) =>
                            handleChange("phone", e.target.value)
                          }
                          className="font-body"
                          data-ocid="contact.phone_input"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="company" className="font-body text-sm">
                          Company / Organization
                        </Label>
                        <Input
                          id="company"
                          placeholder="Acme Corp"
                          value={form.company}
                          onChange={(e) =>
                            handleChange("company", e.target.value)
                          }
                          className="font-body"
                          data-ocid="contact.company_input"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label
                          htmlFor="projectType"
                          className="font-body text-sm"
                        >
                          Project Type
                        </Label>
                        <select
                          id="projectType"
                          value={form.projectType}
                          onChange={(e) =>
                            handleChange("projectType", e.target.value)
                          }
                          className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm font-body text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                          data-ocid="contact.project_type_select"
                        >
                          <option value="">Select type...</option>
                          {projectTypes.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="budget" className="font-body text-sm">
                          Budget Range
                        </Label>
                        <select
                          id="budget"
                          value={form.budget}
                          onChange={(e) =>
                            handleChange("budget", e.target.value)
                          }
                          className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm font-body text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                          data-ocid="contact.budget_select"
                        >
                          <option value="">Select range...</option>
                          {budgetRanges.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="message" className="font-body text-sm">
                        Project Brief <span className="text-accent">*</span>
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your project — location, scope, timeline, any specific requirements..."
                        rows={5}
                        value={form.message}
                        onChange={(e) =>
                          handleChange("message", e.target.value)
                        }
                        className={`font-body resize-none ${errors.message ? "border-destructive" : ""}`}
                        data-ocid="contact.message_textarea"
                      />
                      {errors.message && (
                        <p
                          className="text-xs text-destructive font-body"
                          data-ocid="contact.message_field_error"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-display font-medium"
                      data-ocid="contact.submit_button"
                    >
                      Send Project Brief
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
