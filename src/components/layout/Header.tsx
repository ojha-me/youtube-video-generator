import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Link href="/">
          <h1 className="font-bold text-xl">VidGen</h1>
        </Link>
        {/* We can add navigation links or a user button here later */}
      </div>
    </header>
  );
}