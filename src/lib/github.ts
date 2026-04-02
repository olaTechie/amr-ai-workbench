const API_BASE = "https://api.github.com";

interface CommitResult {
  success: boolean;
  error?: string;
  sha?: string;
}

export async function commitJsonToGitHub(
  token: string,
  owner: string,
  repo: string,
  path: string,
  content: string,
  message: string
): Promise<CommitResult> {
  try {
    // Get current file SHA
    const getRes = await fetch(`${API_BASE}/repos/${owner}/${repo}/contents/${path}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.v3+json" },
    });

    let sha: string | undefined;
    if (getRes.ok) {
      const data = await getRes.json();
      sha = data.sha;
    }

    // Commit new content
    const putRes = await fetch(`${API_BASE}/repos/${owner}/${repo}/contents/${path}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github.v3+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        content: btoa(unescape(encodeURIComponent(content))),
        ...(sha ? { sha } : {}),
      }),
    });

    if (!putRes.ok) {
      const err = await putRes.json();
      return { success: false, error: err.message || `HTTP ${putRes.status}` };
    }

    const result = await putRes.json();
    return { success: true, sha: result.content.sha };
  } catch (err) {
    return { success: false, error: String(err) };
  }
}
