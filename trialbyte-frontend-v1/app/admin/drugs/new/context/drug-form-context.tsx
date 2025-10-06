"use client";

import React, { createContext, useContext, useReducer, ReactNode } from "react";

// Define the complete drug form structure
export interface DrugFormData {
  // Overview
  overview: {
    drug_name: string;
    generic_name: string;
    other_name: string;
    primary_name: string;
    global_status: string;
    development_status: string;
    drug_summary: string;
    originator: string;
    other_active_companies: string;
    therapeutic_area: string;
    disease_type: string;
    regulatory_designations: string;
    source_links: string;
    drug_record_status: string;
    attachments: string[];
    links: string[];
  };

  // Development Status
  devStatus: {
    disease_type: string;
    therapeutic_class: string;
    company: string;
    company_type: string;
    status: string;
  };

  // Drug Activity
  activity: {
    mechanism_of_action: string;
    biological_target: string;
    drug_technology: string;
    delivery_route: string;
    delivery_medium: string;
  };

  // Development
  development: {
    preclinical: string;
    status: string;
    sponsor: string;
  };

  // Other Sources
  otherSources: {
    data: string;
  };

  // Licensing & Marketing
  licencesMarketing: {
    agreement: string;
    marketing_approvals: string;
  };

  // Logs
  logs: {
    drug_changes_log: string;
    notes: string;
  };
}

// Initial form state
const initialFormState: DrugFormData = {
  overview: {
    drug_name: "",
    generic_name: "",
    other_name: "",
    primary_name: "",
    global_status: "",
    development_status: "",
    drug_summary: "",
    originator: "",
    other_active_companies: "",
    therapeutic_area: "",
    disease_type: "",
    regulatory_designations: "",
    source_links: "",
    drug_record_status: "",
    attachments: [""],
    links: [""],
  },
  devStatus: {
    disease_type: "",
    therapeutic_class: "",
    company: "",
    company_type: "",
    status: "",
  },
  activity: {
    mechanism_of_action: "",
    biological_target: "",
    drug_technology: "",
    delivery_route: "",
    delivery_medium: "",
  },
  development: {
    preclinical: "",
    status: "",
    sponsor: "",
  },
  otherSources: {
    data: "",
  },
  licencesMarketing: {
    agreement: "",
    marketing_approvals: "",
  },
  logs: {
    drug_changes_log: "",
    notes: "",
  },
};

// Action types for the reducer
type FormAction =
  | {
      type: "UPDATE_STEP";
      step: keyof DrugFormData;
      data: Partial<DrugFormData[keyof DrugFormData]>;
    }
  | {
      type: "UPDATE_FIELD";
      step: keyof DrugFormData;
      field: string;
      value: any;
    }
  | { type: "ADD_ARRAY_ITEM"; step: keyof DrugFormData; field: string }
  | {
      type: "REMOVE_ARRAY_ITEM";
      step: keyof DrugFormData;
      field: string;
      index: number;
    }
  | {
      type: "UPDATE_ARRAY_ITEM";
      step: keyof DrugFormData;
      field: string;
      index: number;
      value: string;
    }
  | { type: "RESET_FORM" }
  | { type: "LOAD_FORM"; data: DrugFormData };

// Form reducer
function formReducer(state: DrugFormData, action: FormAction): DrugFormData {
  switch (action.type) {
    case "UPDATE_STEP":
      return {
        ...state,
        [action.step]: {
          ...state[action.step],
          ...action.data,
        },
      };

    case "UPDATE_FIELD":
      return {
        ...state,
        [action.step]: {
          ...state[action.step],
          [action.field]: action.value,
        },
      };

    case "ADD_ARRAY_ITEM":
      const currentArray = state[action.step][action.field] as string[];
      return {
        ...state,
        [action.step]: {
          ...state[action.step],
          [action.field]: [...currentArray, ""],
        },
      };

    case "REMOVE_ARRAY_ITEM":
      const arrayToFilter = state[action.step][action.field] as string[];
      const filteredArray = arrayToFilter.filter(
        (_, index) => index !== action.index
      );
      return {
        ...state,
        [action.step]: {
          ...state[action.step],
          [action.field]: filteredArray.length > 0 ? filteredArray : [""],
        },
      };

    case "UPDATE_ARRAY_ITEM":
      const arrayToUpdate = state[action.step][action.field] as string[];
      const updatedArray = arrayToUpdate.map((item, index) =>
        index === action.index ? action.value : item
      );
      return {
        ...state,
        [action.step]: {
          ...state[action.step],
          [action.field]: updatedArray,
        },
      };

    case "RESET_FORM":
      return initialFormState;

    case "LOAD_FORM":
      return action.data;

    default:
      return state;
  }
}

// Context interface
interface DrugFormContextType {
  formData: DrugFormData;
  updateStep: (
    step: keyof DrugFormData,
    data: Partial<DrugFormData[keyof DrugFormData]>
  ) => void;
  updateField: (step: keyof DrugFormData, field: string, value: any) => void;
  addArrayItem: (step: keyof DrugFormData, field: string) => void;
  removeArrayItem: (
    step: keyof DrugFormData,
    field: string,
    index: number
  ) => void;
  updateArrayItem: (
    step: keyof DrugFormData,
    field: string,
    index: number,
    value: string
  ) => void;
  resetForm: () => void;
  loadForm: (data: DrugFormData) => void;
  getFormData: () => DrugFormData;
  saveDrug: () => Promise<{ success: boolean; message: string; drugId?: string }>;
}

// Create context
const DrugFormContext = createContext<DrugFormContextType | undefined>(
  undefined
);

// Provider component
export function DrugFormProvider({ children }: { children: ReactNode }) {
  const [formData, dispatch] = useReducer(formReducer, initialFormState);

  const updateStep = (
    step: keyof DrugFormData,
    data: Partial<DrugFormData[keyof DrugFormData]>
  ) => {
    dispatch({ type: "UPDATE_STEP", step, data });
  };

  const updateField = (step: keyof DrugFormData, field: string, value: any) => {
    dispatch({ type: "UPDATE_FIELD", step, field, value });
  };

  const addArrayItem = (step: keyof DrugFormData, field: string) => {
    dispatch({ type: "ADD_ARRAY_ITEM", step, field });
  };

  const removeArrayItem = (
    step: keyof DrugFormData,
    field: string,
    index: number
  ) => {
    dispatch({ type: "REMOVE_ARRAY_ITEM", step, field, index });
  };

  const updateArrayItem = (
    step: keyof DrugFormData,
    field: string,
    index: number,
    value: string
  ) => {
    dispatch({ type: "UPDATE_ARRAY_ITEM", step, field, index, value });
  };

  const resetForm = () => {
    dispatch({ type: "RESET_FORM" });
  };

  const loadForm = (data: DrugFormData) => {
    dispatch({ type: "LOAD_FORM", data });
  };

  const getFormData = () => formData;

  const ensureString = (value: any): string => {
    return value !== null && value !== undefined ? String(value) : "";
  };

  const saveDrug = async (): Promise<{ success: boolean; message: string; drugId?: string }> => {
    try {
      const allFormData = getFormData();
      
      // Check if API base URL is configured
      const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
      if (!apiBaseUrl) {
        throw new Error("API base URL is not configured. Please check your environment variables.");
      }
      
      console.log("API Base URL:", apiBaseUrl);
      
      // Transform the form data to match the API structure
      const drugPayload = {
        user_id: "admin", // Admin user ID
        overview: {
          drug_name: ensureString(allFormData.overview.drug_name),
          generic_name: ensureString(allFormData.overview.generic_name),
          other_name: ensureString(allFormData.overview.other_name),
          primary_name: ensureString(allFormData.overview.primary_name),
          global_status: ensureString(allFormData.overview.global_status),
          development_status: ensureString(allFormData.overview.development_status),
          drug_summary: ensureString(allFormData.overview.drug_summary),
          originator: ensureString(allFormData.overview.originator),
          other_active_companies: ensureString(allFormData.overview.other_active_companies),
          therapeutic_area: ensureString(allFormData.overview.therapeutic_area),
          disease_type: ensureString(allFormData.overview.disease_type),
          regulatory_designations: ensureString(allFormData.overview.regulatory_designations),
          source_links: ensureString(allFormData.overview.source_links),
          drug_record_status: ensureString(allFormData.overview.drug_record_status),
          attachments: allFormData.overview.attachments.filter(Boolean),
          links: allFormData.overview.links.filter(Boolean),
        },
        devStatus: [{
          disease_type: ensureString(allFormData.devStatus.disease_type),
          therapeutic_class: ensureString(allFormData.devStatus.therapeutic_class),
          company: ensureString(allFormData.devStatus.company),
          company_type: ensureString(allFormData.devStatus.company_type),
          status: ensureString(allFormData.devStatus.status),
        }],
        activity: [{
          mechanism_of_action: ensureString(allFormData.activity.mechanism_of_action),
          biological_target: ensureString(allFormData.activity.biological_target),
          drug_technology: ensureString(allFormData.activity.drug_technology),
          delivery_route: ensureString(allFormData.activity.delivery_route),
          delivery_medium: ensureString(allFormData.activity.delivery_medium),
        }],
        development: [{
          preclinical: ensureString(allFormData.development.preclinical),
          status: ensureString(allFormData.development.status),
          sponsor: ensureString(allFormData.development.sponsor),
        }],
        otherSources: [{
          data: ensureString(allFormData.otherSources.data),
        }],
        licencesMarketing: [{
          agreement: ensureString(allFormData.licencesMarketing.agreement),
          marketing_approvals: ensureString(allFormData.licencesMarketing.marketing_approvals),
        }],
        logs: [{
          drug_changes_log: ensureString(allFormData.logs.drug_changes_log),
          notes: ensureString(allFormData.logs.notes),
        }],
      };

      const fullUrl = `${apiBaseUrl}/api/v1/drugs/create-drug`;
      console.log("Making request to:", fullUrl);
      console.log("Payload:", drugPayload);
      
      const response = await fetch(fullUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(drugPayload),
        credentials: 'include',
      });

      if (!response.ok) {
        let errorMessage = "Failed to create drug";
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (jsonError) {
          // If response is not JSON (e.g., HTML error page), get text
          const errorText = await response.text();
          console.error("Non-JSON error response:", errorText);
          errorMessage = `Server error (${response.status}): ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      let result;
      try {
        result = await response.json();
      } catch (jsonError) {
        console.error("Failed to parse JSON response:", jsonError);
        throw new Error("Invalid response format from server");
      }

      return {
        success: true,
        message: `Drug ${allFormData.overview.drug_name || 'record'} created successfully!`,
        drugId: result.drug_id,
      };
    } catch (error) {
      console.error("Error creating drug:", error);
      return {
        success: false,
        message: error instanceof Error ? error.message : "Failed to create drug",
      };
    }
  };

  const value: DrugFormContextType = {
    formData,
    updateStep,
    updateField,
    addArrayItem,
    removeArrayItem,
    updateArrayItem,
    resetForm,
    loadForm,
    getFormData,
    saveDrug,
  };

  return (
    <DrugFormContext.Provider value={value}>
      {children}
    </DrugFormContext.Provider>
  );
}

// Custom hook
export function useDrugForm() {
  const context = useContext(DrugFormContext);
  if (context === undefined) {
    throw new Error("useDrugForm must be used within a DrugFormProvider");
  }
  return context;
}

