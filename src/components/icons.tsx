import React from "react";

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

export function GithubIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedinIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function LeetCodeIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-9.77 9.77a1.375 1.375 0 0 0 0 1.942l9.77 9.77a1.375 1.375 0 0 0 1.942 0l9.77-9.77a1.375 1.375 0 0 0 0-1.942l-9.77-9.77A1.374 1.374 0 0 0 13.483 0zm0 1.375c.23 0 .46.088.636.264l9.134 9.134a.9.9 0 0 1 0 1.272l-9.134 9.134a.9.9 0 0 1-1.272 0l-9.134-9.134a.9.9 0 0 1 0-1.272l9.134-9.134c.176-.176.406-.264.636-.264z" />
    </svg>
  );
}

export function CodeforcesIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M4.5 7.5a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-3 0V9a1.5 1.5 0 0 1 1.5-1.5zM12 3a1.5 1.5 0 0 1 1.5 1.5v13.5a1.5 1.5 0 0 1-3 0V4.5A1.5 1.5 0 0 1 12 3zm7.5 7.5a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-3 0v-6a1.5 1.5 0 0 1 1.5-1.5z" />
    </svg>
  );
}

export function CodeChefIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z" />
      <line x1="6" y1="17" x2="18" y2="17" />
    </svg>
  );
}

// Minimalist Monochrome Tech Icons for Hero
export function ReactTechIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} aria-label="React">
      <circle cx="0" cy="0" r="2.05" fill="currentColor" stroke="none" />
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </svg>
  );
}

export function NextjsTechIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 180 180" fill="none" className={className} aria-label="Next.js">
      <circle cx="90" cy="90" r="85" stroke="currentColor" strokeWidth="10" />
      <path d="M149.508 157.438L69.147 54H54V126H66V69.712L137.321 160.836C141.528 159.845 145.597 158.461 149.508 157.438Z" fill="currentColor" />
      <rect x="114" y="54" width="12" height="72" fill="currentColor" />
    </svg>
  );
}

export function TypescriptTechIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-label="TypeScript">
      <rect x="2" y="2" width="20" height="20" rx="3" />
      <path d="M8 8h5M10.5 8v8" strokeLinecap="round" />
      <path d="M14.5 14.5c.5.5 1.2.7 1.8.7.8 0 1.5-.4 1.5-1 0-1.4-2.8-.7-2.8-2.6 0-.8.7-1.6 1.8-1.6.7 0 1.3.3 1.7.7" strokeLinecap="round" />
    </svg>
  );
}

export function JavaTechIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-label="Java">
      <path d="M4 19c4 1.5 12 1.5 16 0M6 21c3 1 9 1 12 0" strokeLinecap="round" />
      <path d="M9 13c1-2 4-2 6-4-1 2-4 2-6 4zM10 9c1-2 3-2 5-4-1 2-3 2-5 4z" />
      <path d="M5 16c5 1 10 1 14-1 .8-.4.5-1.5-.5-1.5H5.5c-1 0-1.3 1.1-.5 1.5z" />
    </svg>
  );
}

export function PythonTechIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-label="Python">
      <path d="M12 2C8 2 8 3.5 8 3.5v3h4v1H6s-4 .4-4 4.5 3.5 4.5 3.5 4.5H7v-2.5s-.2-2.5 2.5-2.5h5s2.5 0 2.5-2.5V3.5S17 2 12 2zM10 4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" />
      <path d="M12 22c4 0 4-1.5 4-1.5v-3h-4v-1h6s4-.4 4-4.5-3.5-4.5-3.5-4.5H17v2.5s.2 2.5-2.5 2.5h-5s-2.5 0-2.5 2.5v4.5s0 1.5 5 1.5zm2-2a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" />
    </svg>
  );
}

export function PostgresqlTechIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-label="PostgreSQL">
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
      <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
    </svg>
  );
}

export function RedisTechIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-label="Redis">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

export function DockerTechIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-label="Docker">
      <path d="M2 13h19c.7 0 1.3-.5 1.4-1.2C22.8 8.4 20 5 16 5c-.7 0-1.4.1-2 .4V5a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v1H6a1 1 0 0 0-1 1v2H3a1 1 0 0 0-1 1v3z" />
      <rect x="5" y="7" width="2" height="2" />
      <rect x="8" y="7" width="2" height="2" />
      <rect x="11" y="7" width="2" height="2" />
      <rect x="8" y="4" width="2" height="2" />
      <path d="M2 13a9 9 0 0 0 17.5 4" strokeLinecap="round" />
    </svg>
  );
}
