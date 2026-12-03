import { SUBJECT_BY_ID, type Subject } from "@/lib/data";
import { Ico } from "./ui";

export function SubjectBadge({ subject }: { subject: Subject }) {
  return <Ico icon={SUBJECT_BY_ID[subject].icon} />;
}
