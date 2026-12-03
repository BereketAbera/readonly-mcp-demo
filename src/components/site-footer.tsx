export function SiteFooter() {
  return (
    <footer className="mt-16 border-t bg-card">
      <div className="mx-auto w-full max-w-6xl space-y-1 px-4 py-6 text-sm text-muted-foreground sm:px-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <p>Reference build by Bereket A. · fictional data</p>
          <p>Both upstream APIs are mocked. Nothing here touches a real business system.</p>
        </div>
        <p>Not affiliated with Connecteam, ROLLER or ClickUp. The Connecteam and ROLLER APIs are mocked from public documentation.</p>
      </div>
    </footer>
  );
}
