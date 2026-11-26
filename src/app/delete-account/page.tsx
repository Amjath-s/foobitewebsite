import type { Metadata } from "next";
import { PageShell, PolicySection, SectionHeader } from "@/components/ui";
import { business, supportMailto } from "@/lib/business";

export const metadata: Metadata = {
  title: "Delete your FooBite account",
  description:
    "How to request deletion of your FooBite account and associated data.",
  openGraph: {
    title: "Delete your FooBite account · FooBite",
    description:
      "How to request deletion of your FooBite account and associated data.",
  },
};

const deleteAccountMailto = supportMailto({
  subject: "Delete my account",
  body: "Please delete my FooBite account.\n\nRegistered phone number (if not sending from your registered email):\n",
});

const deleteDataMailto = supportMailto({
  subject: "Delete my data",
  body: "Please delete the following data from my FooBite account:\n\nRegistered phone number (if not sending from your registered email):\n",
});

const linkClass = "text-primary underline-offset-2 hover:underline";

export default function DeleteAccountPage() {
  return (
    <PageShell>
      <SectionHeader
        eyebrow="Account"
        title="Delete your FooBite account"
        description="You can ask us to delete your FooBite account and the data linked to it at any time. This page explains how, and what happens to your data."
      />

      <div className="mt-6 max-w-3xl">
        <PolicySection id="how" title="1. How to request deletion">
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              If you have an active meal plan, cancel it in the FooBite app
              first.
            </li>
            <li>
              Email{" "}
              <a href={deleteAccountMailto} className={linkClass}>
                {business.supportEmail}
              </a>{" "}
              with the subject <strong>&quot;Delete my account&quot;</strong>.
            </li>
            <li>
              Send it from your registered email address, or include your
              registered phone number in the message so we can find your
              account.
            </li>
          </ol>
        </PolicySection>

        <PolicySection id="deleted" title="2. What we delete">
          <ul className="list-disc space-y-1 pl-5">
            <li>Your account and profile</li>
            <li>Calorie and health details</li>
            <li>Saved delivery addresses</li>
            <li>Meal plan history</li>
          </ul>
        </PolicySection>

        <PolicySection id="kept" title="3. What we keep">
          <p>
            Payment and invoice records, as required by tax and accounting law.
          </p>
        </PolicySection>

        <PolicySection id="timing" title="4. Timing">
          <p>
            We confirm your request by email and complete the deletion within
            30 days.
          </p>
        </PolicySection>

        <PolicySection id="specific-data" title="5. Deleting only some data">
          <p>
            You can also ask us to delete only specific data, for example your
            saved addresses or calorie details, without deleting your account.
            Email{" "}
            <a href={deleteDataMailto} className={linkClass}>
              {business.supportEmail}
            </a>{" "}
            the same way and tell us which data to delete.
          </p>
        </PolicySection>
      </div>
    </PageShell>
  );
}
