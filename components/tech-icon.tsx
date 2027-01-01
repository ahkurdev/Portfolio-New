import {
  Code2,
  Droplet,
  Coffee,
  Network,
  Globe,
  FileCode,
  LockKeyhole,
  Package,
  Braces,
} from "lucide-react";
import {
  siJavascript,
  siTypescript,
  siRust,
  siKotlin,
  siPython,
  siC,
  siCplusplus,
  siLua,
  siDart,
  siReact,
  siNextdotjs,
  siHtml5,
  siCss,
  siTailwindcss,
  siBootstrap,
  siVite,
  siPhp,
  siNodedotjs,
  siFlutter,
  siMysql,
  siMariadb,
  siMongodb,
  siPostgresql,
  siSupabase,
  siFirebase,
  siPandas,
  siGit,
  siGithub,
  siGitlab,
  siPostman,
  siLinux,
  siDocker,
  type SimpleIcon,
} from "simple-icons";
const brands: Record<string, SimpleIcon> = {
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  Rust: siRust,
  Kotlin: siKotlin,
  Python: siPython,
  C: siC,
  "C++": siCplusplus,
  Lua: siLua,
  Dart: siDart,
  React: siReact,
  "Next.js": siNextdotjs,
  HTML5: siHtml5,
  CSS3: siCss,
  "Tailwind CSS": siTailwindcss,
  Bootstrap: siBootstrap,
  Vite: siVite,
  PHP: siPhp,
  "Node.js": siNodedotjs,
  Flutter: siFlutter,
  MySQL: siMysql,
  MariaDB: siMariadb,
  MongoDB: siMongodb,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  Firebase: siFirebase,
  Pandas: siPandas,
  Git: siGit,
  GitHub: siGithub,
  GitLab: siGitlab,
  Postman: siPostman,
  Linux: siLinux,
  Docker: siDocker,
};
const utilityIcons = {
  Blood: Droplet,
  Java: Coffee,
  "REST API": Network,
  Scapy: Network,
  Requests: Globe,
  BeautifulSoup: FileCode,
  Paramiko: LockKeyhole,
  PyInstaller: Package,
  "VS Code": Braces,
};
export default function TechIcon({
  name,
  monochrome = false,
}: {
  name: string;
  monochrome?: boolean;
}) {
  const icon = brands[name];
  if (icon)
    return (
      <svg
        aria-hidden="true"
        width="23"
        height="23"
        viewBox="0 0 24 24"
        style={
          monochrome
            ? undefined
            : {
                fill:
                  icon.hex === "000000" ||
                  ["GitHub", "Pandas", "Lua"].includes(name)
                    ? "#d7d7df"
                    : `#${icon.hex}`,
                filter: "saturate(.8)",
              }
        }
      >
        <path d={icon.path} />
      </svg>
    );
  const Icon = utilityIcons[name as keyof typeof utilityIcons] || Code2;
  const color = monochrome
    ? "currentColor"
    : name === "Blood"
      ? "#ff6b72"
      : name === "VS Code"
        ? "#46a8dd"
        : "#b7b3d9";
  return (
    <Icon
      aria-hidden="true"
      size={23}
      strokeWidth={1.6}
      color={color}
      fill={name === "Blood" ? color : "none"}
    />
  );
}
