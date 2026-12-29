"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap section">
      <h1>Page unavailable.</h1>
      <p className="lede">There was a problem loading this page.</p>
      <div className="actions mt-8">
        <button className="action primary" onClick={reset}>
          Try again
        </button>
        <Link className="text-link" href="/">
          Back home
        </Link>
      </div>
    </div>
  );
}
