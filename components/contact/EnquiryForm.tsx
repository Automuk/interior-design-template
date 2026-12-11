"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { servicesList, siteConfig } from "@/content/site";
import { TextField } from "@/components/ui/TextField";
import { TextareaField } from "@/components/ui/TextareaField";
import { SelectField } from "@/components/ui/SelectField";
import { CheckboxField } from "@/components/ui/CheckboxField";
import { ActionButton } from "@/components/ui/ActionButton";

interface EnquiryFormValues {
  name: string;
  email: string;
  phone: string;
  location: string;
  propertyType: string;
  area: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof EnquiryFormValues, string>>;

const initialValues: EnquiryFormValues = {
  name: "",
  email: "",
  phone: "",
  location: "",
  propertyType: "",
  area: "",
  service: "",
  budget: "",
  timeline: "",
  description: "",
  consent: false,
};

const propertyTypeOptions = [
  { value: "Private Residence / Villa", label: "Private Residence / Villa" },
  { value: "Apartment / Penthouse", label: "Apartment / Penthouse" },
  { value: "Heritage Townhouse", label: "Heritage Townhouse" },
  {
    value: "Coastal or Country Retreat",
    label: "Coastal or Country Retreat",
  },
  { value: "Other", label: "Other" },
];

const serviceOptions = servicesList.map((service) => ({
  value: service.title,
  label: service.title,
}));

const budgetOptions = [
  {
    value: "Advisory / Consultation Scope",
    label: "Advisory / Consultation Scope",
  },
  {
    value: "Single-Level / Partial Renovation",
    label: "Single-Level / Partial Renovation",
  },
  {
    value: "Full Residence Transformation",
    label: "Full Residence Transformation",
  },
  {
    value: "New-Build Architectural Commission",
    label: "New-Build Architectural Commission",
  },
];

const timelineOptions = [
  { value: "Within 3 months", label: "Within 3 months" },
  { value: "3–6 months", label: "3–6 months" },
  { value: "6–12 months", label: "6–12 months" },
  {
    value: "Exploratory / Planning ahead",
    label: "Exploratory / Planning ahead",
  },
];

function validateForm(values: EnquiryFormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.location.trim()) {
    errors.location = "Please share the city or region of your project.";
  }

  if (!values.service) {
    errors.service = "Please select the primary service required.";
  }

  if (!values.description.trim() || values.description.trim().length < 20) {
    errors.description =
      "Please share a brief overview of your project (at least 20 characters).";
  }

  if (!values.consent) {
    errors.consent =
      "Please confirm you understand how your enquiry details will be used.";
  }

  return errors;
}

export function EnquiryForm() {
  const [values, setValues] = useState<EnquiryFormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "submitted" | "unconfigured" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const handleChange = (
    field: keyof EnquiryFormValues,
    value: string | boolean
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(`field-${firstErrorKey}`);
      el?.focus();
      return;
    }

    setErrors({});
    setServerError(null);

    if (!siteConfig.enquiryEndpoint) {
      setStatus("unconfigured");
      return;
    }

    try {
      setStatus("submitting");
      const response = await fetch(siteConfig.enquiryEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("Unable to submit enquiry right now.");
      }

      setStatus("submitted");
      setValues(initialValues);
    } catch {
      setStatus("error");
      setServerError(
        "The enquiry service could not be reached. Please try again later."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8 sm:space-y-10">
      <div className="grid grid-cols-1 gap-6 sm:gap-8 sm:grid-cols-2">
        <TextField
          id="field-name"
          name="name"
          type="text"
          autoComplete="name"
          label="Name"
          required
          value={values.name}
          onChange={(e) => handleChange("name", e.target.value)}
          error={errors.name}
          placeholder="Your full name"
        />

        <TextField
          id="field-email"
          name="email"
          type="email"
          autoComplete="email"
          label="Email"
          required
          value={values.email}
          onChange={(e) => handleChange("email", e.target.value)}
          error={errors.email}
          placeholder="name@domain.com"
        />

        <TextField
          id="field-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          label="Phone (Optional)"
          value={values.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          placeholder="Country code & number"
        />

        <TextField
          id="field-location"
          name="location"
          type="text"
          label="Project Location"
          required
          value={values.location}
          onChange={(e) => handleChange("location", e.target.value)}
          error={errors.location}
          placeholder="City / Region"
        />

        <SelectField
          id="field-propertyType"
          name="propertyType"
          label="Property Type"
          placeholder="Select property type"
          options={propertyTypeOptions}
          value={values.propertyType}
          onChange={(val) => handleChange("propertyType", val)}
        />

        <TextField
          id="field-area"
          name="area"
          type="text"
          label="Approximate Area"
          value={values.area}
          onChange={(e) => handleChange("area", e.target.value)}
          placeholder="e.g. 320 sq m / 3,400 sq ft"
        />

        <SelectField
          id="field-service"
          name="service"
          label="Service Required"
          placeholder="Select a service"
          options={serviceOptions}
          value={values.service}
          onChange={(val) => handleChange("service", val)}
          required
          error={errors.service}
        />

        <SelectField
          id="field-budget"
          name="budget"
          label="Approximate Budget"
          placeholder="Prefer to discuss / Undecided"
          options={budgetOptions}
          value={values.budget}
          onChange={(val) => handleChange("budget", val)}
        />
      </div>

      <SelectField
        id="field-timeline"
        name="timeline"
        label="Expected Timeline"
        placeholder="Select expected timeline"
        options={timelineOptions}
        value={values.timeline}
        onChange={(val) => handleChange("timeline", val)}
      />

      <TextareaField
        id="field-description"
        name="description"
        rows={5}
        label="Project Description"
        required
        value={values.description}
        onChange={(e) => handleChange("description", e.target.value)}
        error={errors.description}
        placeholder="Tell us about the architecture, current stage of the build or acquisition, and how you envision living in the space."
      />

      <CheckboxField
        id="field-consent"
        name="consent"
        checked={values.consent}
        onChange={(checked) => handleChange("consent", checked)}
        error={errors.consent}
        label="I consent to my submitted project details being reviewed solely for responding to this architectural enquiry, once a studio submission endpoint is connected."
      />

      <div className="pt-2">
        <ActionButton
          type="submit"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          <span>
            {status === "submitting" ? "Sending enquiry" : "Submit Enquiry"}
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
        </ActionButton>
      </div>

      {status === "submitted" && (
        <div
          role="status"
          className="border border-limestone bg-surface/60 p-6 text-sm leading-relaxed text-foreground"
        >
          Thank you. Your project enquiry has been received by the studio.
        </div>
      )}

      {status === "unconfigured" && (
        <div
          role="status"
          className="border border-limestone bg-surface/70 p-6 space-y-2 text-sm leading-relaxed text-foreground"
        >
          <p className="meta-label text-walnut">
            Form Validation Passed · Backend Not Connected
          </p>
          <p className="text-walnut">
            Your details passed validation, however no live form provider or
            backend endpoint is currently configured for this placeholder studio
            site—so nothing was transmitted. To activate live submissions, set{" "}
            <code className="font-mono text-xs text-foreground">
              siteConfig.enquiryEndpoint
            </code>{" "}
            in{" "}
            <code className="font-mono text-xs text-foreground">
              content/site.ts
            </code>{" "}
            to a Next.js API route or form service URL.
          </p>
        </div>
      )}

      {status === "error" && serverError && (
        <div
          role="alert"
          className="border border-walnut bg-surface/60 p-6 text-sm text-foreground"
        >
          {serverError}
        </div>
      )}
    </form>
  );
}
