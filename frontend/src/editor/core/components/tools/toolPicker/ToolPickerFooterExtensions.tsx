import { Box, Text } from "@mantine/core";

/**
 * Attribution footer displayed at the bottom of the tool picker.
 */
export function ToolPickerFooterExtensions() {
  return (
    <Box
      px="sm"
      py={8}
      style={{
        borderTop: "1px solid var(--c-border)",
        background: "var(--c-bg-raised)",
        flexShrink: 0,
      }}
    >
      <Text size="xs" c="dimmed" ta="center" lh={1.35}>
        Developed by Babajan Banaganapalli · Modified from Stirling-PDF (MIT)
      </Text>
    </Box>
  );
}
