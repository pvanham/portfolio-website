/** Email template rendered by Resend when a visitor submits the contact form. */

interface ContactEmailProps {
  name: string;
  email: string;
  company: string;
  purpose: string;
  budget: string;
  message: string;
}

const ContactEmail: React.FC<Readonly<ContactEmailProps>> = ({
  name,
  email,
  company,
  purpose,
  budget,
  message,
}) => {
  const containerStyle = {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    lineHeight: "1.6",
    color: "#333",
    backgroundColor: "#f9f9f9",
    padding: "20px",
  };

  const cardStyle = {
    backgroundColor: "#ffffff",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "20px",
    maxWidth: "600px",
    margin: "0 auto",
  };

  const headingStyle = {
    fontSize: "24px",
    color: "#333",
    borderBottom: "1px solid #eee",
    paddingBottom: "10px",
    marginBottom: "20px",
  };

  const paragraphStyle = {
    fontSize: "16px",
    marginBottom: "10px",
  };

  const labelStyle = {
    fontWeight: "bold" as const,
    color: "#555",
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={headingStyle}>New project inquiry</h1>
        <p style={paragraphStyle}>
          Someone sent a project through the studio site.
        </p>

        <p style={paragraphStyle}>
          <span style={labelStyle}>Need:</span> {purpose}
        </p>
        <p style={paragraphStyle}>
          <span style={labelStyle}>Budget:</span> {budget || "Not provided"}
        </p>
        <p style={paragraphStyle}>
          <span style={labelStyle}>From:</span> {name}
        </p>
        <p style={paragraphStyle}>
          <span style={labelStyle}>Email:</span> {email}
        </p>
        {company ? (
          <p style={paragraphStyle}>
            <span style={labelStyle}>Company:</span> {company}
          </p>
        ) : null}

        <h2 style={{ ...headingStyle, fontSize: "20px", marginTop: "30px" }}>
          Message:
        </h2>
        <div
          style={{
            ...paragraphStyle,
            whiteSpace: "pre-wrap",
            border: "1px solid #eee",
            padding: "15px",
            borderRadius: "4px",
            backgroundColor: "#fafafa",
          }}
        >
          {message}
        </div>
      </div>
    </div>
  );
};

export default ContactEmail;
