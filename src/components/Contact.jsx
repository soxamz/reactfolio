import { Button, FieldError, Form, Input, Label, TextArea, TextField } from "@heroui/react";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import SocialLinks from "./SocialLinks";

const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

export default function Contact() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="folio-shell contact-grid">
        <div className="contact-copy">
          <p className="folio-kicker">Get in touch</p>
          <h2 id="contact-title" className="folio-heading">Let’s <em>talk.</em></h2>
          <p>Have a project in mind? Tell me what you’re working on.</p>
          <SocialLinks />
        </div>
        <Form action={contactEndpoint} method="post" className="contact-form">
          <TextField name="first-name" autoComplete="given-name" isRequired>
            <Label>First name</Label>
            <Input />
            <FieldError />
          </TextField>
          <TextField name="last-name" autoComplete="family-name" isRequired>
            <Label>Last name</Label>
            <Input />
            <FieldError />
          </TextField>
          <TextField name="email" type="email" autoComplete="email" isRequired className="contact-wide">
            <Label>Email</Label>
            <Input />
            <FieldError />
          </TextField>
          <TextField name="message" isRequired className="contact-wide">
            <Label>Message</Label>
            <TextArea rows={4} />
            <FieldError />
          </TextField>
          <div className="contact-wide contact-submit">
            <Button type="submit" className="folio-button" size="lg" isDisabled={!contactEndpoint}>
              Send message <ArrowUpRightIcon className="size-4" aria-hidden="true" />
            </Button>
            {!contactEndpoint && <p>The contact form is currently unavailable.</p>}
          </div>
        </Form>
      </div>
    </section>
  );
}
