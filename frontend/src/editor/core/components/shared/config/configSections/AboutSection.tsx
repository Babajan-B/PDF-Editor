import { Group, Stack, Text } from "@mantine/core";
import { useTranslation } from "react-i18next";
import bbMarkUrl from "@editor/assets/brand/modern-logo/logo192.png";
import { SettingsCard } from "@editor/components/shared/config/SettingsCard";
import HelpSection from "@editor/components/shared/config/configSections/HelpSection";
import LegalSection from "@editor/components/shared/config/configSections/LegalSection";
import {
  BackendThirdPartyLicensesSection,
  FrontendThirdPartyLicensesSection,
} from "@editor/components/shared/config/configSections/ThirdPartyLicensesSection";
import "@editor/components/shared/config/configSections/AboutSection.css";

export interface AboutSectionProps {
  isAdmin: boolean;
  /** Tours need the settings page out of the way before they can run. */
  onRequestClose: () => void;
}

/**
 * The reference material: tours, legal links and bundled licences. Each card's
 * id is the `#slug` that deep links and search results address.
 *
 * Backend licences come last: it is the only card here that fetches, and the
 * only one that can render an error in place of its list.
 */
export default function AboutSection({
  isAdmin,
  onRequestClose,
}: AboutSectionProps) {
  const { t } = useTranslation();
  return (
    <div className="settings-section-container">
      <div className="about-section">
        <SettingsCard
          id="aboutBb"
          title="About BB PDF Editor"
          description="Open-source PDF editor (MIT License)"
        >
          <Stack gap="xs">
            <Group gap="sm" align="center">
              <img
                src={bbMarkUrl}
                alt="BB PDF Editor"
                style={{ width: 40, height: 40, objectFit: "contain" }}
              />
              <div>
                <Text fw={700} size="md">
                  BB PDF Editor (v3.5.0)
                </Text>
                <Text size="sm" c="dimmed">
                  Developed by Babajan Banaganapalli
                </Text>
              </div>
            </Group>
            <Text size="sm">
              Modified from Stirling-PDF (v3.5.0) and built purely on the open-source MIT core modules.
            </Text>
            <Text size="xs" c="dimmed">
              Copyright (c) 2025 Stirling PDF Inc. — Provided under the MIT License.
            </Text>
          </Stack>
        </SettingsCard>

        <SettingsCard
          id="help"
          title={t("settings.help.label", "Tours")}
          description={t(
            "settings.help.description",
            "Guided walkthroughs of the editor and the admin area.",
          )}
        >
          <HelpSection isAdmin={isAdmin} onRequestClose={onRequestClose} />
        </SettingsCard>

        <SettingsCard
          id="legal"
          title={t("settings.legal.label", "Legal")}
          description={t(
            "settings.legal.description",
            "Terms, privacy policy and your cookie preferences.",
          )}
        >
          <LegalSection />
        </SettingsCard>

        <SettingsCard
          id="frontendThirdPartyLicenses"
          title={t("settings.licenses.frontendLabel", "Frontend Licenses")}
          description={t(
            "settings.licenses.frontendDescription",
            "Licenses for frontend dependencies bundled into the release build.",
          )}
          defaultCollapsed
          lazy
        >
          <FrontendThirdPartyLicensesSection />
        </SettingsCard>

        <SettingsCard
          id="backendThirdPartyLicenses"
          title={t("settings.licenses.backendLabel", "Backend Licenses")}
          description={t(
            "settings.licenses.backendDescription",
            "Licenses for backend dependencies bundled with this server.",
          )}
          defaultCollapsed
          lazy
        >
          <BackendThirdPartyLicensesSection />
        </SettingsCard>
      </div>
    </div>
  );
}
