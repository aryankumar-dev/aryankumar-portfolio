import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "./theme-provider";
import { Button } from "./ui/button";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {isDark ? <FiSun /> : <FiMoon />}
    </Button>
  );
}

export default ThemeToggle;
