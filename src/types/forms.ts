export interface EstimateFormData {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  address: string;
  description: string;
  preferredContact: "call" | "text" | "email";
  honeypot: string; // Spam trap
}

export interface CareerFormData {
  fullName: string;
  phone: string;
  position: string;
  hasDriversLicense: "yes" | "no";
  canBackUpTrailer: "yes" | "no";
  equipmentExperience: string;
  availability: string;
  notes?: string;
  honeypot: string; // Spam trap
}
