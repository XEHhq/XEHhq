"use client";

import { useEffect, useRef } from "react";

/**
 * The XEH mark, exported from the GLTF model as an ASCII linocut animation.
 *
 * The logo was rendered to a still, converted to ASCII art through the
 * asciipro MCP server (https://asciipro.vercel.app/api/mcp) using the Linocut
 * print preset (dither mode, dense character ramp), then split into a small
 * frame cycle so the plate keeps turning without WebGL. The three frames
 * rotate through dense, standard, and inverted contrast so the mark reads as
 * a slowly spinning plate.
 *
 * The block is decorative: no pointer events, aria-hidden, rendered from a
 * client-only effect so the server HTML stays plain markup. It inherits the
 * theme ink color so it inverts in dark mode. prefers-reduced-motion shows a
 * static frame.
 */
const FRAMES = [
  "*W8%B@@@@@BB%MokpmO0QQQOmqkoM&%B@@@@@@B%W*hpwZQQQQ0Z\noM&%B@@@@@B%8#abqZ0QCCL0Zwba*W%BB@@@@B%8MokqmOLLCLQO\ndh*W%%%BB%8W#hdwOCJYXXYUCQwpkoW8%%BB%%&*abqOLJYXXYUC\nOwdko#MWM#ohdm0CUcunxxxucXC0mpka*MWM#*adwOQUzvnxxxnv\nULOwdbkhkkpwZCUzujt/\\\\\\tjxcYC0wpbkhhbdqOQJXurf/\\\\/tf\nuzUC0ZmwmZ0LUcnjt(1{}}}1(\\jncYCQOmwmZOQUzux/|){}}}{)\njncXJLQQQLJYcxf\\(}]?---]}1\\fxvXJCQQQLCUcnjt){[?---?[\nfxvzJCLQLCUXvrt\\)[?-___?[{|truXUCLQQCJYvnj/)}]-__-?]\nruzULQ0O0QCUznjt|{}]??][{)/jncUCQ0OOQLJzvxf|1}]??][}\nzUC0mwpppqZ0LYcnj/|)11)|\\fnvXJ0ZwpppqmOCUzujt\\)11)(\\\nLOwphao**akdq0CUznxjffjrnvYC0mdkao**ahbwZQJzuxjffjrx\nwdhoM&888&M*hpm0LYzcvvvzYJ0mpkoMW888&W*hdwZCUXcvvvcX\nh*M8%BBBBB%8Wokpm0LCUUJLQZpka#8%BBBBB%%W*hdmOQJUUJCQ\n*W8%B@@@@@B%%MokpmOQLLQOZqka#&%B@@@@@BB%W*hpwZQQLQ0Z\n*W8%B@@@@@B%%MokpmOQLLQOZqka#&%B@@@@@BB8W*hpwZQLLQ0Z\nkoM8%BBBBB%8WakpmQLJUUJCQZqba#8%BBBBB%%M*hdm0LJUUJCL\nwpkoMW888&#ohpm0CYzvuuvzXJQZqbo#W888&M*kdwOCUzvuuvcz",
  "#%%%%%%%%%%%%%##***++++***##%%%%%%%%%%%%%##***++++**\n#%%%%%%%%%%%%###***+++++**###%%%%%%%%%%%%##***+++++*\n###%%%%%%%%%##***+++++++++**##%%%%%%%%%###**++++++++\n***###%%%####**++========+++**###%%%###***++========\n++***#####***++===-------==++***#####***+++==-------\n==++******+++==---::::::---==+++******++===--:::::::\n-==+++++++++==---:::..::::--==+++++++++===--:::..:::\n-===++++++++==--::::...:::--==+++++++++==--::::...::\n===+++***+++===--::::::::---==+++***+++===--::::::::\n=+++********++==----:::---==++*********++==----:::--\n+***########**++===----===++***########**++===----==\n**##%%%%%%%##***++======++***##%%%%%%%###**+++=====+\n##%%%%%%%%%%%##**++++++++**###%%%%%%%%%%###**+++++++\n#%%%%%%%%%%%%%##***++++***##%%%%%%%%%%%%%##***++++**\n#%%%%%%%%%%%%%##***++++***###%%%%%%%%%%%%##***++++**\n##%%%%%%%%%%%##**++++++++**###%%%%%%%%%%##***+++++++\n**##%%%%%%%##***++======+++**###%%%%%%##***++=======",
  "l:\"^`     ``^;!+?}1)(((1}]+!;,^`      `^:l~?[{((((){\n!;,^`     `^\"Ii_]{)(\\\\|){[_il:^``    `^\";!+]}1||\\|(1\n-~l:^^^``^\":I~-[1\\/fjjft\\([?+!:\"^^``^^,li_]1|/fjjft\\\n1[-+!I;:;I!~-})\\txuvcccuxj\\)}?+il;:;Ili-[1(trnvcccvn\nt|1[-_+~++?[{\\truXUJCCCUXcxf\\)[?_+~~_-]1(/juzYJCCJUY\nurt\\){}[}{)|txvXUQOZmmmOQCXvxf\\(1}[}{1(trucJL0ZmmmZ0\nXvxj/|(((|/fxcYCQmqpdddqmOCYcnj/\\(((|\\txvXU0Zwpdddpw\nYcnr/\\|(|\\tjnzUC0wpdbbbpwZLUzujt\\|((\\/fnvXJ0mqdbbdpq\nzurt|()1)(\\trvXULZmqppqwZ0JXvxt\\()11(|/rncYLOmqppqwm\nrt\\)}[???]{)|fxvXJL0OO0LCYvnj/){[???]}1\\truXUC0OO0QC\n|1[?~i!lli+-])\\trvcXYYXzvnf\\)}-+i!lli~_[{(/rucXYYXzc\n[-~!;,\"\"\",;l~?})|frxnnnrf/)}?+!;:\"\"\",:l~-[{\\tjxnnnxj\n~l;\"^`````^\":!+?})|\\tt/|({?+iI\"^`````^^:l~-}1(/tt/\\(\nl:\"^`     `^^;!+?}1(||(1{]+iI,^`     ``^:l~?[{((|(){\nl:\"^`     `^^;!+?}1(||(1{]+iI,^`     ``\":l~?[{(||(){\n+!;\"^`````^\":i+?}(|/tt/\\({]_iI\"^`````^^;l~-})|/tt/\\|\n[?+!;:\"\"\",I!~?})\\frnuunrj/({]_!I:\"\"\",;l+-[1\\trnuunxr"
];

/* One full cycle of the plate, in milliseconds. */
const CYCLE_MS = 220;

export function HeroModel() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const wrap = wrapRef.current;
    const pre = preRef.current;
    if (!wrap || !pre) return;

    let index = 0;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      index = (index + 1) % FRAMES.length;
      pre.textContent = FRAMES[index];
      if (!reduced) timer = setTimeout(tick, CYCLE_MS);
    };

    pre.textContent = FRAMES[0];
    if (!reduced) timer = setTimeout(tick, CYCLE_MS);

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [reduced]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 select-none flex items-center justify-center"
    >
      <pre
        ref={preRef}
        className="block text-ink font-mono text-xs leading-none [white-space:pre] select-none"
      >
        {FRAMES[0]}
      </pre>
    </div>
  );
}
