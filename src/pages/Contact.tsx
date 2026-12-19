import emailjs from "@emailjs/browser";
import { useRef, useState, type FormEvent } from "react";
import ReCAPTCHA from "react-google-recaptcha";

// These are public identifiers, safe to ship to the browser.
const RECAPTCHA_SITE_KEY = "6Ld1tHQrAAAAAObM7EfDK8tu5akDE4CpRJwK9_99";
const EMAILJS = { service: "service_hz8jlj6", template: "template_lb09zmq", publicKey: "viLkzGTITUcl5llhl" };

type Status = { kind: "idle" } | { kind: "sending" | "success" | "error"; text: string };

export default function Contact() {
	const captchaRef = useRef<ReCAPTCHA>(null);
	const [captcha, setCaptcha] = useState<string | null>(null);
	const [status, setStatus] = useState<Status>({ kind: "idle" });

	async function sendEmail(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = event.currentTarget;
		if (!captcha) {
			setStatus({ kind: "error", text: "Please complete the captcha." });
			return;
		}

		setStatus({ kind: "sending", text: "Sending email..." });
		try {
			await emailjs.sendForm(EMAILJS.service, EMAILJS.template, form, { publicKey: EMAILJS.publicKey });
			form.reset();
			setStatus({ kind: "success", text: "Email sent successfully." });
		} catch {
			setStatus({ kind: "error", text: "Email failed to send. Please try again." });
		}
		// A captcha token only works once.
		captchaRef.current?.reset();
		setCaptcha(null);
	}

	return (
		<section>
			<h1>Contact me</h1>
			<form onSubmit={sendEmail}>
				<label>
					Name
					<input name="name" autoComplete="name" required />
				</label>
				<label>
					Email
					<input name="email" type="email" autoComplete="email" required />
				</label>
				<label>
					Subject
					<input name="subject" required />
				</label>
				<label>
					Message
					<textarea name="message" rows={6} required />
				</label>
				<ReCAPTCHA ref={captchaRef} sitekey={RECAPTCHA_SITE_KEY} onChange={setCaptcha} />
				<button type="submit" disabled={status.kind === "sending"}>
					Send
				</button>
				{status.kind !== "idle" && (
					<p role="status" className={status.kind}>
						{status.text}
					</p>
				)}
			</form>
		</section>
	);
}
