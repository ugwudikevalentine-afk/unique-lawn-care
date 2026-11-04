import { EstimateFormValues } from "./validation";

export type SubmissionResult =
  | { success: true }
  | { success: false; error: string };

export async function submitEstimateForm(
  data: EstimateFormValues
): Promise<SubmissionResult> {
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

  if (!endpoint) {
    console.log("[DEV] Form submission (no endpoint configured):", data);
    return { success: true };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      return { success: true };
    }

    return {
      success: false,
      error: "Something went wrong. Please try again or call us directly.",
    };
  } catch {
    return {
      success: false,
      error:
        "We couldn't reach the server. Please check your connection or call us directly.",
    };
  }
}
