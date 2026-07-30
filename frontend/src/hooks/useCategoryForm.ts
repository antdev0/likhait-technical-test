/**
 * Custom hook for managing category form state and validation
 */

import { useState, useEffect } from "react";
import { CategoryFormData } from "../types";

interface UseCategoryFormProps {
  initialData?: Partial<CategoryFormData>;
  onSubmit: (data: CategoryFormData) => Promise<void>;
}

export function useCategoryForm({ initialData, onSubmit }: UseCategoryFormProps) {
  const [formData, setFormData] = useState<CategoryFormData>({
    name: initialData?.name || "",
    emoji: initialData?.emoji || "",
  });
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [errors, setErrors] = useState<Partial<CategoryFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: keyof CategoryFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<CategoryFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.emoji.trim()) {
      newErrors.emoji = "Emoji is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      setSuccessMessage(null);
      await onSubmit(formData);
      // Reset form on success
      setFormData({
        name: "",
        emoji: "",
      });
      setSuccessMessage("Category created successfully");
      setErrors({});
    } catch (error) {
      const errorData = error as { errors: { name?: string[]; emoji?: string[] } };
      const serverErrors: Partial<CategoryFormData> = {};
      if (errorData?.errors?.name) {
        serverErrors.name = errorData.errors.name[0];
      }
      if (errorData?.errors?.emoji) {
        serverErrors.emoji = errorData.errors.emoji[0];
      }
      if (Object.keys(serverErrors).length > 0) {
        setErrors(serverErrors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      emoji: "",
    });
    setErrors({});
  };

  useEffect(() => {
    if (successMessage) {
      setTimeout(() => {
        setSuccessMessage(null);
      }, 2000);
    }
  }, [successMessage]);

  return {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
    successMessage,
  };
}
