import type { Metadata } from "next";
import { PolicyPage } from "@/components/content/PolicyPage";
import { getPolicy } from "@/content/policies";

const policy = getPolicy("privacy-policy");
export const metadata: Metadata = { title: policy.title, description: policy.intro, alternates: { canonical: "/privacy-policy" } };

export default function Page() { return <PolicyPage policy={policy} />; }
