import React from "react";

const urlRegex = /(https?:\/\/[^\s]+)/g;

export const renderTextWithLinks = (text) => {
  if (!text) return null;

  return text.split("\n").map((line, lineIndex) => {
    const parts = line.split(urlRegex);

    return (
      <React.Fragment key={lineIndex}>
        {parts.map((part, partIndex) => {
          if (urlRegex.test(part)) {
            return (
              <a
                key={`${lineIndex}-${partIndex}`}
                href={part}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline break-all"
              >
                {part}
              </a>
            );
          }

          return <React.Fragment key={`${lineIndex}-${partIndex}`}>{part}</React.Fragment>;
        })}
        {lineIndex !== text.split("\n").length - 1 && <br />}
      </React.Fragment>
    );
  });
};