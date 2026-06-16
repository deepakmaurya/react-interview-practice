import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "multi-step-form";

const initialFormData = {
    fullName: "",
    email: "",
    role: "Frontend Developer",
    experience: "",
    goal: "",
};

function getSavedForm() {
    const savedForm = localStorage.getItem(STORAGE_KEY);

    if (!savedForm) {
        return {
            step: 0,
            formData: initialFormData,
        };
    }

    try {
        return JSON.parse(savedForm);
    } catch {
        return {
            step: 0,
            formData: initialFormData,
        };
    }
}

export default function MultiStepForm() {
    const savedForm = useMemo(() => getSavedForm(), []);
    const [step, setStep] = useState(savedForm.step);
    const [formData, setFormData] = useState(savedForm.formData);

    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
                step,
                formData,
            })
        );
    }, [step, formData]);

    const updateField = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const isStepValid = () => {
        if (step === 0) {
            return formData.fullName.trim() && formData.email.trim();
        }

        if (step === 1) {
            return formData.role.trim() && formData.experience.trim();
        }

        return formData.goal.trim();
    };

    const goNext = () => {
        if (!isStepValid()) {
            return;
        }

        setStep((prev) => Math.min(prev + 1, 2));
    };

    const goBack = () => {
        setStep((prev) => Math.max(prev - 1, 0));
    };

    const resetForm = () => {
        localStorage.removeItem(STORAGE_KEY);
        setStep(0);
        setFormData(initialFormData);
    };

    return (
        <main className="multi-step-page">
            <h1>Multi-Step Form</h1>

            <div className="step-indicator">
                {[0, 1, 2].map((currentStep) => (
                    <span
                        className={currentStep === step ? "step-dot active" : "step-dot"}
                        key={currentStep}
                    >
                        {currentStep + 1}
                    </span>
                ))}
            </div>

            <form className="multi-step-form">
                {step === 0 && (
                    <section className="form-step">
                        <h2>Personal Details</h2>

                        <label>
                            Full name
                            <input
                                name="fullName"
                                value={formData.fullName}
                                onChange={updateField}
                                placeholder="Deepak Maurya"
                            />
                        </label>

                        <label>
                            Email
                            <input
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={updateField}
                                placeholder="deepak@example.com"
                            />
                        </label>
                    </section>
                )}

                {step === 1 && (
                    <section className="form-step">
                        <h2>Work Details</h2>

                        <label>
                            Role
                            <select
                                name="role"
                                value={formData.role}
                                onChange={updateField}
                            >
                                <option>Frontend Developer</option>
                                <option>React Developer</option>
                                <option>Full Stack Developer</option>
                                <option>UI Engineer</option>
                            </select>
                        </label>

                        <label>
                            Experience
                            <input
                                name="experience"
                                value={formData.experience}
                                onChange={updateField}
                                placeholder="2 years"
                            />
                        </label>
                    </section>
                )}

                {step === 2 && (
                    <section className="form-step">
                        <h2>Goal</h2>

                        <label>
                            What are you preparing for?
                            <textarea
                                name="goal"
                                value={formData.goal}
                                onChange={updateField}
                                placeholder="React interviews, machine coding rounds..."
                                rows="5"
                            />
                        </label>
                    </section>
                )}

                <div className="form-actions">
                    <button type="button" onClick={goBack} disabled={step === 0}>
                        Back
                    </button>
                    <button type="button" onClick={resetForm}>
                        Reset
                    </button>
                    {step < 2 ? (
                        <button type="button" onClick={goNext} disabled={!isStepValid()}>
                            Next
                        </button>
                    ) : (
                        <button type="button" disabled={!isStepValid()}>
                            Submit
                        </button>
                    )}
                </div>
            </form>

            <section className="form-preview">
                <h2>Persisted Data</h2>
                <pre>{JSON.stringify({ step, formData }, null, 2)}</pre>
            </section>
        </main>
    );
}
