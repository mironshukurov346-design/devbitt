export default function CodeBlock({ code }) {
  if (!code) return null;
  return (
    <pre className="font-mono text-[13px] leading-relaxed bg-[#1E1B4B] rounded-xl p-4 overflow-x-auto text-gray-100 mb-5 whitespace-pre-wrap">
      {code}
    </pre>
  );
}
