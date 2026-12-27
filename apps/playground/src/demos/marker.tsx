import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";

export default function MarkerDemo() {
  return <div className="grid max-w-lg gap-3"><Marker><MarkerIcon>●</MarkerIcon><MarkerContent>All systems operational</MarkerContent></Marker><Marker variant="border"><MarkerIcon>✓</MarkerIcon><MarkerContent>Deployment completed</MarkerContent></Marker><Marker variant="separator">Today</Marker></div>;
}
