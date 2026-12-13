import { CustomerDetail } from "@/components/admin/CustomersView";
export default async function Page({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <CustomerDetail id={id} />; }
