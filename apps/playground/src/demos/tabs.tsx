import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TabsDemo() {
  return <Tabs defaultValue="account" className="max-w-lg"><TabsList><TabsTrigger value="account">Account</TabsTrigger><TabsTrigger value="password">Password</TabsTrigger><TabsTrigger value="billing" disabled>Billing</TabsTrigger></TabsList><TabsContent value="account" className="rounded-md border p-4 text-sm">Manage your profile and preferences.</TabsContent><TabsContent value="password" className="rounded-md border p-4 text-sm">Update your password regularly.</TabsContent></Tabs>;
}
