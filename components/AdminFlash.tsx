export default function AdminFlash({ msg, err }: { msg?: string; err?: string }) {
  if (!msg && !err) return null;
  return (
    <p
      role={err ? "alert" : "status"}
      className={`mb-4 rounded-lg px-4 py-2 text-sm font-medium ${err ? "bg-red-50 text-red-800" : "bg-green-50 text-green-800"}`}
    >
      {err ?? msg}
    </p>
  );
}
