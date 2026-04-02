#!/usr/bin/env python3
"""
Upload PDFs to Google Drive and generate pdf_index.json.

SETUP (one-time, ~5 minutes):
  1. Go to https://console.cloud.google.com/
  2. Create a new project (or select existing): "AMR-AI-Workbench"
  3. Enable the Google Drive API:
     - APIs & Services → Library → search "Google Drive API" → Enable
  4. Create OAuth credentials:
     - APIs & Services → Credentials → Create Credentials → OAuth client ID
     - Application type: "Desktop app"
     - Download the JSON → save as credentials.json in this scripts/ folder
  5. On first run, a browser window opens for Google sign-in

USAGE:
  pip install google-api-python-client google-auth-oauthlib
  cd amr-ai-workbench
  python scripts/upload_pdfs.py

  The script:
  - Creates a "AMR_AI_PDFs" folder on your Google Drive
  - Uploads all 272 PDFs (~887 MB, ~15-30 min)
  - Sets each PDF to "Anyone with the link can view"
  - Generates public/data/pdf_index.json mapping study_id → embed URL
  - Saves progress — safe to interrupt and resume
"""

import json
import re
import sys
import os
from pathlib import Path

# Resolve paths relative to project root
SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_DIR = SCRIPT_DIR.parent
PDF_DIR = Path("/Users/uthlekan/Library/CloudStorage/Dropbox/00Todo/00_ToReview/evidfolder/AMR_AI_scoping/included_studies")
OUTPUT = PROJECT_DIR / "public" / "data" / "pdf_index.json"
CREDS_FILE = SCRIPT_DIR / "credentials.json"
TOKEN_FILE = SCRIPT_DIR / "token.json"

SCOPES = ["https://www.googleapis.com/auth/drive.file"]
FOLDER_NAME = "AMR_AI_PDFs"


def check_dependencies():
    """Check that required packages are installed."""
    try:
        from google.oauth2.credentials import Credentials  # noqa: F401
        from google_auth_oauthlib.flow import InstalledAppFlow  # noqa: F401
        from googleapiclient.discovery import build  # noqa: F401
    except ImportError:
        print("Missing dependencies. Install with:")
        print("  pip3 install --break-system-packages google-api-python-client google-auth-oauthlib")
        sys.exit(1)


def get_service():
    """Authenticate and return Google Drive API service."""
    from google.oauth2.credentials import Credentials
    from google_auth_oauthlib.flow import InstalledAppFlow
    from google.auth.transport.requests import Request
    from googleapiclient.discovery import build

    creds = None

    # Load existing token
    if TOKEN_FILE.exists():
        creds = Credentials.from_authorized_user_file(str(TOKEN_FILE), SCOPES)

    # Refresh or create new credentials
    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            print("Refreshing expired token...")
            creds.refresh(Request())
        else:
            if not CREDS_FILE.exists():
                print("=" * 60)
                print("ERROR: credentials.json not found!")
                print("=" * 60)
                print()
                print("Follow these steps to create it:")
                print()
                print("1. Go to: https://console.cloud.google.com/")
                print("2. Create or select a project")
                print("3. Enable Google Drive API:")
                print("   → APIs & Services → Library")
                print("   → Search 'Google Drive API' → Enable")
                print("4. Create OAuth credentials:")
                print("   → APIs & Services → Credentials")
                print("   → Create Credentials → OAuth client ID")
                print("   → Application type: 'Desktop app'")
                print("   → Download JSON")
                print(f"5. Save the file as: {CREDS_FILE}")
                print()
                print("If prompted for 'OAuth consent screen':")
                print("   → User Type: External → Create")
                print("   → App name: AMR-AI-Workbench")
                print("   → Add your email as test user")
                print("   → Publish (or stay in testing mode)")
                sys.exit(1)

            print("Opening browser for Google sign-in...")
            flow = InstalledAppFlow.from_client_secrets_file(str(CREDS_FILE), SCOPES)
            creds = flow.run_local_server(port=0)

        # Save token for next time
        TOKEN_FILE.write_text(creds.to_json())
        print("Token saved — won't need to sign in again.")

    return build("drive", "v3", credentials=creds)


def get_or_create_folder(service, name):
    """Find or create a folder on Google Drive."""
    results = service.files().list(
        q=f"name='{name}' and mimeType='application/vnd.google-apps.folder' and trashed=false",
        fields="files(id, name)"
    ).execute()

    files = results.get("files", [])
    if files:
        folder_id = files[0]["id"]
        print(f"Using existing folder: {name} ({folder_id})")
        return folder_id

    folder = service.files().create(
        body={"name": name, "mimeType": "application/vnd.google-apps.folder"},
        fields="id"
    ).execute()
    folder_id = folder["id"]
    print(f"Created new folder: {name} ({folder_id})")
    return folder_id


def list_existing_files(service, folder_id):
    """List all files already in the Google Drive folder."""
    existing = {}
    page_token = None
    while True:
        results = service.files().list(
            q=f"'{folder_id}' in parents and trashed=false",
            fields="nextPageToken, files(id, name)",
            pageSize=100,
            pageToken=page_token
        ).execute()
        for f in results.get("files", []):
            existing[f["name"]] = f["id"]
        page_token = results.get("nextPageToken")
        if not page_token:
            break
    return existing


def upload_file(service, filepath, folder_id):
    """Upload a single PDF and return the file ID."""
    from googleapiclient.http import MediaFileUpload

    media = MediaFileUpload(
        str(filepath),
        mimetype="application/pdf",
        resumable=True
    )
    file_metadata = {
        "name": filepath.name,
        "parents": [folder_id]
    }

    request = service.files().create(
        body=file_metadata,
        media_body=media,
        fields="id"
    )

    # Handle resumable upload with progress
    response = None
    while response is None:
        status, response = request.next_chunk()
        if status:
            pct = int(status.progress() * 100)
            print(f"\r    Uploading... {pct}%", end="", flush=True)

    print(f"\r    Uploaded: {response['id']}    ")
    return response["id"]


def set_public_sharing(service, file_id):
    """Make a file viewable by anyone with the link."""
    service.permissions().create(
        fileId=file_id,
        body={"type": "anyone", "role": "reader"},
        fields="id"
    ).execute()


def main():
    print("=" * 60)
    print("AMR/AI PDF Upload to Google Drive")
    print("=" * 60)

    # Check dependencies
    check_dependencies()

    # Check PDF directory
    if not PDF_DIR.exists():
        print(f"ERROR: PDF directory not found: {PDF_DIR}")
        sys.exit(1)

    pdfs = sorted(PDF_DIR.glob("*.pdf"))
    total_size = sum(p.stat().st_size for p in pdfs)
    print(f"\nPDFs found: {len(pdfs)} ({total_size / 1024 / 1024:.0f} MB)")

    # Authenticate
    print("\nAuthenticating with Google Drive...")
    service = get_service()

    # Create/find folder
    folder_id = get_or_create_folder(service, FOLDER_NAME)

    # Check what's already uploaded
    existing = list_existing_files(service, folder_id)
    print(f"Already uploaded: {len(existing)} files")

    # Load existing index
    index = {}
    if OUTPUT.exists():
        index = json.loads(OUTPUT.read_text())
        print(f"Existing index entries: {len(index)}")

    # Process each PDF
    uploaded = 0
    skipped = 0
    errors = []

    for i, pdf in enumerate(pdfs):
        # Extract study ID from filename (e.g., "001 Diane et al_2026.pdf" → "1")
        m = re.match(r"(\d+)\s", pdf.name)
        if not m:
            print(f"  [{i+1}/{len(pdfs)}] SKIP (no study ID): {pdf.name}")
            continue
        study_id = str(int(m.group(1)))  # Remove leading zeros

        # Skip if already uploaded and indexed
        if pdf.name in existing and study_id in index:
            skipped += 1
            continue

        # Upload or just index
        try:
            if pdf.name in existing:
                # Already on Drive, just need to index
                file_id = existing[pdf.name]
                print(f"  [{i+1}/{len(pdfs)}] Indexing existing: {study_id} ({pdf.name})")
            else:
                # Upload
                size_mb = pdf.stat().st_size / 1024 / 1024
                print(f"  [{i+1}/{len(pdfs)}] Uploading: {study_id} ({pdf.name}, {size_mb:.1f} MB)")
                file_id = upload_file(service, pdf, folder_id)
                set_public_sharing(service, file_id)
                uploaded += 1

            # Add to index
            index[study_id] = f"https://drive.google.com/file/d/{file_id}/preview"

            # Save progress after each file
            OUTPUT.write_text(json.dumps(index, indent=2, sort_keys=True))

        except Exception as e:
            print(f"    ERROR: {e}")
            errors.append((study_id, str(e)))

    # Final save
    OUTPUT.write_text(json.dumps(index, indent=2, sort_keys=True))

    print()
    print("=" * 60)
    print("UPLOAD COMPLETE")
    print("=" * 60)
    print(f"  Uploaded: {uploaded}")
    print(f"  Skipped (already done): {skipped}")
    print(f"  Errors: {len(errors)}")
    print(f"  Total indexed: {len(index)}")
    print(f"  Output: {OUTPUT}")
    if errors:
        print("\n  Errors:")
        for sid, err in errors:
            print(f"    Study {sid}: {err}")


if __name__ == "__main__":
    main()
