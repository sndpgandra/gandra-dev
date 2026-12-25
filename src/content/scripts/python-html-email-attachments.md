---
title: "Send HTML Email Notifications with Inline Images & PDF Attachments in Python"
description: "Standard-library Python utility using smtplib, EmailMessage, CID inline header images, and MIME attachments to send automated job reports."
pubDate: 2020-02-10
language: "python"
usage: "python3 send_report_mail.py"
dependencies: ["python3 (stdlib only)"]
tags: ["python", "automation", "email", "smtp"]
sourceUrl: "https://medium.com/better-programming/send-e-mail-notification-with-attachment-in-python-b60f892bdb9b"
sourceLabel: "Medium — Better Programming"
---

Whenever an automated job finishes (or fails), sending a formatted summary email with an embedded header graphic and attached PDF report keeps stakeholders informed without manual follow-up.

This utility uses only the Python standard library (`smtplib`, `email.message`, `email.utils`, `mimetypes`, `pathlib`) and works identically across Linux, macOS, and Windows.

## HTML Template (`mail_template.html`)

```html
<!doctype html>
<html>
  <body style="font-family: Arial, sans-serif; color: #222;">
    <table width="100%" cellpadding="8" cellspacing="0">
      <tr>
        <td>
          <img src="cid:{image_cid}" alt="Report Header" style="max-width: 100%;" />
        </td>
      </tr>
      <tr>
        <td>{email_body}</td>
      </tr>
    </table>
  </body>
</html>
```

## Python Utility (`send_report_mail.py`)

```python
import mimetypes
import smtplib
from email.message import EmailMessage
from email.utils import make_msgid
from pathlib import Path


def send_report_mail(
    subject: str,
    email_body: str,
    *,
    smtp_host: str = "smtp.example.com",
    from_addr: str = "reports@example.com",
    to_addrs: list[str] | None = None,
    assets_dir: Path = Path("."),
) -> None:
    """Send an HTML email with an inline CID header image and PDF attachment."""
    recipients = to_addrs or ["team@example.com"]
    template_path = assets_dir / "mail_template.html"
    header_image = assets_dir / "mail_header_image.jpg"
    report_pdf = assets_dir / "report.pdf"

    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = from_addr
    msg["To"] = ", ".join(recipients)
    msg.set_content(email_body)  # Plain-text fallback

    # Render HTML body referencing inline Content-ID
    image_cid = make_msgid()
    html_template = template_path.read_text(encoding="utf-8")
    msg.add_alternative(
        html_template.format(image_cid=image_cid[1:-1], email_body=email_body),
        subtype="html",
    )

    # Embed inline header image via add_related
    img_mime, _ = mimetypes.guess_type(header_image)
    maintype, subtype = (img_mime or "image/jpeg").split("/", 1)
    msg.get_payload()[1].add_related(
        header_image.read_bytes(),
        maintype=maintype,
        subtype=subtype,
        cid=image_cid,
    )

    # Attach PDF report via add_attachment
    pdf_mime, _ = mimetypes.guess_type(report_pdf)
    pdf_main, pdf_sub = (pdf_mime or "application/pdf").split("/", 1)
    msg.add_attachment(
        report_pdf.read_bytes(),
        maintype=pdf_main,
        subtype=pdf_sub,
        filename=report_pdf.name,
    )

    with smtplib.SMTP(smtp_host) as server:
        server.send_message(msg)


if __name__ == "__main__":
    send_report_mail(
        "Batch Job Completed",
        "Automated pipeline finished successfully. See attached PDF report.",
    )
```

## Key Detail: `add_related` vs. `add_attachment`

* **`add_related(..., cid=image_cid)`** binds an asset directly to the HTML part so email clients render it inline via `<img src="cid:...">`.
* **`add_attachment(..., filename=...)`** attaches standalone downloadable files (PDFs, CSVs, logs) at the message level.

> Originally published in [Better Programming on Medium](https://medium.com/better-programming/send-e-mail-notification-with-attachment-in-python-b60f892bdb9b).
