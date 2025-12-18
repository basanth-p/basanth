import React from "react";

interface ProjectCardProps {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  demonstrates: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  subtitle,
  description,
  highlights,
  demonstrates,
}) => {
  return (
    <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:shadow-lg transition-shadow dark:hover:shadow-lg dark:hover:shadow-zinc-700/20">
      <h3 className="text-xl font-semibold text-black dark:text-white mb-1">
        {title}
      </h3>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4 italic">
        {subtitle}
      </p>

      <p className="text-zinc-700 dark:text-zinc-300 mb-4">{description}</p>

      <div className="mb-4">
        <h4 className="font-semibold text-black dark:text-white mb-2">
          Key Highlights
        </h4>
        <ul className="space-y-2">
          {highlights.map((highlight, idx) => (
            <li
              key={idx}
              className="text-sm text-zinc-600 dark:text-zinc-400 flex items-start"
            >
              <span className="mr-3 text-zinc-400">•</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-black dark:text-white mb-2">
          What this demonstrates
        </h4>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {demonstrates}
        </p>
      </div>
    </div>
  );
};
