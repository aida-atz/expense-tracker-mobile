import { useState } from "react";

import {
  AppButton,
  AppInput,
  AppModal,
  AppScreen,
  AppText,
} from "@/shared/components";

import { useTheme } from "@/shared/theme";

export default function ModalTestScreen() {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");

  const { mode, setPreference } = useTheme();

  async function handleSubmit() {
    if (loading || !name.trim()) {
      return;
    }

    setLoading(true);

    try {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 2000);
      });

      setVisible(false);
      setName("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppScreen scrollable>
      <AppText variant="h1">Modal Test</AppText>

      <AppButton onPress={() => setVisible(true)}>Open Modal</AppButton>

      <AppButton
        variant="outline"
        onPress={() => setPreference(mode === "dark" ? "light" : "dark")}
      >
        Toggle Theme
      </AppButton>

      <AppModal
        visible={visible}
        onClose={() => setVisible(false)}
        title="New category"
        description="Create a custom category."
        dismissible={!loading}
        size="md"
        footer={
          <>
            <AppButton
              fullWidth
              loading={loading}
              loadingText="Creating..."
              disabled={!name.trim()}
              onPress={handleSubmit}
            >
              Create Category
            </AppButton>

            <AppButton
              variant="outline"
              disabled={loading}
              fullWidth
              onPress={() => setVisible(false)}
            >
              Cancel
            </AppButton>
          </>
        }
      >
        <AppInput
          label="Category name"
          value={name}
          onChangeText={setName}
          placeholder="e.g. Shopping"
          disabled={loading}
          required
        />
      </AppModal>
    </AppScreen>
  );
}
