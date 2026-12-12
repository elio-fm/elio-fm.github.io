export const navItems = [
  { href: "/", label: "Home" },
  { href: "/install", label: "Install" },
  { href: "/docs/optional-tools/", label: "Docs" },
  { href: "https://github.com/elio-fm/elio", label: "GitHub", external: true },
];

export const installOptions = [
  {
    name: "Arch",
    icon: "archlinux",
    command: "paru -S elio",
    optionalToolsCommand: "sudo pacman -S poppler ffmpeg resvg 7zip",
    note: "Install from the AUR",
  },
  {
    name: "Fedora",
    icon: "fedora",
    command: "sudo dnf copr enable miguelregueiro/elio\nsudo dnf install elio",
    optionalToolsCommand: "sudo dnf install poppler-utils ffmpeg resvg 7zip",
    optionalToolsNote: "Full FFmpeg may require RPM Fusion on Fedora.",
    note: "Official COPR package",
  },
  {
    name: "Debian and Ubuntu-based Linux",
    quickStartLabel: "Debian",
    icon: "debian",
    command: "curl -fsSL https://elio-fm.github.io/elio-apt/install.sh | sudo sh\nsudo apt install elio",
    manualCommand: `sudo install -d -m 0755 /etc/apt/keyrings
curl -fsSL https://elio-fm.github.io/elio-apt/elio-archive-keyring.gpg \\
  | sudo tee /etc/apt/keyrings/elio-archive-keyring.gpg >/dev/null

arch="$(dpkg --print-architecture)"

echo "deb [arch=\${arch} signed-by=/etc/apt/keyrings/elio-archive-keyring.gpg] \\
https://elio-fm.github.io/elio-apt stable main" \\
  | sudo tee /etc/apt/sources.list.d/elio.list

sudo apt update
sudo apt install elio`,
    note: "Official apt repository",
    optionalToolsCommand: "sudo apt install poppler-utils ffmpeg resvg 7zip",
    optionalToolsNote: "resvg availability varies by distro release. Without it, elio still works; SVG previews use fallback paths when available.",
  },
  {
    name: "Homebrew",
    icon: "homebrew",
    command: "brew install elio",
    optionalToolsCommand: "brew install poppler ffmpeg resvg sevenzip",
    note: "Install from Homebrew",
  },
  {
    name: "FreeBSD",
    icon: "freebsd",
    command: "pkg install elio",
    optionalToolsCommand: "pkg install poppler-utils ffmpeg resvg 7-zip",
    note: "FreeBSD package",
  },
  {
    name: "Nix",
    icon: "nixos",
    command: "nix profile add github:elio-fm/elio/main",
    commandLabel: "Install to profile",
    manualCommand: "nix run github:elio-fm/elio/main",
    manualCommandLabel: "Run once",
    optionalToolsCommand: "nix profile add nixpkgs#poppler-utils nixpkgs#ffmpeg nixpkgs#resvg nixpkgs#_7zz",
    optionalToolsCommandClass: "nix-installables",
    note: "Install or run from main with Nix flakes",
  },
  {
    name: "Cargo",
    icon: "rust",
    command: "cargo install elio",
    note: "Cross-platform install from crates.io",
  },
];

export const features = [
  {
    icon: "panels",
    title: "Adaptive layout and tabs",
    body: "Browse in up to 10 tabs with panes that adapt to your terminal size.",
  },
  {
    icon: "preview",
    title: "Preview coverage",
    body: "Images, PDFs, ebooks, comics, media, archives, Markdown, text, code, and more.",
  },
  {
    icon: "archive",
    title: "Archive management",
    body: "Create and extract archives, including password-protected ones.",
  },
  {
    icon: "bulk",
    title: "Bulk actions",
    body: "Create, rename, copy, move, trash, or delete multiple items at once.",
  },
  {
    icon: "goto",
    title: "Go-to",
    body: "Save destinations and jump to any of them in a few keystrokes.",
  },
  {
    icon: "open-with",
    title: "Open With",
    body: "Choose from the applications installed on your system.",
  },
  {
    icon: "duplicates",
    title: "Duplicate Finder",
    body: "Find files with identical contents and safely choose what to keep.",
  },
  {
    icon: "trash",
    title: "Trash management",
    body: "Trash, restore, or permanently delete files on Linux, macOS, Windows, and BSD.",
  },
  {
    icon: "views",
    title: "Grid and list views",
    body: "Switch between list and grid views, and zoom the grid as needed.",
  },
];

export const themeShots = [
  {
    name: "Catppuccin Mocha",
    image: "/images/catppuccin-mocha.webp",
  },
  {
    name: "Amber Dusk",
    image: "/images/amber-dusk.webp",
  },
  {
    name: "Transparent",
    image: "/images/transparent.webp",
  },
  {
    name: "Blush Light",
    image: "/images/blush-light.webp",
  },
  {
    name: "Navi",
    image: "/images/navi.webp",
  },
  {
    name: "Terminal ANSI",
    image: "/images/terminal-ansi.webp",
  },
  {
    name: "Tokyo Night",
    image: "/images/tokyo-night.webp",
  },
  {
    name: "Neon Cherry",
    image: "/images/neon-cherry.webp",
  },
  {
    name: "Default Light",
    image: "/images/default-light.webp",
  },
  {
    name: "Nord",
    image: "/images/nord.webp",
  },
];

export const actionPreviews = [
  {
    id: "fuzzy-find",
    eyebrow: "Fuzzy Find",
    label: "Fuzzy Find",
    title: "Fuzzy Find",
    body: "A short real workflow capture from inside elio.",
    video: "/videos/fuzzy-find.webm",
    note: "",
    chips: ["Built-in", "Live results", "No external tools"],
    highlights: [
      "Search files and folders without leaving elio.",
      "Keep paths and preview context visible while filtering.",
      "Use the built-in finder without an external dependency.",
    ],
  },
  {
    id: "drag-and-drop",
    eyebrow: "Drag and drop",
    label: "Drag and drop",
    title: "Kitty Drag and Drop",
    body: "A short real workflow capture from inside elio.",
    video: "/videos/kitty-dnd.webm",
    note: "",
    chips: ["Drag and drop", "Kitty graphics", "Open in your apps"],
    highlights: [],
  },
  {
    id: "file-chooser",
    eyebrow: "System file chooser",
    label: "System file chooser",
    title: "System file chooser",
    body: "A short real workflow capture from inside elio.",
    video: "/videos/file-chooser.mp4",
    videoType: "video/mp4",
    note: "",
    chips: ["System integration", "Open and save", "Single flow"],
    highlights: [],
  },
];
