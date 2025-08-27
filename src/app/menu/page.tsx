'use client'
import { useState } from "react";
import Dashboard from "../dashboard/page";

export interface User {
  isValid: boolean;
  name: string;
}

interface DemoProps {}

export default function Demo({}: DemoProps) {
  const [user] = useState<User>({
    isValid: true,
    name: "You",
  });
  return (
    <div>
      <Dashboard user={user} />
    </div>
  );
}
