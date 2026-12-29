import { Intro, Action } from "@/components/ui/Elements";
export default function NotFound() {
  return (
    <div className="wrap pb-24">
      <Intro
        label="404"
        title="Page not found"
        description="This address may have changed. You can browse my projects or return home."
      />
      <div className="actions">
        <Action href="/">Back home</Action>
        <Action href="/work" secondary>
          Explore work
        </Action>
      </div>
    </div>
  );
}
