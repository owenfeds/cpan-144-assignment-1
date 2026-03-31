type FormProps = {
  name: string;
  submitted: boolean;
};

export default function Form({ name, submitted }: FormProps) {
  return (
    <div style={{ marginTop: "20px" }}>
      {submitted ? (
        <p>Welcome, {name}!</p>
      ) : (
        <p>Please enter your name and submit the form.</p>
      )}
    </div>
  );
}