import type { Metadata } from "next";
import { PolicyPage } from "@/components/content/PolicyPage";
import { getPolicy } from "@/content/policies";

const policy = getPolicy("terms-and-conditions");
export const metadata: Metadata = { title: policy.title, description: policy.intro, alternates: { canonical: "/terms-and-conditions" } };

export default function Page() { return <PolicyPage policy={policy} />; }
