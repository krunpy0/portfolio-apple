import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="wrap missing">
      <h1>Страница не найдена</h1>
      <Link className="btn btn--primary" href="/"><ArrowLeft size={18} />На главную</Link>
    </div>
  );
}
