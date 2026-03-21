import Link from "next/link";
import { Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4 py-8 px-4 md:px-8 mx-auto text-center md:text-left">
        <div className="flex flex-col gap-1">
          <p className="text-sm text-foreground/80 font-medium">Project: Bàn Tay Vô Hình (Invisible Hand)</p>
          <p className="text-xs text-muted-foreground">Môn học: MLN122</p>
        </div>
        <div className="flex flex-col gap-1 items-center md:items-end">
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            Thực hiện bởi Nhóm Củi
            <a
              href="https://github.com/chi-cuongg/mln122_bantayvohinh"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              <Github className="w-4 h-4" />
              <span className="sr-only">GitHub Repo</span>
            </a>
          </p>
          <p className="text-xs text-muted-foreground">Giảng viên hướng dẫn: 	Phuonglth10</p>
        </div>
      </div>
    </footer>
  );
}
