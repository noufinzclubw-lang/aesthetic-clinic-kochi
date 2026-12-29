import Link from "next/link";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return <div className="wrap flex min-h-[80vh] flex-col justify-center pt-28"><h1>This page has moved, or never existed</h1><p className="lede mt-6 text-stone">The address may have a typing error. These will get you back on track.</p><p className="mt-8 flex flex-wrap gap-x-8 gap-y-3"><Link href="/" className="btn btn-main">Go to the home page</Link><Link href="/treatments" className="link">See treatments</Link><Link href="/contact" className="link">Contact us</Link></p></div>;
}
