import styles from "./FormInput.module.css";

interface FormInputProps {
  label: string;
  type?: string;
  placeholder?: string;
}

export default function FormInput({
  label,
  type = "text",
  placeholder,
}: FormInputProps) {
  return (
    <div className={styles.group}>
      <label className={styles.label}>{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        className={styles.input}
      />
    </div>
  );
}