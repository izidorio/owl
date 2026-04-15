import shortLogo from "@/assets/logo-owl.svg";

export function Header() {
  return (
    <div className="flex py-4 pl-3">
      <img
        src={shortLogo}
        alt="log"
        className="w-10 rounded-md bg-black p-1.5"
      />
    </div>
  );
}
