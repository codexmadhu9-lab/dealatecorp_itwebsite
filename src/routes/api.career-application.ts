import { createFileRoute } from "@tanstack/react-router";

const RECIPIENT = "hr@dealatecorp.in";

type Application = {
  applicationType?: "career" | "internship";
  position?: string;
  course?: string;
  name: string;
  email: string;
  phone: string;
  qualification?: string;
  college?: string;
  experience?: string;
  year?: string;
  message?: string;
  resumeLink?: string;
};

function isApplication(value: unknown): value is Application {
  if (!value || typeof value !== "object") return false;
  const data = value as Record<string, unknown>;
  const required = data.applicationType === "internship"
    ? ["course", "name", "email", "phone", "college", "year"]
    : ["position", "name", "email", "phone", "qualification", "experience", "resumeLink"];
  return required.every((key) => typeof data[key] === "string" && (data[key] as string).trim().length > 0);
}

export const Route = createFileRoute("/api/career-application")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let data: unknown;
        try {
          data = await request.json();
        } catch {
          return Response.json({ error: "Invalid request body" }, { status: 400 });
        }

        if (!isApplication(data) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
          return Response.json({ error: "Please provide all required application details" }, { status: 400 });
        }

        const apiKey = process.env.RESEND_API_KEY;
        const from = process.env.RESEND_FROM_EMAIL;
        if (!apiKey || !from) {
          console.error("Career application email is not configured: RESEND_API_KEY and RESEND_FROM_EMAIL are required");
          return Response.json({ error: "Email service is not configured" }, { status: 503 });
        }

        const isInternship = data.applicationType === "internship";
        const emailBody = [
          isInternship ? "New Internship Application" : "New Job Application",
          `${isInternship ? "Course" : "Position"}: ${isInternship ? data.course : data.position}`,
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone}`,
          `${isInternship ? "College or university" : "Qualification"}: ${isInternship ? data.college : data.qualification}`,
          `${isInternship ? "Year" : "Experience"}: ${isInternship ? data.year : data.experience}`,
          `Message: ${data.message?.trim() || "-"}`,
          ...(data.resumeLink ? [`Resume link: ${data.resumeLink}`] : []),
        ].join("\n");

        try {
          const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from,
              to: [RECIPIENT],
              reply_to: data.email,
              subject: `${isInternship ? "Internship application" : "Job application"}: ${isInternship ? data.course : data.position} — ${data.name}`,
              text: emailBody,
            }),
          });

          if (!response.ok) {
            console.error("Career application email provider returned an error", response.status, await response.text());
            return Response.json({ error: "Could not send application email" }, { status: 502 });
          }

          return Response.json({ success: true });
        } catch (error) {
          console.error("Career application email request failed", error);
          return Response.json({ error: "Could not send application email" }, { status: 502 });
        }
      },
    },
  },
});
