import { usePreferences } from "@/lib/preferences";

export default function AnimatedText({ text }: { text: string }) {
  const { t, language } = usePreferences();
  const value = t(text);
  return (
    <span className="animated-text" key={language}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{value.split(" ").map((word, wordIndex) => (
        <span className="animated-word" key={wordIndex}>
          {Array.from(word).map((letter, index) => <span className="animated-letter" key={index} style={{ animationDelay: ((wordIndex * 4 + index) % 12) * 12 + "ms" }}>{letter}</span>)}
          {wordIndex < value.split(" ").length - 1 ? "\u00a0" : ""}
        </span>
      ))}</span>
    </span>
  );
}
