/**
 * Form component for adding/editing categories
 */

import React from "react";
import { CategoryFormData } from "../types";
import { TextField, Button } from "../vibes";
import { useCategoryForm } from "../hooks/useCategoryForm";


interface CategoryFormProps {
    initialData?: Partial<CategoryFormData>;
    onSubmit: (data: CategoryFormData) => Promise<void>;
    onCancel?: () => void;
    submitLabel?: string;
}

export function CategoryForm({
    initialData,
    onSubmit,
    onCancel,
    submitLabel = "Add Category",
}: CategoryFormProps) {
    const { formData, errors, isSubmitting, handleChange, handleSubmit, successMessage } =
        useCategoryForm({
            initialData,
            onSubmit,
        });

    const formStyle: React.CSSProperties = {
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
    };

    const buttonGroupStyle: React.CSSProperties = {
        display: "flex",
        gap: "0.5rem",
        marginTop: "0.5rem",
    };

    const successMessageStyle: React.CSSProperties = {
        color: "green",
        fontSize: "0.8rem",
    };


    return (
        <form onSubmit={handleSubmit} style={formStyle}>
            <TextField
                label="Category Name"
                type="text"
                placeholder="Category Name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                error={errors.name}
                fullWidth
                required
            />

            <TextField
                label="Emoji"
                type="text"
                placeholder="Emoji"
                value={formData.emoji}
                onChange={(e) => handleChange("emoji", e.target.value)}
                error={errors.emoji}
                fullWidth
                required
            />

            {successMessage && (
                <div style={successMessageStyle}>
                    {successMessage}
                </div>
            )}


            <div style={buttonGroupStyle}>
                <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    fullWidth
                >
                    {isSubmitting ? "Submitting..." : submitLabel}
                </Button>
                {onCancel && (
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={onCancel}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </Button>
                )}
            </div>

        </form>
    );
}
