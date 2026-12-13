import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function FormField({ label, name, ...props }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} required {...props} />
    </div>
  );
}