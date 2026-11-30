import { redirect } from "next/navigation";

// UpTech now focuses on Ourlime; the old agency services page sends visitors to the Ourlime tour.
export default function ServicesPage() {
  redirect("/#ourlime");
}
