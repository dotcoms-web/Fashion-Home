export default function Footer() {
  return (
    <footer className="border-t border-hairline py-12 dark:border-hairline-dark">
      <div className="container-apple flex flex-col items-center gap-2 text-center text-[12px] text-content-secondary">
        <p>Fashion Home — furniture, considered.</p>
        <p>© {new Date().getFullYear()} Fashion Home. All rights reserved.</p>
      </div>
    </footer>
  );
}
