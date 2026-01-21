import * as Yup from "yup";

export const feedbackSchema = Yup.object().shape({
    message: Yup.string().min(10, "at least 10 characters").required("Feedback is required"),
});