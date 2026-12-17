export type Theme = {
  colors: {
    primary: string;
    dark: string;
    text: string;
    muted: string;
    background: string;
    lavender: string;
    border: string;
    white: string;
  };
  gradients: {
    background: readonly [string, string, ...string[]];
    hero: readonly [string, string, ...string[]];
  };
};

export const lightTheme: Theme = {
  colors: {
    primary: "#5636D9",
    dark: "#111A49",
    text: "#202957",
    muted: "#626B91",
    background: "#F9F8FF",
    lavender: "#EDE9FF",
    border: "#E5E0FA",
    white: "#FFFFFF",
  },
  gradients: {
    background: ["#c9cbf0", "#ffffff", "#4d4af0"],
    hero: ["#8060F5", "#4924D4"],
  },
};
