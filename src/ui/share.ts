// Shares a text with the device's own share sheet, or copies it where there isn't one.
export async function shareText(trigger: HTMLButtonElement, text: string): Promise<void> {
  try {
    if (navigator.share) return await navigator.share({ text });
    await navigator.clipboard.writeText(text);
    trigger.textContent = "Copied";
  } catch (error) {
    // Closing the share sheet isn't a problem.
    if ((error as Error).name !== "AbortError") trigger.textContent = "Sharing didn't work here";
  }
}
