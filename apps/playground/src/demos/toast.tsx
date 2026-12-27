import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import { createToastManager, ToastProvider, Toaster } from "@/components/ui/toast";

export default function ToastDemo() {
  const manager = useMemo(() => createToastManager(), []);
  return <ToastProvider toastManager={manager}><Button onClick={() => manager.add({ title: "Changes saved", description: "Your project has been updated." })}>Show notification</Button><Toaster /></ToastProvider>;
}
