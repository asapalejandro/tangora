import React, { ReactNode, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Theme,
  Header,
  HeaderName,
  SideNav,
  SideNavItems,
  SideNavLink,
  Content,
} from "@carbon/react";
import {
  Settings,
  Time,
  Cube,
  SettingsAdjust,
  MachineLearningModel,
  Debug,
  Information,
} from "@carbon/icons-react";
import { SECTIONS_CONFIG, SidebarSection } from "../Sidebar";
import { useSettings } from "../../hooks/useSettings";

/* Carbon icon per section id; falls back to Settings for future sections. */
const SECTION_ICONS: Record<string, React.ComponentType> = {
  general: Settings,
  history: Time,
  models: Cube,
  advanced: SettingsAdjust,
  postprocessing: MachineLearningModel,
  debug: Debug,
  about: Information,
};

/* Maps the app's theme setting ("system" | "light" | "dark") plus the OS
   preference onto Carbon's g10 (light) / g100 (dark) themes, so the single
   existing setting drives both the legacy tokens and Carbon. */
function useCarbonTheme(): "g10" | "g100" {
  const { settings } = useSettings();
  const [osDark, setOsDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => setOsDark(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const mode = (settings as any)?.theme ?? "system";
  const isDark = mode === "dark" || (mode === "system" && osDark);
  return isDark ? "g100" : "g10";
}

interface AppShellProps {
  activeSection: SidebarSection;
  onSectionChange: (section: SidebarSection) => void;
  dir?: string;
  children: ReactNode;
}

export function AppShell({
  activeSection,
  onSectionChange,
  dir,
  children,
}: AppShellProps) {
  const { t } = useTranslation();
  const { settings } = useSettings();
  const theme = useCarbonTheme();

  const sections = Object.entries(SECTIONS_CONFIG)
    .filter(([, config]) => config.enabled(settings))
    .map(([id, config]) => ({ id: id as SidebarSection, ...config }));

  return (
    <Theme theme={theme}>
      <div dir={dir} className="h-screen select-none cursor-default">
        <Header aria-label="Tangora">
          <HeaderName href="#" prefix="">
            {"Tangora"}
          </HeaderName>
        </Header>
        <SideNav
          isFixedNav
          expanded
          isChildOfHeader
          aria-label={t("sidebar.general")}
        >
          <SideNavItems>
            {sections.map((section) => (
              <SideNavLink
                key={section.id}
                href="#"
                renderIcon={SECTION_ICONS[section.id] ?? Settings}
                isActive={activeSection === section.id}
                onClick={(e: React.MouseEvent) => {
                  e.preventDefault();
                  onSectionChange(section.id);
                }}
              >
                {t(section.labelKey)}
              </SideNavLink>
            ))}
          </SideNavItems>
        </SideNav>
        <Content className="tangora-content">{children}</Content>
      </div>
    </Theme>
  );
}
