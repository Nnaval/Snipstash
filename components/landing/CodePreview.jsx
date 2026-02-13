export function CodePreview() {
  return (
    <div className="animate-float relative w-full overflow-hidden rounded-2xl bg-[#0d1117] shadow-2xl shadow-accent/10 ring-1 ring-white/10 transition-shadow duration-500 hover:shadow-accent/20 hover:ring-white/15">
      {/* Animated glow behind */}
      <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-accent/20 via-purple-500/20 to-accent/20 animate-pulse-glow blur-xl" />

      {/* Title bar */}
      <div className="flex items-center gap-2 bg-[#161b22] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="ml-2 text-xs text-[#8b949e] font-mono">
          useDebounce.ts
        </span>
        <div className="ml-auto flex gap-1">
          <span className="h-1 w-6 rounded-full bg-[#8b949e]/20" />
          <span className="h-1 w-4 rounded-full bg-[#8b949e]/20" />
        </div>
      </div>

      {/* Line numbers + code */}
      <div className="flex font-mono text-[13px] leading-6">
        {/* Line numbers */}
        <div className="select-none border-r border-[#21262d] px-3 py-4 text-right text-[#484f58]">
          {Array.from({ length: 14 }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>

        {/* Code */}
        <div className="overflow-x-auto px-4 py-4">
          <div>
            <span className="text-[#ff7b72]">import</span>
            <span className="text-[#c9d1d9]"> {"{ "}</span>
            <span className="text-[#ffa657]">useState</span>
            <span className="text-[#c9d1d9]">{", "}</span>
            <span className="text-[#ffa657]">useEffect</span>
            <span className="text-[#c9d1d9]">{" }"} </span>
            <span className="text-[#ff7b72]">from</span>
            <span className="text-[#a5d6ff]"> &apos;react&apos;</span>
            <span className="text-[#c9d1d9]">;</span>
          </div>
          <div className="text-[#484f58]">&nbsp;</div>
          <div>
            <span className="text-[#ff7b72]">export function </span>
            <span className="text-[#d2a8ff]">useDebounce</span>
            <span className="text-[#c9d1d9]">{"("}</span>
            <span className="text-[#ffa657]">value</span>
            <span className="text-[#c9d1d9]">{", "}</span>
            <span className="text-[#ffa657]">delay</span>
            <span className="text-[#c9d1d9]">{")"} {"{"}</span>
          </div>
          <div>
            <span className="text-[#c9d1d9]">{"  "}</span>
            <span className="text-[#ff7b72]">const</span>
            <span className="text-[#c9d1d9]"> [</span>
            <span className="text-[#ffa657]">debounced</span>
            <span className="text-[#c9d1d9]">{", "}</span>
            <span className="text-[#ffa657]">setDebounced</span>
            <span className="text-[#c9d1d9]">] = </span>
            <span className="text-[#d2a8ff]">useState</span>
            <span className="text-[#c9d1d9]">(</span>
            <span className="text-[#ffa657]">value</span>
            <span className="text-[#c9d1d9]">);</span>
          </div>
          <div className="text-[#484f58]">&nbsp;</div>
          <div>
            <span className="text-[#c9d1d9]">{"  "}</span>
            <span className="text-[#d2a8ff]">useEffect</span>
            <span className="text-[#c9d1d9]">{"(() => {"}</span>
          </div>
          <div>
            <span className="text-[#c9d1d9]">{"    "}</span>
            <span className="text-[#ff7b72]">const</span>
            <span className="text-[#c9d1d9]"> </span>
            <span className="text-[#ffa657]">timer</span>
            <span className="text-[#c9d1d9]"> = </span>
            <span className="text-[#d2a8ff]">setTimeout</span>
            <span className="text-[#c9d1d9]">{"(() => "}</span>
            <span className="text-[#d2a8ff]">setDebounced</span>
            <span className="text-[#c9d1d9]">(</span>
            <span className="text-[#ffa657]">value</span>
            <span className="text-[#c9d1d9]">), </span>
            <span className="text-[#ffa657]">delay</span>
            <span className="text-[#c9d1d9]">);</span>
          </div>
          <div>
            <span className="text-[#c9d1d9]">{"    "}</span>
            <span className="text-[#ff7b72]">return</span>
            <span className="text-[#c9d1d9]"> {"() => "}</span>
            <span className="text-[#d2a8ff]">clearTimeout</span>
            <span className="text-[#c9d1d9]">(</span>
            <span className="text-[#ffa657]">timer</span>
            <span className="text-[#c9d1d9]">);</span>
          </div>
          <div>
            <span className="text-[#c9d1d9]">{"  }"}, [</span>
            <span className="text-[#ffa657]">value</span>
            <span className="text-[#c9d1d9]">{", "}</span>
            <span className="text-[#ffa657]">delay</span>
            <span className="text-[#c9d1d9]">]);</span>
          </div>
          <div className="text-[#484f58]">&nbsp;</div>
          <div>
            <span className="text-[#c9d1d9]">{"  "}</span>
            <span className="text-[#ff7b72]">return</span>
            <span className="text-[#c9d1d9]"> </span>
            <span className="text-[#ffa657]">debounced</span>
            <span className="text-[#c9d1d9]">;</span>
          </div>
          <div>
            <span className="text-[#c9d1d9]">{"}"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
