import Image from "next/image";
import type { Lawyer } from "@/types";

export default function Portrait({ lawyer }: { lawyer: Lawyer }) {
  return (
    <div className="portrait">
      {lawyer.avatar && <Image src={lawyer.avatar} alt={lawyer.name} fill sizes="180px" />}
    </div>
  );
}
