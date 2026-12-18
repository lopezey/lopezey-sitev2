"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  autocompleteTerminal,
  runTerminalCommand,
  type TerminalLine,
} from "@/lib/terminal";
import { applyTheme, resolveTheme } from "@/lib/theme";

interface TerminalEntry {
  id: number;
  cmd: string;
  lines: TerminalLine[];
}

interface TerminalShellProps {
  projects: { slug: string; title: string }[];
  drawingsCount: number;
  photosCount: number;
  logEntries: { date: string; project: string; note: string }[];
  children: ReactNode;
}

export function TerminalShell({
  projects,
  drawingsCount,
  photosCount,
  logEntries,
  children,
}: TerminalShellProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const themeTimerRef = useRef<number | undefined>(undefined);
  const nextIdRef = useRef(1);

  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [input, setInput] = useState("");
  const [caret, setCaret] = useState(0);
  const [focused, setFocused] = useState(false);

  useEffect(() => () => window.clearTimeout(themeTimerRef.current), []);

  const syncCaret = useCallback(() => {
    const pos = inputRef.current?.selectionStart;
    if (typeof pos === "number") setCaret(pos);
  }, []);

  const handlePromptClick = useCallback(() => {
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  const submitCommand = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      const result = runTerminalCommand(raw, {
        projects,
        drawingsCount,
        photosCount,
        logEntries,
        history,
        currentTheme: resolveTheme(),
      });

      if (trimmed) {
        setHistory((prev) => [...prev, trimmed]);
      }
      setHistoryIndex(-1);
      setInput("");
      setCaret(0);

      if (result.clear) {
        setEntries([]);
      } else {
        const id = nextIdRef.current++;
        setEntries((prev) => [
          ...prev,
          { id, cmd: raw, lines: result.lines },
        ]);
      }

      if (result.setTheme) {
        window.clearTimeout(themeTimerRef.current);
        themeTimerRef.current = applyTheme(result.setTheme);
      }

      if (result.navigateTo) {
        router.push(result.navigateTo);
      }
    },
    [drawingsCount, history, logEntries, photosCount, projects, router],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submitCommand(input);
        return;
      }

      if (e.ctrlKey && e.key.toLowerCase() === "c") {
        e.preventDefault();
        const id = nextIdRef.current++;
        setEntries((prev) => [...prev, { id, cmd: `${input}^C`, lines: [] }]);
        setInput("");
        setCaret(0);
        setHistoryIndex(-1);
        return;
      }

      if (e.ctrlKey && e.key.toLowerCase() === "l") {
        e.preventDefault();
        setEntries([]);
        return;
      }

      if (e.key === "Tab") {
        e.preventDefault();
        const completed = autocompleteTerminal(input, projects);
        if (completed !== null) {
          setInput(completed);
          setCaret(completed.length);
        }
        return;
      }

      if (e.key === "ArrowUp") {
        if (history.length === 0) return;
        e.preventDefault();
        const nextIdx =
          historyIndex === -1
            ? history.length - 1
            : Math.max(0, historyIndex - 1);
        const cmd = history[nextIdx];
        setHistoryIndex(nextIdx);
        setInput(cmd);
        setCaret(cmd.length);
        return;
      }

      if (e.key === "ArrowDown") {
        if (historyIndex === -1) return;
        e.preventDefault();
        if (historyIndex >= history.length - 1) {
          setHistoryIndex(-1);
          setInput("");
          setCaret(0);
        } else {
          const nextIdx = historyIndex + 1;
          const cmd = history[nextIdx];
          setHistoryIndex(nextIdx);
          setInput(cmd);
          setCaret(cmd.length);
        }
      }
    },
    [history, historyIndex, input, projects, submitCommand],
  );

  const beforeCaret = input.slice(0, caret);
  const atCaret = input.slice(caret, caret + 1);
  const afterCaret = input.slice(caret + 1);

  return (
    <div className="term">
      <div className="term-bar" aria-hidden="true">
        <span>eder@lopezey: ~</span>
        <span className="term-controls">
          <span>_</span> <span>□</span> <span>x</span>
        </span>
      </div>

      <div className="term-body">
        {children}

        {entries.map((entry) => (
          <div key={entry.id} className="term-entry">
            <p className="term-line">
              <span className="term-user">eder@lopezey</span>:~$ {entry.cmd}
            </p>
            {entry.lines.map((line, i) => (
              <pre
                key={i}
                className={`term-out${line.tone ? ` term-out-${line.tone}` : ""}`}
              >
                {line.text || "\u00A0"}
              </pre>
            ))}
          </div>
        ))}

        <div className="term-prompt-wrap" onClick={handlePromptClick}>
          <input
            ref={inputRef}
            type="text"
            className="term-input"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setCaret(e.target.selectionStart ?? e.target.value.length);
            }}
            onKeyDown={handleKeyDown}
            onKeyUp={syncCaret}
            onClick={syncCaret}
            onSelect={syncCaret}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            aria-label="Terminal command input. Type help for available commands."
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
          />
          <p className="term-line term-prompt">
            <span className="term-user">eder@lopezey</span>:~$ {beforeCaret}
            <span
              className={`term-cursor${focused ? " term-cursor-active" : ""}`}
              aria-hidden="true"
            >
              {atCaret || "\u00A0"}
            </span>
            {afterCaret}
          </p>
        </div>
      </div>
    </div>
  );
}
