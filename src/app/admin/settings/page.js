import SettingsForm from "./SettingsForm";
import { getSettings } from "@/lib/settings";

export default async function SettingsPage() {
  const s = await getSettings();
  return (
    <>
      <h1>Settings</h1>
      <p className="muted">Changes update the website immediately. No code changes needed for a new cohort.</p>
      <SettingsForm s={s} />
    </>
  );
}
